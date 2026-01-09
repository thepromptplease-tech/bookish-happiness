import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../../shared/services/supabaseClient';
import { useAuth } from '../../shared/services/authContext';
import { mockApi } from '../../shared/services/mockDb';
import { Post, User } from '../../shared/types';
import { PostCard } from '../../features/feed/PostCard';
import { Button, AdPlaceholderBox, Toast } from '../../shared/ui/Shared';
import { Instagram, MapPin, Link as LinkIcon, Loader2, Calendar, Search, Filter, Star, Heart, Share2, Coffee, Check } from 'lucide-react';

// --- Sub-Components ---

const ProfileSkeleton = () => (
    <div className="space-y-8 animate-pulse">
        <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl h-64 w-full"></div>
        <div className="h-12 bg-gray-100 dark:bg-gray-800 rounded w-full max-w-md"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="aspect-[4/3] bg-gray-100 dark:bg-gray-800 rounded-xl"></div>
            ))}
        </div>
    </div>
);

const ShowcaseSection = ({ posts }: { posts: Post[] }) => {
    if (posts.length === 0) return null;
    const featured = posts.slice(0, 2); // Take top 2 for showcase

    return (
        <div className="mb-10">
            <div className="flex items-center gap-2 mb-4">
                <Star className="w-5 h-5 text-primary-yellow fill-current" />
                <h2 className="text-xl font-bold dark:text-white">Creator's Showcase</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
                {featured.map(post => (
                    <div key={post.id} className="group relative rounded-2xl overflow-hidden aspect-video shadow-md border border-gray-100 dark:border-gray-800">
                        <img src={post.image_url} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                            <h3 className="text-white font-bold text-xl mb-1">{post.title}</h3>
                            <p className="text-gray-300 text-sm line-clamp-1">{post.prompt_text}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const CreatorProfile: React.FC = () => {
    const { handle } = useParams<{ handle: string }>();
    const { user: currentUser } = useAuth(); // Get current logged in user
    const [user, setUser] = useState<User | undefined>(undefined);
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const [isFollowing, setIsFollowing] = useState(false);
    const [activeTab, setActiveTab] = useState<'posts' | 'saved' | 'about'>('posts');

    // Filters
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState<'recent' | 'popular' | 'liked'>('recent');

    // Toast
    const [showToast, setShowToast] = useState(false);
    const [toastMsg, setToastMsg] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            if (handle) {
                try {
                    // 1. Fetch User by Handle
                    const { data: creatorData, error: userError } = await supabase
                        .from('profiles')
                        .select('*')
                        .ilike('handle', handle)
                        .maybeSingle();

                    if (userError) throw userError;

                    if (creatorData) {
                        setUser(creatorData);

                        // 2. Fetch Creator's Posts
                        const { data: postData } = await supabase
                            .from('posts')
                            .select('*')
                            .eq('creator_id', creatorData.id)
                            .order('created_at', { ascending: false });

                        if (postData) {
                            const mappedPosts = postData.map((post: any) => ({
                                ...post,
                                created_at: new Date(post.created_at).getTime(),
                                image_url: post.image_path || post.image_url,
                                tags: Array.isArray(post.tags) ? post.tags : (typeof post.tags === 'string' ? post.tags.split(',') : []),
                                model_tags: Array.isArray(post.model_tags) ? post.model_tags : []
                            })) as Post[];
                            setPosts(mappedPosts);
                        }

                        // 3. Check Follow Status (if logged in)
                        if (currentUser && currentUser.id !== creatorData.id) {
                            const { data: followData } = await supabase
                                .from('followers')
                                .select('*')
                                .eq('follower_id', currentUser.id)
                                .eq('following_id', creatorData.id)
                                .maybeSingle();
                            setIsFollowing(!!followData);
                        }
                    } else {
                        console.log("User not found for handle:", handle);
                    }
                } catch (error) {
                    console.error("Error fetching creator profile:", error);
                }
            }
            setLoading(false);
        };
        fetchData();
    }, [handle, currentUser]);

    const handleFollow = async () => {
        if (!currentUser) {
            setToastMsg('Please sign in to follow creators');
            setShowToast(true);
            return;
        }

        // Optimistic Update
        const newIsFollowing = !isFollowing;
        const previousIsFollowing = isFollowing;

        setIsFollowing(newIsFollowing);
        setToastMsg(newIsFollowing ? `Following @${user?.handle}` : `Unfollowed @${user?.handle}`);
        setShowToast(true);

        if (!user) return;

        // Update local follower count immediately
        setUser((prev: User | undefined) => prev ? ({
            ...prev,
            followers_count: newIsFollowing ? (prev.followers_count || 0) + 1 : Math.max(0, (prev.followers_count || 0) - 1)
        }) : undefined);

        try {
            // Use RPC to safe toggle and update counts on both profiles
            const { error } = await supabase.rpc('toggle_follow', {
                p_follower_id: currentUser.id,
                p_following_id: user.id
            });

            if (error) throw error;

            // Success: Update local state if needed (though optimistic approach covered it)
        } catch (error: any) {
            console.error('Error toggling follow:', error);
            // Revert on error
            setIsFollowing(previousIsFollowing);
            setUser((prev: User | undefined) => prev ? ({
                ...prev,
                followers_count: previousIsFollowing ? (prev.followers_count || 0) + 1 : Math.max(0, (prev.followers_count || 0) - 1)
            }) : undefined);
            setToastMsg('Failed: ' + (error.message || 'Could not follow user'));
            setShowToast(true);
        }
    };

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.href);
        setToastMsg('Profile link copied!');
        setShowToast(true);
    };

    const handleTip = () => {
        // Stub for payment modal
        setToastMsg('Tipping feature coming in Phase 2!');
        setShowToast(true);
    };

    // Filter & Sort Logic
    const getFilteredPosts = () => {
        let filtered = [...posts];

        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            filtered = filtered.filter(p => p.title.toLowerCase().includes(q) || p.prompt_text.toLowerCase().includes(q));
        }

        if (sortBy === 'recent') filtered.sort((a, b) => b.created_at - a.created_at);
        if (sortBy === 'popular') filtered.sort((a, b) => b.copies - a.copies);
        if (sortBy === 'liked') filtered.sort((a, b) => b.likes - a.likes);

        return filtered;
    };

    if (loading) return <div className="max-w-6xl mx-auto py-8 px-4"><ProfileSkeleton /></div>;
    if (!user) return <div className="text-center p-20">User not found</div>;

    const displayPosts = getFilteredPosts();

    return (
        <div className="space-y-8 max-w-6xl mx-auto px-4 pb-20">
            {/* Profile Header */}
            <div className="bg-white dark:bg-neutral-surface rounded-3xl p-8 border border-gray-200 dark:border-gray-800 shadow-sm relative overflow-hidden">
                {/* Cover Pattern BG */}
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/20 dark:to-purple-900/20 opacity-50 pointer-events-none"></div>

                <div className="relative z-10 flex flex-col md:flex-row items-start gap-8 mt-12">
                    <div className="w-32 h-32 rounded-full border-4 border-white dark:border-neutral-surface flex items-center justify-center text-4xl text-white font-bold shadow-lg flex-shrink-0" style={{ backgroundColor: user.avatar_color }}>
                        {user.handle[0].toUpperCase()}
                    </div>

                    <div className="flex-1 w-full">
                        <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                            <div>
                                <h1 className="text-3xl font-bold dark:text-white mb-1 flex items-center gap-2">
                                    @{user.handle}
                                    {user.role === 'creator' && <CheckCircleBadge />}
                                </h1>
                                <p className="text-gray-500 font-medium">{user.role === 'creator' ? 'Prompt Engineer' : 'Member'}</p>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2">
                                <Button onClick={handleFollow} variant={isFollowing ? 'outline' : 'primary'} className="min-w-[100px]">
                                    {isFollowing ? 'Following' : 'Follow'}
                                </Button>
                                <Button variant="outline" onClick={handleShare}><Share2 className="w-4 h-4" /></Button>
                                <Button variant="accent" onClick={handleTip} className="bg-pink-500 hover:bg-pink-600 border-transparent text-white gap-2">
                                    <Coffee className="w-4 h-4" /> Tip
                                </Button>
                            </div>
                        </div>

                        <p className="max-w-2xl dark:text-gray-300 mt-4 leading-relaxed">{user.bio}</p>

                        <div className="flex flex-wrap gap-6 mt-6 text-sm text-gray-500">
                            <span className="flex items-center"><MapPin className="w-4 h-4 mr-1.5" /> {user.location || 'Global'}</span>
                            <span className="flex items-center"><Calendar className="w-4 h-4 mr-1.5" /> Joined {new Date(user.created_at).toLocaleDateString()}</span>
                            {user.ig_link && <a href={user.ig_link} className="flex items-center hover:text-pink-600 transition"><Instagram className="w-4 h-4 mr-1.5" /> Instagram</a>}
                        </div>
                    </div>
                </div>
            </div>

            {/* Showcase */}
            {user.role === 'creator' && activeTab === 'posts' && <ShowcaseSection posts={posts} />}

            {/* Controls & Tabs */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-b border-gray-200 dark:border-gray-700 pb-1">
                <div className="flex gap-8 self-start md:self-auto overflow-x-auto no-scrollbar w-full md:w-auto">
                    <button
                        onClick={() => setActiveTab('posts')}
                        className={`py-3 border-b-2 font-bold whitespace-nowrap transition-colors ${activeTab === 'posts' ? 'border-primary-blue text-primary-blue' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                    >
                        Prompts ({posts.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('saved')}
                        className={`py-3 border-b-2 font-bold whitespace-nowrap transition-colors ${activeTab === 'saved' ? 'border-primary-blue text-primary-blue' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                    >
                        Saved
                    </button>
                    <button
                        onClick={() => setActiveTab('about')}
                        className={`py-3 border-b-2 font-bold whitespace-nowrap transition-colors ${activeTab === 'about' ? 'border-primary-blue text-primary-blue' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                    >
                        About
                    </button>
                </div>

                {/* Sort & Search (Only on posts tab) */}
                {activeTab === 'posts' && (
                    <div className="flex gap-2 w-full md:w-auto">
                        <div className="relative flex-1 md:w-48">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Filter prompts..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-9 pr-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 border-transparent focus:bg-white dark:focus:bg-black border focus:border-primary-blue outline-none text-sm transition-all"
                            />
                        </div>
                        <div className="relative">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value as any)}
                                className="appearance-none bg-gray-100 dark:bg-gray-800 py-2 pl-4 pr-8 rounded-lg text-sm font-medium outline-none cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                            >
                                <option value="recent">Most Recent</option>
                                <option value="popular">Most Popular</option>
                                <option value="liked">Most Liked</option>
                            </select>
                            <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-500 pointer-events-none" />
                        </div>
                    </div>
                )}
            </div>

            {/* Tab Content */}
            {activeTab === 'posts' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in">
                    {displayPosts.map(post => (
                        <PostCard key={post.id} post={post} showCreator={false} />
                    ))}
                    {displayPosts.length === 0 && (
                        <div className="col-span-3 text-center py-20 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-dashed border-gray-200 dark:border-gray-700">
                            <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-500">No prompts found matching your criteria.</p>
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'saved' && (
                <div className="text-center py-20 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                    <div className="text-gray-500">Saved posts are private.</div>
                </div>
            )}

            {activeTab === 'about' && (
                <div className="bg-white dark:bg-neutral-surface p-8 rounded-xl border border-gray-200 dark:border-gray-800 max-w-2xl animate-in fade-in">
                    <h3 className="font-bold text-lg mb-4 dark:text-white">Detailed Stats</h3>
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                            <div className="text-2xl font-bold dark:text-white">{new Date(user.created_at).getFullYear()}</div>
                            <div className="text-sm text-gray-500">Joined</div>
                        </div>
                        <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                            <div className="text-2xl font-bold dark:text-white">{user.followers_count.toLocaleString()}</div>
                            <div className="text-sm text-gray-500">Total Followers</div>
                        </div>
                    </div>
                </div>
            )}

            <Toast message={toastMsg} isVisible={showToast} onClose={() => setShowToast(false)} />
        </div>
    );
};

const CheckCircleBadge = () => (
    <span className="inline-flex text-blue-500 ml-1" title="Verified Creator">
        <Check className="w-5 h-5 fill-blue-100 dark:fill-blue-900" />
    </span>
);