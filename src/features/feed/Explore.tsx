import React, { useEffect, useState } from 'react';
import { supabase } from '../../shared/services/supabaseClient';
import { mockApi } from '../../shared/services/mockDb';
import { Post } from '../../shared/types';
import { PostCard } from './PostCard';
import { Loader2, Flame, TrendingUp, Clock, Grid, Layers, Construction, Search } from 'lucide-react';
import { AdPlaceholderBox, Button } from '../../shared/ui/Shared';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

type SortType = 'trending' | 'new' | 'popular';

export const Explore: React.FC = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeSort, setActiveSort] = useState<SortType>('trending');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = mockApi.getCategories();
  const comingSoonCategories = mockApi.getComingSoonCategories();

  useEffect(() => {
    if (selectedCategory && comingSoonCategories.includes(selectedCategory)) {
      setPosts([]);
      setLoading(false);
      return;
    }

    const fetchPosts = async () => {
      setLoading(true);
      try {
        let query = supabase
          .from('posts')
          .select('*, creator:profiles!creator_id(*)')
          .limit(50);

        // 1. Apply Category Filter
        if (selectedCategory) {
          query = query.eq('category', selectedCategory);
        }

        // 2. Apply Sorting
        switch (activeSort) {
          case 'trending':
            // "likes" doesn't exist on post type in original snippet context? 
            // supabaseClient logic should handle this.
            query = query.order('likes', { ascending: false });
            break;
          case 'popular':
            query = query.order('copies', { ascending: false });
            break;
          case 'new':
          default:
            query = query.order('created_at', { ascending: false });
            break;
        }

        const { data, error } = await query;

        if (error) {
          console.error('Error fetching explore posts:', error);
        } else if (data) {
          const mappedPosts = data.map(post => ({
            ...post,
            created_at: new Date(post.created_at).getTime(),
          })) as unknown as Post[];
          setPosts(mappedPosts);
        }
      } catch (err) {
        console.error('Unexpected error:', err);
      }
      setLoading(false);
    };

    fetchPosts();
  }, [activeSort, selectedCategory]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const isComingSoon = selectedCategory && comingSoonCategories.includes(selectedCategory);

  return (
    <div className="space-y-6 px-2 sm:px-0">
      <Helmet>
        <title>Explore | PromptPlease</title>
        <meta name="description" content="Discover trending, new, and popular AI prompts." />
      </Helmet>

      <div className="sticky top-0 bg-white/95 dark:bg-[#0B0F12]/95 backdrop-blur-md z-40 pb-4 space-y-4 pt-4">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <h1 className="text-2xl font-bold dark:text-white">Explore</h1>
          <form onSubmit={handleSearchSubmit} className="relative sm:hidden flex-1 w-full sm:w-auto sm:max-w-xs ml-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800/50 focus:ring-2 focus:ring-primary-blue outline-none text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </div>

        {/* Categories Scroll */}
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${!selectedCategory ? 'bg-neutral-dark text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200'}`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === cat ? 'bg-neutral-dark text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200'}`}
            >
              {cat}
            </button>
          ))}
          {comingSoonCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors border border-dashed border-gray-300 dark:border-gray-700 ${selectedCategory === cat ? 'bg-gray-100 dark:bg-gray-800 text-primary-yellow' : 'text-gray-400 dark:text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
            >
              {cat} <span className="text-[10px] ml-1 uppercase tracking-wider opacity-60">Soon</span>
            </button>
          ))}
        </div>

        {!isComingSoon && (
          <div className="flex items-center justify-between text-sm border-b border-gray-200 dark:border-gray-800 pb-2">
            <div className="flex items-center gap-4 overflow-x-auto no-scrollbar">
              <button onClick={() => setActiveSort('trending')} className={`flex items-center gap-1 font-medium whitespace-nowrap ${activeSort === 'trending' ? 'text-primary-yellow' : 'text-gray-500'}`}>
                <Flame className="w-4 h-4" /> Trending
              </button>
              <button onClick={() => setActiveSort('popular')} className={`flex items-center gap-1 font-medium whitespace-nowrap ${activeSort === 'popular' ? 'text-primary-yellow' : 'text-gray-500'}`}>
                <TrendingUp className="w-4 h-4" /> Most Copied
              </button>
              <button onClick={() => setActiveSort('new')} className={`flex items-center gap-1 font-medium whitespace-nowrap ${activeSort === 'new' ? 'text-primary-yellow' : 'text-gray-500'}`}>
                <Clock className="w-4 h-4" /> New
              </button>
            </div>
          </div>
        )}
      </div>

      {isComingSoon ? (
        <div className="flex flex-col items-center justify-center py-32 text-center bg-gray-50 dark:bg-gray-900 rounded-2xl border border-dashed border-gray-200 dark:border-gray-800">
          <div className="p-4 bg-orange-100 dark:bg-orange-900/20 rounded-full mb-4">
            <Construction className="w-10 h-10 text-primary-yellow" />
          </div>
          <h3 className="text-xl font-bold dark:text-white mb-2">{selectedCategory} Prompts</h3>
          <p className="text-gray-500 max-w-md px-6">
            We are actively curating high-quality prompts for this category. Check back soon for the launch!
          </p>
          <Button variant="outline" className="mt-6">Notify Me</Button>
        </div>
      ) : loading ? (
        <div className="flex justify-center p-20"><Loader2 className="animate-spin text-primary-yellow w-8 h-8" /></div>
      ) : posts.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 dark:bg-gray-900 rounded-xl border border-dashed border-gray-200 dark:border-gray-800 mx-2">
          <Search className="w-12 h-12 mx-auto text-gray-400 mb-4" />
          <h3 className="font-bold text-gray-700 dark:text-gray-300">No Results Found</h3>
          <p className="text-gray-500 mb-6 text-sm px-4">Try a different search term.</p>
        </div>
      ) : (
        <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-3 sm:gap-6 space-y-3 sm:space-y-6">
          <div className="break-inside-avoid mb-3 sm:mb-6">
            <AdPlaceholderBox className="w-full h-48 bg-indigo-50 dark:bg-indigo-900/10 border-indigo-200" />
          </div>

          {posts.map((post) => (
            <div key={post.id} className="break-inside-avoid mb-3 sm:mb-6">
              <PostCard post={post} variant="standard" minimal={true} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
