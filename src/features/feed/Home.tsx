
import React, { useEffect, useState } from 'react';
import { mockApi } from '../../shared/services/mockDb';
import { Post } from '../../shared/types';
import { PostCard } from './PostCard';
import { Loader2, Users, CheckCircle, Sparkles, Search } from 'lucide-react';
import { AdPlaceholderBox, Button, Modal } from '../../shared/ui/Shared';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../shared/services/authContext';

const WelcomeModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Welcome to PromptPlease!">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto text-primary-blue">
          <Sparkles className="w-8 h-8" />
        </div>
        <p className="text-gray-500">
          We're excited to have you! Here are a few things to get you started:
        </p>
        <ul className="text-left space-y-3 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
          <li className="flex items-center gap-2 text-sm"><CheckCircle className="w-4 h-4 text-green-500" /> <strong>Follow</strong> 3 creators to personalize your feed.</li>
          <li className="flex items-center gap-2 text-sm"><CheckCircle className="w-4 h-4 text-green-500" /> <strong>Copy</strong> a prompt to your clipboard.</li>
          <li className="flex items-center gap-2 text-sm"><CheckCircle className="w-4 h-4 text-green-500" /> <strong>Create</strong> your first AI masterpiece.</li>
        </ul>
        <Button className="w-full mt-2" onClick={onClose}>Let's Go!</Button>
      </div>
    </Modal>
  );
};

import { supabase } from '../../shared/services/supabaseClient';
import { SEO } from '../../shared/ui/SEO';

export const Home: React.FC = () => {
  const { isGuest, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [feedType, setFeedType] = useState<'foryou' | 'following'>('foryou');
  const [feedPosts, setFeedPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const hasSeenWelcome = localStorage.getItem('pp_seen_welcome');
    if (!hasSeenWelcome && isAuthenticated && !isGuest) {
      setShowWelcome(true);
      localStorage.setItem('pp_seen_welcome', 'true');
    }
  }, [isAuthenticated, isGuest]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        let data: any[] = [];

        if (feedType === 'foryou') {
          const { data: posts } = await supabase
            .from('posts')
            .select('*, creator:profiles!creator_id(*)')
            .order('created_at', { ascending: false })
            .limit(20);
          if (posts) data = posts;
        } else if (feedType === 'following' && user) {
          const { data: follows } = await supabase
            .from('followers')
            .select('following_id')
            .eq('follower_id', user.id);

          if (follows && follows.length > 0) {
            const followingIds = follows.map(f => f.following_id);
            const { data: posts } = await supabase
              .from('posts')
              .select('*, creator:profiles!creator_id(*)')
              .in('creator_id', followingIds)
              .order('created_at', { ascending: false });
            if (posts) data = posts;
          } else {
            // Not following anyone or no posts
            data = [];
          }
        }

        const mappedPosts = data.map(post => ({
          ...post,
          created_at: new Date(post.created_at).getTime(),
        })) as unknown as Post[];

        setFeedPosts(mappedPosts);
      } catch (error) {
        console.error('Error fetching feed:', error);
      }
      setLoading(false);
    };
    fetchData();
  }, [feedType, user]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const showFollowingTab = isAuthenticated && !isGuest;

  return (
    <div className="max-w-9xl mx-auto pb-20 animate-in fade-in relative px-2 sm:px-4 md:px-0 overflow-hidden">
      <SEO
        title="Your Feed | PromptPlease"
        description="Browse your personalized feed of AI prompts. Follow creators and discover new inspiration."
      />
      {/* Mobile Header for Home */}
      <div className="sticky top-[0px] sm:top-[0px] bg-white/95 dark:bg-[#0B0F12]/95 backdrop-blur-md z-40 border-b border-gray-200 dark:border-gray-800">
        <div className="flex justify-between gap-8 px-2">
          <div className={`flex items-end gap-8 ${showSearch ? 'hidden' : ''}`}>
            <button
              onClick={() => setFeedType('foryou')}
              className={`text-lg font-bold pb-3 pt-2 border-b-2 transition-all ${feedType === 'foryou' ? 'border-primary-blue text-black dark:text-white' : 'border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'}`}
            >
              For You
            </button>
            {showFollowingTab && (
              <button
                onClick={() => setFeedType('following')}
                className={`text-lg font-bold pb-3 pt-2 border-b-2 transition-all ${feedType === 'following' ? 'border-primary-blue text-black dark:text-white' : 'border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'}`}
              >
                Following
              </button>
            )}
          </div>
          <div className="sm:hidden flex items-center h-full">
            {showSearch ? (
              <form onSubmit={handleSearchSubmit} className="relative flex-1 w-full py-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search prompts or accounts..."
                  className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800/50 focus:ring-2 focus:ring-primary-blue outline-none text-sm"
                  onBlur={() => setShowSearch(false)}
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </form>
            ) : (
              <button onClick={() => setShowSearch(true)} className="p-2">
                <Search className="w-6 h-6 text-gray-400" />
              </button>
            )}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center p-20"><Loader2 className="animate-spin text-primary-yellow w-8 h-8" /></div>
      ) : (
        <div className="pt-6">
          <section>
            {feedPosts.length === 0 ? (
              <div className="text-center py-20 bg-gray-50 dark:bg-gray-900 rounded-xl border border-dashed border-gray-200 dark:border-gray-800 mx-2">
                <Users className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                <h3 className="font-bold text-gray-700 dark:text-gray-300">
                  {feedType === 'following' ? "You aren\'t following anyone yet" : "No recommendations yet"}
                </h3>
                <p className="text-gray-500 mb-6 text-sm px-4">
                  {feedType === 'following' ? "Follow creators to see their prompts here." : "Check back later for new content."}
                </p>
                <Link to="/explore"><Button variant="accent">Find Creators</Button></Link>
              </div>
            ) : (
              <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-3 sm:gap-6 space-y-3 sm:space-y-6">
                <div className="break-inside-avoid mb-3 sm:mb-6">
                  <AdPlaceholderBox className="w-full h-96 bg-green-50 dark:bg-green-900/10 border-green-200" />
                </div>
                {feedPosts.map((post) => (
                  <div key={post.id} className="break-inside-avoid mb-3 sm:mb-6">
                    <PostCard post={post} variant="standard" minimal={true} />
                  </div>
                ))}
              </div>
            )}
          </section>

          {feedPosts.length > 0 && (
            <div className="py-8 flex justify-center">
              <Loader2 className="animate-spin text-gray-400" />
            </div>
          )}
        </div>
      )}

      <WelcomeModal isOpen={showWelcome} onClose={() => setShowWelcome(false)} />
    </div>
  );
};
