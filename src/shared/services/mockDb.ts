import { supabase } from './supabaseClient';
import { User, Post, DailyStat, TrafficSource, PostCategory, PayoutItem, AudienceStat } from '../types';

// Helpers to match Types (Supabase returns ISO string dates, App expects number timestamps)
const mapPost = (p: any): Post => ({
  ...p,
  created_at: new Date(p.created_at).getTime(),
  // Arrays might come back as null if empty in some configs, ensure []
  tags: p.tags || [],
  model_tags: p.model_tags || []
});

const mapUser = (u: any): User => ({
  ...u,
  created_at: new Date(u.created_at).getTime(),
  following: u.following || [],
  saved_posts: u.saved_posts || []
});

// Keep constants for compatibility
export const CATEGORIES: PostCategory[] = [
  'Realistic', 'Anime', 'Fashion', 'Product', 'Cinematic', 'UI/UX', 'Logo',
  'Writing', '3D', 'Illustration', 'Abstract', 'Wallpaper', 'Fantasy', 'Architecture'
];

export const COMING_SOON_CATEGORIES = ['Writing', 'Web Design', 'Graphic Design'];

export const COLLECTIONS = [
  "Cinematic Portraits", "Anime Fashion Mashups", "Product Shots / E-commerce",
  "UI and App Screens", "3D Worlds", "Fantasy & Dream Worlds", "Wallpapers", "AI Writing Starters"
];

// --- API ---

export const mockApi = {
  getPosts: async (options?: {
    limit?: number;
    category?: string;
    sort?: 'new' | 'trending' | 'popular';
    search?: string;
    collection?: string;
  }): Promise<Post[]> => {
    let query = supabase.from('posts').select('*');

    if (options?.category) {
      query = query.eq('category', options.category);
    }

    if (options?.collection) {
      query = query.eq('collection', options.collection);
    }

    if (options?.search) {
      query = query.ilike('prompt_text', `%${options.search}%`);
      // Note: Supabase basic search. For better search, use Postgres Full Text Search.
    }

    if (options?.sort) {
      if (options.sort === 'new') query = query.order('created_at', { ascending: false });
      // 'popular' and 'trending' require views/likes/copies columns which we have
      if (options.sort === 'popular') query = query.order('likes', { ascending: false });
      if (options.sort === 'trending') query = query.order('copies', { ascending: false });
    } else {
      query = query.order('created_at', { ascending: false });
    }

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;
    if (error) {
      console.error("Error fetching posts:", error);
      return [];
    }
    return (data || []).map(mapPost);
  },

  getFeed: async (type: 'foryou' | 'following'): Promise<Post[]> => {
    const { data: { session } } = await supabase.auth.getSession();

    if (type === 'following' && session) {
      // Get following IDs first
      const { data: profile } = await supabase.from('profiles').select('following').eq('id', session.user.id).single();
      const followingIds = profile?.following || [];

      if (followingIds.length > 0) {
        const { data } = await supabase.from('posts').select('*').in('creator_id', followingIds).order('created_at', { ascending: false });
        return (data || []).map(mapPost);
      }
      return [];
    } else {
      // For You: Just latest posts for now
      // Supabase doesn't have "random" easily without RPC
      const { data } = await supabase.from('posts').select('*').order('created_at', { ascending: false }).limit(40);
      return (data || []).map(mapPost);
    }
  },

  getRecommended: async (_reason: string): Promise<Post[]> => {
    const { data } = await supabase.from('posts').select('*').limit(8); // Basic
    return (data || []).map(mapPost);
  },

  getPostById: async (id: string): Promise<Post | undefined> => {
    const { data } = await supabase.from('posts').select('*').eq('id', id).single();
    return data ? mapPost(data) : undefined;
  },

  getUser: async (id: string): Promise<User | undefined> => {
    const { data } = await supabase.from('profiles').select('*').eq('id', id).single();
    return data ? mapUser(data) : undefined;
  },

  getUserByHandle: async (handle: string): Promise<User | undefined> => {
    const { data } = await supabase.from('profiles').select('*').eq('handle', handle).single();
    return data ? mapUser(data) : undefined;
  },

  getCreatorPosts: async (creatorId: string): Promise<Post[]> => {
    const { data } = await supabase.from('posts').select('*').eq('creator_id', creatorId);
    return (data || []).map(mapPost);
  },

  createPost: async (postData: Partial<Post>): Promise<Post> => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) throw new Error("Not authenticated");

    const newPost = {
      creator_id: session.user.id,
      title: postData.title || 'Untitled',
      image_path: postData.image_url, // Map App 'image_url' to DB 'image_path'
      prompt_text: postData.prompt_text || '',
      // category: postData.category, // Column missing in DB, omitting to prevent error
      tags: (postData.tags || []).join(','), // Array -> CSV string
      model_tag: (postData.model_tags || [])[0] || null, // Array -> Single string
    };

    const { data, error } = await supabase.from('posts').insert(newPost).select().single();

    if (error) {
      console.error("Error creating post:", error);
      throw error;
    }
    return mapPost(data);
  },

  incrementCopy: async (postId: string): Promise<void> => {
    // Calling an RPC is better for atomic increment, but for now:
    // We will just optimistically assume success or setup RPC later.
    // Simple approach: Get, increment, update (race condition prone but fine for MVP)
    // Actually, let's use rpc if we had it. "increment_copies"
    // Fallback:
    const { data: post } = await supabase.from('posts').select('copies').eq('id', postId).single();
    if (post) {
      await supabase.from('posts').update({ copies: post.copies + 1 }).eq('id', postId);
    }
  },

  getCurrentUser: (): User => {
    // This method was synchronous in mockDb. It shouldn't be used directly in new code.
    // AuthContext handles current user state.
    // We return a dummy or rely on AuthContext.
    throw new Error("getCurrentUser is deprecated. Use useAuth() context.");
  },

  getAnalytics: async (): Promise<{
    daily: DailyStat[],
    sources: TrafficSource[],
    payouts: PayoutItem[],
    audienceGeo: AudienceStat[],
    audienceTime: AudienceStat[]
  }> => {
    // Keep mock analytics for now as requested
    const daily: DailyStat[] = Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 86400000).toISOString().split('T')[0],
      views: Math.floor(Math.random() * 2000) + 500,
      copies: Math.floor(Math.random() * 300) + 20,
      earnings: parseFloat((Math.random() * 15).toFixed(2))
    }));

    const sources: TrafficSource[] = [
      { name: 'For You Feed', value: 45 },
      { name: 'Search', value: 20 },
      { name: 'Profile Page', value: 15 },
      { name: 'Explore Grid', value: 15 },
      { name: 'External', value: 5 },
    ];

    const payouts: PayoutItem[] = [
      { id: 'pay1', date: '2023-10-01', amount: 124.50, status: 'Paid', source: 'Ad Revenue' },
      { id: 'pay2', date: '2023-09-01', amount: 98.20, status: 'Paid', source: 'Ad Revenue' },
      { id: 'pay3', date: '2023-11-01', amount: 156.00, status: 'Scheduled', source: 'Ad Revenue' },
    ];

    const audienceGeo: AudienceStat[] = [
      { label: 'United States', value: 40 },
      { label: 'United Kingdom', value: 15 },
      { label: 'Germany', value: 10 },
      { label: 'Brazil', value: 8 },
      { label: 'Other', value: 27 },
    ];

    const audienceTime: AudienceStat[] = [
      { label: '0-4h', value: 5 },
      { label: '4-8h', value: 12 },
      { label: '8-12h', value: 35 },
      { label: '12-16h', value: 28 },
      { label: '16-20h', value: 15 },
      { label: '20-24h', value: 5 },
    ];

    return new Promise(resolve => setTimeout(() => resolve({ daily, sources, payouts, audienceGeo, audienceTime }), 600));
  },

  getCollections: (): string[] => COLLECTIONS,
  getCategories: (): string[] => CATEGORIES,
  getComingSoonCategories: (): string[] => COMING_SOON_CATEGORIES
};