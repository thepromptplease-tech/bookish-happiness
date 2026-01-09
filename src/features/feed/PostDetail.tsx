
import React, { useEffect, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { supabase } from '../../shared/services/supabaseClient';
import { mockApi } from '../../shared/services/mockDb'; // Keep for similar posts recommendations for now
import { useAuth } from '../../shared/services/authContext';
import { Post, User } from '../../shared/types';
import { Copy, Heart, Share2, Tag, Loader2, ArrowLeft, Lock, Eye, Bookmark, Sparkles } from 'lucide-react';
import { Button, Toast, AdPlaceholderBox } from '../../shared/ui/Shared';
import { AdInterstitial } from '../../shared/ui/AdInterstitial';
import { PostCard } from './PostCard';

export const PostDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const location = useLocation();
    const { user, isAuthenticated } = useAuth();

    const [post, setPost] = useState<Post | undefined>(undefined);
    const [creator, setCreator] = useState<User | undefined>(undefined);
    const [similarPosts, setSimilarPosts] = useState<Post[]>([]);

    const [loading, setLoading] = useState(true);
    const [isCopying, setIsCopying] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [toastMsg, setToastMsg] = useState('');
    const [isRevealed, setIsRevealed] = useState(false);

    // Interaction States
    const [isSaved, setIsSaved] = useState(false);
    const [isLiked, setIsLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(0);
    const [isFollowing, setIsFollowing] = useState(false);

    const [error, setError] = useState<string>('');

    const fromProfile = location.state?.fromProfile;

    useEffect(() => {
        const fetchData = async () => {
            if (!id) return;
            setLoading(true);
            setError('');
            try {
                // 1. Fetch Post
                const { data: postData, error: postError } = await supabase
                    .from('posts')
                    .select('*, creator:profiles!creator_id(*)')
                    .eq('id', id)
                    .single();

                if (postError) throw postError;

                if (postData) {
                    const mappedPost = {
                        ...postData,
                        created_at: new Date(postData.created_at).getTime(),
                        // Map database 'image_path' to frontend 'image_url'
                        image_url: postData.image_path || postData.image_url,
                        // Handle missing model_tags column by defaulting to empty array
                        model_tags: Array.isArray(postData.model_tags) ? postData.model_tags : [],
                        // Safely handle tags: DB might return string or array or null
                        tags: Array.isArray(postData.tags)
                            ? postData.tags
                            : typeof postData.tags === 'string'
                                ? (postData.tags as string).split(',').map(t => t.trim())
                                : []
                    } as Post;

                    setPost(mappedPost);
                    setCreator(postData.creator);
                    setLikeCount(postData.likes || 0);

                    // 2. Fetch Interactions (if logged in)
                    if (user) {
                        // Check Like - Using table 'likes'
                        const { data: likeData } = await supabase
                            .from('likes')
                            .select('*')
                            .eq('user_id', user.id)
                            .eq('post_id', id)
                            .maybeSingle();
                        setIsLiked(!!likeData);

                        // Check Save
                        const { data: saveData } = await supabase
                            .from('saved_posts')
                            .select('*')
                            .eq('user_id', user.id)
                            .eq('post_id', id)
                            .maybeSingle();
                        setIsSaved(!!saveData);

                        // Check Follow
                        if (postData.creator_id !== user.id) {
                            const { data: followData } = await supabase
                                .from('followers')
                                .select('*')
                                .eq('follower_id', user.id)
                                .eq('following_id', postData.creator_id)
                                .maybeSingle();
                            setIsFollowing(!!followData);
                        }
                    }

                    // 3. Similar Posts
                    if (!fromProfile) {
                        const recs = await mockApi.getRecommended('similar');
                        setSimilarPosts(recs.slice(0, 4));
                    }
                }
            } catch (err: any) {
                console.error('Error fetching post details:', err);
                setError(err.message || 'Failed to load post');
            }
            setLoading(false);
        };
        fetchData();
    }, [id, user, fromProfile]);

    const handleCopy = () => {
        setIsCopying(true);
    };

    const onCopyComplete = async () => {
        setIsCopying(false);
        if (post && id) {
            await navigator.clipboard.writeText(post.prompt_text);

            // Increment copy count using RPC (Safe & Atomic)
            const { error } = await supabase.rpc('increment_copies', { p_id: id });
            if (error) console.error("Error incrementing copies:", error);

            setPost({ ...post, copies: (post.copies || 0) + 1 });
            setToastMsg('Prompt copied to clipboard!');
            setShowToast(true);
            setIsRevealed(true);
        }
    };

    const handleLike = async () => {
        if (!user || !id || !post) {
            setToastMsg('Please sign in to like posts');
            setShowToast(true);
            return;
        }






        // Optimistic Update
        const previousLiked = isLiked;
        const previousCount = likeCount;

        const newIsLiked = !isLiked;
        // Don't change count immediately, let the RPC confirmation handle truth or just optimistic guess
        // Ideally: optimistic guess
        const newCount = newIsLiked ? likeCount + 1 : likeCount - 1;

        setIsLiked(newIsLiked);
        setLikeCount(newCount);

        try {
            const { data: isNowLiked, error } = await supabase.rpc('toggle_like', {
                p_post_id: id,
                p_user_id: user.id
            });

            if (error) throw error;

            // Correct state with valid server response if needed, 
            // but usually optimistic is fine if no error.
            setIsLiked(isNowLiked);
            // We trust our optimistic count unless we want to fetch fresh count
        } catch (error) {
            console.error('Error toggling like:', error);
            // Revert on error
            setIsLiked(previousLiked);
            setLikeCount(previousCount);
            setToastMsg('Failed: ' + (error.message || error.details || 'Unknown error'));
            setShowToast(true);
        }
    };

    const handleSave = async () => {
        if (!user || !id) {
            setToastMsg('Please sign in to save posts');
            setShowToast(true);
            return;
        }

        const newIsSaved = !isSaved;
        setIsSaved(newIsSaved);
        setToastMsg(newIsSaved ? 'Saved to collection' : 'Removed from saved');
        setShowToast(true);

        try {
            if (newIsSaved) {
                await supabase.from('saved_posts').insert({ user_id: user.id, post_id: id });
            } else {
                await supabase.from('saved_posts').delete().eq('user_id', user.id).eq('post_id', id);
            }
        } catch (error) {
            console.error('Error toggling save:', error);
            setIsSaved(!newIsSaved);
        }
    };

    const handleFollow = async () => {
        if (!user || !creator) {
            setToastMsg('Please sign in to follow');
            setShowToast(true);
            return;
        }

        const newIsFollowing = !isFollowing;
        setIsFollowing(newIsFollowing);

        try {
            if (newIsFollowing) {
                await supabase.from('followers').insert({ follower_id: user.id, following_id: creator.id });
            } else {
                await supabase.from('followers').delete().eq('follower_id', user.id).eq('following_id', creator.id);
            }
        } catch (error) {
            console.error('Error toggling follow:', error);
            setIsFollowing(!newIsFollowing);
        }
    };

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.href);
        setToastMsg('Link copied to clipboard!');
        setShowToast(true);
    };

    if (loading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin text-primary-blue" /></div>;
    if (!post) return (
        <div className="p-10 text-center">
            <h2 className="text-xl font-bold mb-2">Post not found</h2>
            {error && <p className="text-red-500 bg-red-50 p-2 rounded inline-block">{error}</p>}
            <div className="mt-4"><Link to="/" className="text-primary-blue hover:underline">Go Home</Link></div>
        </div>
    );

    return (
        <div className="max-w-6xl mx-auto pb-20 px-4 sm:px-6">
            <Link to="/" className="inline-flex items-center text-gray-500 hover:text-primary-blue my-6 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to feed
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                {/* Left Col: Image */}
                <div className="lg:col-span-3">
                    <div className="bg-white dark:bg-neutral-surface rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-lg lg:sticky lg:top-24">
                        <div className="w-full bg-gray-100 dark:bg-gray-900 relative">
                            <img src={post.image_url || (post as any).image_path} alt={post.title} className="w-full h-auto max-h-[80vh] object-contain mx-auto" />
                        </div>
                    </div>
                </div>

                {/* Right Col: Details */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-neutral-surface p-5 sm:p-8 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
                        <div className="mb-6">
                            <h1 className="text-2xl sm:text-3xl font-bold mb-3 dark:text-white font-heading leading-tight">{post.title}</h1>
                            <div className="flex flex-wrap gap-2">
                                {post.model_tags.map(t => (
                                    <span key={t} className="px-2 py-1 bg-primary-blue/10 text-primary-blue rounded text-[10px] font-bold uppercase tracking-wider">{t}</span>
                                ))}
                            </div>
                        </div>

                        {creator && (
                            <div className="flex items-center gap-4 py-4 border-t border-b border-gray-100 dark:border-gray-800 mb-6">
                                <Link to={`/creator/${creator.handle}`} className="shrink-0">
                                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm" style={{ backgroundColor: creator.avatar_color }}>
                                        {creator.handle[0].toUpperCase()}
                                    </div>
                                </Link>
                                <div className="min-w-0 flex-1">
                                    <Link to={`/creator/${creator.handle}`} className="font-bold text-lg hover:underline dark:text-white font-heading truncate block">@{creator.handle}</Link>
                                    <p className="text-xs text-gray-500 truncate">{creator.bio}</p>
                                </div>
                                {user?.id !== creator.id && (
                                    <Button
                                        variant={isFollowing ? "secondary" : "outline"}
                                        size="sm"
                                        className="ml-auto shrink-0"
                                        onClick={handleFollow}
                                    >
                                        {isFollowing ? "Following" : "Follow"}
                                    </Button>
                                )}
                            </div>
                        )}

                        <div className="flex gap-2 mb-8">
                            <Button variant="secondary" className="flex-1 gap-2 justify-center px-2" onClick={handleSave}>
                                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current text-primary-yellow' : ''}`} />
                                <span className="truncate">{isSaved ? 'Saved' : 'Save'}</span>
                            </Button>
                            <Button
                                variant="secondary"
                                className={`flex-1 gap-2 justify-center px-2 ${isLiked ? 'text-red-500 bg-red-50 dark:bg-red-900/10' : ''}`}
                                onClick={handleLike}
                            >
                                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} /> {likeCount}
                            </Button>
                            <Button variant="secondary" className="px-4" onClick={handleShare}>
                                <Share2 className="w-4 h-4" />
                            </Button>
                        </div>

                        <div className="bg-gray-50 dark:bg-black/20 p-5 rounded-xl border border-gray-200 dark:border-gray-700 relative overflow-hidden">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-bold text-gray-500 text-xs uppercase tracking-widest flex items-center gap-2">
                                    {isRevealed ? <Eye className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                                    Prompt
                                </h3>
                                <div className="text-[10px] text-gray-500 font-bold bg-white dark:bg-gray-800 px-2 py-1 rounded-full border border-gray-200 dark:border-gray-700">{post.copies} COPIES</div>
                            </div>

                            <div className="relative min-h-[120px]">
                                <p className={`font-mono text-sm leading-relaxed mb-6 transition-all duration-500 break-words ${isRevealed ? 'opacity-100 select-all blur-none text-gray-800 dark:text-gray-200' : 'opacity-50 select-none blur-md text-gray-400'}`}>
                                    {post.prompt_text}
                                </p>

                                {!isRevealed && (
                                    <div className="absolute inset-0 flex items-center justify-center z-10">
                                        <Button onClick={handleCopy} size="lg" className="shadow-xl scale-105" variant="accent">
                                            <Copy className="w-5 h-5 mr-2" />
                                            Copy to Reveal
                                        </Button>
                                    </div>
                                )}
                            </div>

                            {isRevealed && (
                                <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs font-bold uppercase tracking-wide rounded-lg flex items-center animate-in fade-in justify-center border border-green-200 dark:border-green-900">
                                    <Copy className="w-4 h-4 mr-2" /> Copied!
                                </div>
                            )}
                        </div>

                        <div className="mt-6 flex flex-wrap gap-2">
                            {post.tags && Array.isArray(post.tags) && post.tags.map(tag => (
                                <span key={tag} className="flex items-center text-[10px] font-bold uppercase tracking-wider text-gray-500 bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                                    <Tag className="w-3 h-3 mr-1" /> {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="hidden lg:block">
                        <AdPlaceholderBox className="h-64" />
                    </div>
                </div>
            </div>

            {!fromProfile && similarPosts.length > 0 && (
                <div className="mt-20">
                    <h2 className="text-xl font-bold dark:text-white mb-6 flex items-center gap-2 font-heading">
                        <Sparkles className="w-5 h-5 text-primary-yellow" /> You Might Also Like
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {similarPosts.map(p => (
                            <PostCard key={p.id} post={p} variant="compact" />
                        ))}
                    </div>
                </div>
            )}

            <div className="lg:hidden mt-8">
                <AdPlaceholderBox className="h-32" />
            </div>

            <AdInterstitial isOpen={isCopying} onComplete={onCopyComplete} />
            <Toast message={toastMsg} isVisible={showToast} onClose={() => setShowToast(false)} />
        </div>
    );
};
