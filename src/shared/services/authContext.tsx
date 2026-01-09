import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loginWithGoogle: () => Promise<{ error: any }>;
  loginWithEmail: (email: string) => Promise<void>;
  loginWithPassword: (email: string, pass: string) => Promise<{ error: any }>;
  signUpWithPassword: (email: string, pass: string, role?: 'user' | 'creator') => Promise<{ error: any }>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Helper to fetch profile with timeout to prevent hanging
  const fetchProfile = async (userId: string, retries = 3): Promise<User | null> => {
    try {
      // 5 second timeout
      const fetchPromise = supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Profile fetch timeout')), 5000)
      );

      const { data, error } = await Promise.race([fetchPromise, timeoutPromise]) as any;

      if (error) {
        // If row doesn't exist yet, it might be the trigger lagging. Retry?
        if (error.code === 'PGRST116' && retries > 0) {
          console.log(`[Auth] Profile not found, retrying... (${retries})`);
          await new Promise(res => setTimeout(res, 1000));
          return fetchProfile(userId, retries - 1);
        }
        console.error('Error fetching profile:', error);
        return null;
      }

      // Map Supabase response to User type
      const userProfile: User = {
        id: data.id,
        handle: data.handle || data.email?.split('@')[0] || 'user',
        bio: data.bio || '',
        avatar_color: data.avatar_color || '#000000',
        role: (data.role as UserRole) || 'user',
        created_at: new Date(data.created_at).getTime(),
        ig_link: data.ig_link || null,
        location: data.location,
        website: data.website,
        followers_count: data.followers_count || 0,
        following: [],
        saved_posts: [],
        settings: data.settings || {
          notifications: {
            likes: true, copies: true, newFollowers: true,
            commentsOnMyPosts: true, mentions: true, systemUpdates: true
          },
          privacy: {
            privateAccount: false, hideLikes: false,
            hideBookmarks: true, allowMessages: true
          }
        },
        earnings: {
          balance: data.earnings_balance || 0,
          lifetime: data.earnings_lifetime || 0,
          last_month: data.earnings_last_month || 0
        }
      };

      return userProfile;
    } catch (err) {
      console.error('Unexpected error fetching profile:', err);
      return null;
    }
  };

  const getFallbackUser = (sessionUser: any): User => {
    return {
      id: sessionUser.id,
      handle: sessionUser.email?.split('@')[0] || 'user',
      bio: '',
      role: 'user',
      created_at: Date.now(),
      avatar_color: '#3b82f6',
      followers_count: 0,
      following: [],
      saved_posts: [],
      ig_link: null,
      earnings: { balance: 0, lifetime: 0, last_month: 0 },
      settings: {
        notifications: { likes: true, copies: true, newFollowers: true, commentsOnMyPosts: true, mentions: true, systemUpdates: true },
        privacy: { privateAccount: false, hideLikes: false, hideBookmarks: true, allowMessages: true }
      }
    };
  };

  useEffect(() => {
    let mounted = true;

    const initializeAuth = async () => {
      console.log('[Auth] Initializing...');
      try {
        const { data: { session } } = await supabase.auth.getSession();

        if (session?.user) {
          console.log('[Auth] Found session, fetching profile...');
          const profile = await fetchProfile(session.user.id);

          if (mounted) {
            if (profile) {
              console.log('[Auth] Profile loaded:', profile.handle);
              setUser(profile);
            } else {
              console.warn("[Auth] Profile missing/failed. Using fallback.");
              setUser(getFallbackUser(session.user));
            }
          }
        } else {
          console.log('[Auth] No session found in storage.');
          if (mounted) setUser(null);
        }
      } catch (err) {
        console.error('[Auth] Session check failed', err);
      } finally {
        if (mounted) setIsLoading(false);
      }
    };

    // Run initialization
    initializeAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log(`[Auth] Auth State Change: ${event}`, session?.user?.id);

      if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
        if (session?.user) {
          // If we already have a user and the ID matches, we might just need to update headers
          // But to be safe, we check if we need to fetch profile (e.g. initial load handled by listener instead of getSession)
          if (session.user.id !== user?.id) {
             console.log('[Auth] New user detected (listener), fetching profile...');
             // Ensure loading state if it was somehow false (e.g. getSession missed it)
             // But be careful not to trigger infinite loaders if profile fetch fails

             const profile = await fetchProfile(session.user.id);
             if (mounted) {
               if (profile) {
                 setUser(profile);
               } else {
                 setUser(getFallbackUser(session.user));
               }
             }
          }
        }
      } else if (event === 'SIGNED_OUT') {
        if (mounted) setUser(null);
      }

      // Ensure loading is false after any auth event processing
      // This is a backup to initializeAuth's finally block
      if (mounted) setIsLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const loginWithGoogle = async () => {
    setIsLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin + '/#/auth/callback'
      }
    });
    if (error) setIsLoading(false);
    return { error };
  };

  const loginWithEmail = async (email: string) => {
    console.log("Email login requested for", email);
  };

  const loginWithPassword = async (email: string, pass: string) => {
    setIsLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
        email,
        password: pass
    });
    if (error) setIsLoading(false);
    return { error };
  };

  const signUpWithPassword = async (email: string, pass: string, role: 'user' | 'creator' = 'user') => {
    setIsLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email,
      password: pass,
      options: {
        data: {
          role: role
        }
      }
    });

    if (error) {
        setIsLoading(false);
        return { error };
    }

    // Role is handled by trigger in DB, but we can double check or update if needed
    // The trigger uses raw_user_meta_data->>'role'

    return { error: null };
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (error) {
      console.error("Logout error:", error);
    }
    setUser(null);
    window.location.href = '/';
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      loginWithGoogle,
      loginWithEmail,
      loginWithPassword,
      signUpWithPassword,
      logout,
      isLoading
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
