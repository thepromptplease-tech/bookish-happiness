import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, AdPlaceholderBox } from '../shared/ui/Shared';
import { Ghost, Home, Search as SearchIcon, Compass, User, Layout, ArrowRight } from 'lucide-react';
import { mockApi } from '../shared/services/mockDb';
import { Post } from '../shared/types';
import { PostCard } from '../features/feed/PostCard';

export const NotFound: React.FC = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [trending, setTrending] = useState<Post[]>([]);

    useEffect(() => {
        // Fetch some content to re-engage
        mockApi.getPosts({ sort: 'trending', limit: 4 }).then(setTrending);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
        }
    };

    return (
        <div className="min-h-screen pb-20">
            <div className="max-w-4xl mx-auto px-6 py-16 text-center">

                {/* Brand Touchpoint */}
                <div className="relative inline-block mb-8">
                    <div className="absolute inset-0 bg-primary-yellow/20 blur-3xl rounded-full"></div>
                    <div className="relative bg-gray-50 dark:bg-gray-800 p-6 rounded-3xl border border-dashed border-gray-200 dark:border-gray-700 animate-float">
                        <Ghost className="w-20 h-20 text-gray-400 dark:text-gray-500" />
                    </div>
                </div>

                <h1 className="text-4xl md:text-5xl font-extrabold dark:text-white mb-4 font-heading">
                    This prompt didn't generate an image.
                </h1>
                <p className="text-lg text-gray-500 max-w-xl mx-auto mb-10 leading-relaxed">
                    The page you're looking for might have been moved, deleted, or was a hallucination all along.
                </p>

                {/* Search Bar */}
                <form onSubmit={handleSearch} className="max-w-lg mx-auto mb-12 relative group">
                    <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary-blue transition-colors" />
                    <input
                        type="text"
                        placeholder="Search for prompts, creators, or styles..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 outline-none focus:border-primary-blue transition-all shadow-sm"
                    />
                    <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 bg-gray-100 dark:bg-gray-800 p-2 rounded-xl text-gray-500 hover:text-primary-blue">
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </form>

                {/* Helpful Navigation */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20 max-w-3xl mx-auto">
                    <Link to="/home" className="flex flex-col items-center p-4 rounded-xl bg-gray-50 dark:bg-neutral-surface hover:bg-white dark:hover:bg-gray-800 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 hover:shadow-md transition-all">
                        <Home className="w-6 h-6 text-primary-blue mb-2" />
                        <span className="font-bold dark:text-white text-sm">Home</span>
                    </Link>
                    <Link to="/explore" className="flex flex-col items-center p-4 rounded-xl bg-gray-50 dark:bg-neutral-surface hover:bg-white dark:hover:bg-gray-800 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 hover:shadow-md transition-all">
                        <Compass className="w-6 h-6 text-purple-500 mb-2" />
                        <span className="font-bold dark:text-white text-sm">Explore</span>
                    </Link>
                    <Link to="/profile" className="flex flex-col items-center p-4 rounded-xl bg-gray-50 dark:bg-neutral-surface hover:bg-white dark:hover:bg-gray-800 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 hover:shadow-md transition-all">
                        <User className="w-6 h-6 text-green-500 mb-2" />
                        <span className="font-bold dark:text-white text-sm">Profile</span>
                    </Link>
                    <Link to="/creator/studio" className="flex flex-col items-center p-4 rounded-xl bg-gray-50 dark:bg-neutral-surface hover:bg-white dark:hover:bg-gray-800 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 hover:shadow-md transition-all">
                        <Layout className="w-6 h-6 text-primary-yellow mb-2" />
                        <span className="font-bold dark:text-white text-sm">Studio</span>
                    </Link>
                </div>

                {/* Re-engagement Grid */}
                {trending.length > 0 && (
                    <div className="text-left max-w-6xl mx-auto">
                        <h3 className="font-bold text-gray-500 uppercase tracking-wider mb-6 text-sm">Popular Staff Picks</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {trending.map(post => (
                                <PostCard key={post.id} post={post} variant="compact" />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};