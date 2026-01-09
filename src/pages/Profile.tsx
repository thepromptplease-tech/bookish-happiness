
import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../shared/services/authContext';
import { mockApi } from '../shared/services/mockDb';
import { supabase } from '../shared/services/supabaseClient';
import { Post } from '../shared/types';
import { PostCard } from '../features/feed/PostCard';
import { Button, AdPlaceholderBox } from '../shared/ui/Shared';
import { Settings, BarChart2, Bookmark, Grid, Users, Loader2, MoreVertical, Layout as LayoutIcon, LogOut, Heart } from 'lucide-react';

export const Profile: React.FC = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'posts' | 'saved'>('saved');
    const [posts, setPosts] = useState<Post[]>([]);
    const [savedPosts, setSavedPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/auth/login');
            return;
        }

        const fetchData = async () => {
            setLoading(true);
            if (user) {
                try {
                    // 1. Fetch My Prompts (Created Posts)
                    const { data: createdData } = await supabase
                        .from('posts')
                        .select('*')
                        .eq('creator_id', user.id)
                        .order('created_at', { ascending: false });

                    if (createdData) {
                        const mappedCreated = createdData.map((post: any) => ({
                            ...post,
                            created_at: new Date(post.created_at).getTime(),
                            image_url: post.image_path || post.image_url,
                            tags: Array.isArray(post.tags) ? post.tags : (typeof post.tags === 'string' ? post.tags.split(',') : []),
                            model_tags: Array.isArray(post.model_tags) ? post.model_tags : []
                        })) as Post[];
                        setPosts(mappedCreated);
                    }

                    // 2. Fetch Saved Prompts
                    const { data: savedData } = await supabase
                        .from('saved_posts')
                        .select('*, post:posts!post_id(*)') // Explicit FK join
                        .eq('user_id', user.id)
                        .order('created_at', { ascending: false });

                    if (savedData) {
                        const mappedSaved = savedData.map((item: any) => {
                            const post = item.post;
                            return {
                                ...post,
                                created_at: new Date(post.created_at).getTime(),
                                image_url: post.image_path || post.image_url,
                                tags: Array.isArray(post.tags) ? post.tags : (typeof post.tags === 'string' ? post.tags.split(',') : []),
                                model_tags: Array.isArray(post.model_tags) ? post.model_tags : []
                            };
                        }) as Post[];
                        setSavedPosts(mappedSaved);
                    }

                    // 3. Update User Stats (Optional - ideally update global context or local display)
                    // For now, we rely on what's in 'user' context, or we could fetch fresh counts here
                    // if the context is stale.

                } catch (error) {
                    console.error("Error fetching profile data:", error);
                }
            }
            setLoading(false);
        };
        fetchData();
    }, [user, isAuthenticated, navigate]);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    if (!user) return null;

    return (
        <div className="space-y-8 pb-20 px-4 sm:px-0 max-w-6xl mx-auto overflow-hidden">
            {/* Profile Header */}
            <div className="bg-white dark:bg-neutral-surface rounded-2xl p-6 md:p-12 border border-gray-200 dark:border-gray-800 flex flex-col md:flex-row items-center gap-8 relative">

                {/* Mobile Options Menu */}
                <div className="absolute top-4 right-4 md:hidden" ref={menuRef}>
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
                        <MoreVertical className="w-6 h-6" />
                    </button>
                    {isMenuOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-neutral-surface border border-gray-100 dark:border-gray-700 rounded-xl shadow-xl py-2 z-[110] animate-in fade-in zoom-in-95">
                            <Link to="/settings/profile" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800">
                                <Settings className="w-4 h-4" /> Edit Profile
                            </Link>
                            {user.role === 'creator' && (
                                <Link to="/creator/studio" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800">
                                    <LayoutIcon className="w-4 h-4" /> Creator Studio
                                </Link>
                            )}
                            <Link to="/settings" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800">
                                <Settings className="w-4 h-4" /> All Settings
                            </Link>
                            <div className="border-t border-gray-100 dark:border-gray-700 my-1"></div>
                            <button onClick={() => { logout(); navigate('/'); }} className="flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 w-full text-left">
                                <LogOut className="w-4 h-4" /> Logout
                            </button>
                        </div>
                    )}
                </div>

                <div className="w-24 h-24 md:w-40 md:h-40 rounded-full flex items-center justify-center text-5xl text-white font-bold shadow-2xl flex-shrink-0" style={{ backgroundColor: user.avatar_color }}>
                    {user.handle[0].toUpperCase()}
                </div>

                <div className="flex-1 text-center md:text-left space-y-4">
                    <div className="flex flex-col md:flex-row items-center gap-4">
                        <h1 className="text-3xl md:text-4xl font-bold dark:text-white">@{user.handle}</h1>
                        <div className="hidden md:flex gap-2">
                            <Link to="/settings/profile">
                                <Button variant="outline" size="sm" className="gap-2">
                                    <Settings className="w-4 h-4" /> Edit Profile
                                </Button>
                            </Link>
                            {user.role === 'creator' && (
                                <Link to="/creator/studio">
                                    <Button variant="accent" size="sm" className="gap-2">
                                        <BarChart2 className="w-4 h-4" /> Creator Studio
                                    </Button>
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center justify-center md:justify-start gap-8 py-2">
                        <div className="text-center md:text-left">
                            <div className="text-xl font-bold dark:text-white">{user.followers_count.toLocaleString()}</div>
                            <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">Followers</div>
                        </div>
                        <div className="text-center md:text-left">
                            <div className="text-xl font-bold dark:text-white">{user.following.length}</div>
                            <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">Following</div>
                        </div>
                        {user.role === 'creator' && (
                            <div className="text-center md:text-left">
                                <div className="text-xl font-bold dark:text-white">{posts.length}</div>
                                <div className="text-xs text-gray-500 uppercase font-bold tracking-widest">Posts</div>
                            </div>
                        )}
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 max-w-lg leading-relaxed">{user.bio || "Explorer of latent spaces and prompt engineer."}</p>
                </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 dark:border-gray-700">
                <div className="flex justify-center md:justify-start gap-12">
                    {user.role === 'creator' && (
                        <button
                            onClick={() => setActiveTab('posts')}
                            className={`py-4 flex items-center gap-2 border-b-2 font-bold transition-colors ${activeTab === 'posts' ? 'border-primary-blue text-primary-blue' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                        >
                            <Grid className="w-5 h-5" /> My Prompts
                        </button>
                    )}
                    <button
                        onClick={() => setActiveTab('saved')}
                        className={`py-4 flex items-center gap-2 border-b-2 font-bold transition-colors ${activeTab === 'saved' ? 'border-primary-blue text-primary-blue' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                    >
                        <Bookmark className="w-5 h-5" /> Saved Prompts
                    </button>
                </div>
            </div>

            {/* Content */}
            {loading ? (
                <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary-yellow" /></div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {activeTab === 'posts' && user.role === 'creator' && (
                        posts.length > 0 ? posts.map(post => (
                            <div key={post.id} className="p-1"><PostCard post={post} showCreator={false} /></div>
                        )) : (
                            <div className="col-span-full text-center py-20 text-gray-500 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                                No prompts published yet. <Link to="/create" className="text-primary-blue underline">Publish your first one!</Link>
                            </div>
                        )
                    )}

                    {activeTab === 'saved' && (
                        savedPosts.length > 0 ? savedPosts.map(post => (
                            <div key={post.id} className="p-1"><PostCard post={post} /></div>
                        )) : (
                            <div className="col-span-full text-center py-20 text-gray-500 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                                Your saved collection is empty.
                            </div>
                        )
                    )}
                </div>
            )}
        </div>
    );
};
