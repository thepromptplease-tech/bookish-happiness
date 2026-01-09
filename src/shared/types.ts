export type UserRole = 'creator' | 'user' | 'admin';

export interface UserSettings {
  notifications: {
    likes: boolean;
    copies: boolean;
    newFollowers: boolean;
    commentsOnMyPosts: boolean;
    mentions: boolean;
    systemUpdates: boolean;
  };
  privacy: {
    privateAccount: boolean;
    hideLikes: boolean;
    hideBookmarks: boolean;
    allowMessages: boolean;
  };
}

export interface User {
  id: string;
  handle: string;
  bio: string;
  ig_link: string | null;
  created_at: number;
  following: string[];
  followers_count: number;
  saved_posts: string[];
  role: UserRole;
  avatar_color: string;
  location?: string;
  website?: string;
  settings?: UserSettings; // New field
  earnings: {
    balance: number;
    lifetime: number;
    last_month: number;
  };
}

export type PostCategory = 'Realistic' | 'Anime' | 'Fashion' | 'Product' | 'Cinematic' | 'UI/UX' | 'Logo' | 'Writing' | '3D' | 'Illustration' | 'Abstract' | 'Wallpaper' | 'Fantasy' | 'Architecture' | 'Web Design' | 'Graphic Design';

export interface Post {
  id: string;
  creator_id: string;
  title: string;
  image_url: string;
  prompt_text: string;
  category: PostCategory;
  tags: string[];
  model_tags: string[];
  created_at: number;
  views: number;
  copies: number;
  likes: number;
  is_sponsored?: boolean;
  sponsored_brand?: string;
  collection?: string; // e.g., "Cinematic Portraits"
}

export interface AnalyticsEvent {
  id: string;
  post_id: string;
  user_id: string | null;
  event_type: 'view' | 'copy' | 'click_ad';
  timestamp: number;
}

export interface DailyStat {
  date: string;
  views: number;
  copies: number;
  earnings: number;
}

export interface TrafficSource {
  name: string;
  value: number; // Percentage
}

export interface AudienceStat {
  label: string;
  value: number;
}

export interface PayoutItem {
  id: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Processing' | 'Scheduled';
  source: 'Ad Revenue' | 'Creator Fund';
}