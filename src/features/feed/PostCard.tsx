
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Copy, Heart, Check, ExternalLink, Share2, Bookmark } from 'lucide-react';
import { Post, User } from '../../shared/types';
import { mockApi } from '../../shared/services/mockDb';
import { Button, Toast } from '../../shared/ui/Shared';
import { AdInterstitial } from '../../shared/ui/AdInterstitial';

interface PostCardProps {
  post: Post;
  showCreator?: boolean;
  variant?: 'standard' | 'compact' | 'hero';
  minimal?: boolean;
}

export const PostCard: React.FC<PostCardProps> = ({ post, showCreator = true, variant = 'standard', minimal = false }) => {
  const [isCopying, setIsCopying] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [justCopied, setJustCopied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [creator, setCreator] = useState<User | undefined>(undefined);
  const navigate = useNavigate();

  useEffect(() => {
    if (showCreator && !post.is_sponsored && !minimal) {
      mockApi.getUser(post.creator_id).then(setCreator);
    }
  }, [post.creator_id, showCreator, post.is_sponsored, minimal]);

  const handleCopyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsCopying(true);
  };

  const handleShareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(window.location.origin + '/#/post/' + post.id);
    setToastMsg('Link copied to clipboard!');
    setShowToast(true);
  };

  const handleSaveClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSaved(!isSaved);
    setToastMsg(isSaved ? 'Removed from saved' : 'Saved to profile');
    setShowToast(true);
  };

  const handleCategoryClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/explore?category=${post.category}`);
  };

  const handleAdComplete = async () => {
    setIsCopying(false);
    try {
      await navigator.clipboard.writeText(post.prompt_text);
      await mockApi.incrementCopy(post.id);
      setToastMsg('Prompt copied — ready to paste!');
      setShowToast(true);
      setJustCopied(true);
      setTimeout(() => setJustCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  // Sponsored Post Render
  if (post.is_sponsored) {
    return (
      <div className="bg-gray-50 dark:bg-neutral-surface border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow h-full flex flex-col relative group">
        <div className="absolute top-2 left-2 bg-white/90 dark:bg-black/90 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest text-gray-500 z-10">Sponsored</div>
        <div className={`relative overflow-hidden ${minimal ? 'aspect-auto' : 'aspect-[4/3]'}`}>
          <img src={post.image_url} alt="Ad" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity grayscale-[20%] group-hover:grayscale-0" />
          <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-transparent transition-colors">
            <ExternalLink className="text-white w-8 h-8 opacity-80" />
          </div>
        </div>
        {!minimal && (
          <div className="p-4 flex-1 flex flex-col">
            <h3 className="font-bold text-gray-900 dark:text-gray-100 line-clamp-1">{post.title}</h3>
            <p className="text-xs text-gray-500 mb-4">Promoted by {post.sponsored_brand}</p>
            <Button variant="secondary" className="w-full mt-auto text-xs">Learn More</Button>
          </div>
        )}
      </div>
    );
  }

  // Determine Aspect Ratio based on variant
  const aspectRatio = variant === 'hero' ? 'aspect-video' : 'aspect-auto';

  // Standard Render
  return (
    <>
      <div className={`bg-white dark:bg-neutral-surface rounded-xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group`}>
        {/* Image Area */}
        <Link to={`/post/${post.id}`} className={`relative block overflow-hidden bg-gray-100 dark:bg-gray-800 ${aspectRatio}`}>
          <img
            src={post.image_url || (post as any).image_path}
            alt={post.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {!minimal && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              {/* Prompt Text Overlay */}
              <div className="text-white text-xs font-bold flex items-center gap-2">
                <Copy className="w-3 h-3" /> View to Copy Prompt
              </div>
            </div>
          )}
          {/* Category Chip */}
          {!minimal && (
            <button
              onClick={handleCategoryClick}
              className="absolute top-3 right-3 bg-black/40 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded-full font-medium opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60"
            >
              {post.category}
            </button>
          )}
        </Link>

        {/* Content Area */}
        {!minimal && (
          <div className="p-3 flex flex-col flex-1">
            <div className="flex justify-between items-start mb-1">
              <Link to={`/post/${post.id}`} className={`font-semibold leading-tight hover:text-primary-yellow line-clamp-1 text-neutral-dark dark:text-gray-100 ${variant === 'hero' ? 'text-lg' : 'text-sm'}`} title={post.title}>
                {post.title}
              </Link>
            </div>

            {/* Creator & Actions Row */}
            <div className="mt-auto pt-3 flex items-center justify-between">
              {showCreator && creator ? (
                <Link to={`/creator/${creator.handle}`} className="flex items-center gap-2 group/creator min-w-0">
                  <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-[8px] text-white font-bold" style={{ backgroundColor: creator.avatar_color }}>
                    {creator.handle[0].toUpperCase()}
                  </div>
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400 group-hover/creator:text-primary-yellow truncate">
                    @{creator.handle}
                  </span>
                </Link>
              ) : <span />}

              <div className="flex items-center gap-1">
                <button onClick={handleSaveClick} className={`p-1.5 transition-colors ${isSaved ? 'text-primary-yellow' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'}`}>
                  <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                </button>
                <button onClick={handleShareClick} className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                  <Share2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleCopyClick}
                  className={`ml-1 flex items-center justify-center h-7 px-3 rounded-lg text-xs font-medium transition-all ${justCopied
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                    : 'bg-primary-yellow/10 text-primary-yellow hover:bg-primary-yellow hover:text-white'
                    }`}
                >
                  {justCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span className="ml-1">{justCopied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <AdInterstitial isOpen={isCopying} onComplete={handleAdComplete} />
      <Toast message={toastMsg} isVisible={showToast} onClose={() => setShowToast(false)} />
    </>
  );
};
