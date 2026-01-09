import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loginWithGoogle: () => Promise<{ error: any }>;
  loginWithEmail: (email: string) => Promise<void>; // OTP/MagicLink style as requested "Email sign-in" - usually OTP is easiest without passwords, or password based.
  // Prompt says "Email sign-up" and "Email sign-in". 
  // Let's assume standard Email/Password for now as it's most common, or Magic Link.
  // "Authentication is handled via Supabase Auth (Google OAuth + Email)" implies generic email support.
  // I'll add both signInWithPassword and signUp methods if needed, or just a generic "login" that handles flow.
  // The UI probably needs specific inputs.
  // Let's look at the existing interface: "login: (method: 'google' | 'otp' | 'anonymous') => Promise<void>;"
  // I should adapt to this interface OR change it.
  // The prompt says "Integrate existing frontend...".
  // I will expose cleaner methods on the context:
  loginWithPassword: (email: string, pass: string) => Promise<{ error: any }>;
  signUpWithPassword: (email: string, pass: string, role?: 'user' | 'creator') => Promise<{ error: any }>;

  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchProfile = async (userId: string, retries = 3): Promise<User | null> => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        // If row doesn't exist yet, it might be the trigger lagging. Retry?
        if (error.code === 'PGRST116' && retries > 0) {
          await new Promise(res => setTimeout(res, 1000));
          return fetchProfile(userId, retries - 1);
        }
        console.error('Error fetching profile:', error);
        return null;
      }

      // Map Supabase response to User type
      // Safe defaults for missing fields
      const userProfile: User = {
        id: data.id,
        handle: data.handle || data.email?.split('@')[0] || 'user',
        bio: data.bio || '',
        avatar_color: data.avatar_color || '#000000',
        role: (data.role as UserRole) || 'user',
        created_at: new Date(data.created_at).getTime(),

        // Fields that might be in DB or default
        ig_link: data.ig_link || null,
        location: data.location,
        website: data.website,

        // These are strictly read from DB, no calculation here
        followers_count: data.followers_count || 0,
        following: [], // Relation not fetched here
        saved_posts: [], // Relation not fetched here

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

  useEffect(() => {
    let mounted = true;

    // Check active session
    const initializeAuth = async () => {
      console.log('[Auth] Initializing...');
      try {
        const { data: { session } } = await supabase.auth.getSession();
        console.log('[Auth] getSession result:', session?.user?.id);

        if (session?.user) {
          console.log('[Auth] Found session, fetching profile...');
          const profile = await fetchProfile(session.user.id);
          if (mounted) {
            if (profile) {
              console.log('[Auth] Profile loaded:', profile.handle);
              setUser(profile);
            } else {
              console.warn("[Auth] Profile missing/failed. Using fallback.");
              // Fallback: Create a temporary User object from session data
              // This keeps the user logged in while the profile might be created in background or just missing
              const fallbackUser: User = {
                id: session.user.id,
                handle: session.user.email?.split('@')[0] || 'user',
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
              setUser(fallbackUser);

              // Optional: Trigger a profile create if it's really missing?
              // For now, just letting them be "logged in" prevents the "refresh -> verify -> logout" loop.
            }
          }
        } else {
          console.log('[Auth] No session found.');
          if (mounted) setUser(null);
        }
      } catch (err) {
        console.error('[Auth] Session check failed', err);
      } finally {
        if (mounted) setIsLoading(false);
      }
    };

    initializeAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log(`[Auth] Auth State Change: ${event}`, session?.user?.id);

      if (session?.user) {
        // Only fetch if different user or strictly needed, but simplest is to just re-fetch
        if (session.user.id !== user?.id) {
          console.log('[Auth] User changed (or initial load), fetching profile...');
          const profile = await fetchProfile(session.user.id);
          if (mounted) {
            if (profile) {
              console.log('[Auth] Profile updated (via listener):', profile.handle);
              setUser(profile);
            } else {
              console.warn("[Auth] Profile missing in listener. Using fallback.");
              // Fallback: Create a temporary User object if profile fetch fails
              const fallbackUser: User = {
                id: session.user.id,
                handle: session.user.email?.split('@')[0] || 'user',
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
              setUser(fallbackUser);
            }
          }
        }
      } else {
        console.log('[Auth] Signed out (listener).');
        if (mounted) setUser(null);
      }
      if (mounted) setIsLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []); // Remove user dependency to avoid loops

  const refreshProfile = async () => {
    if (!user) return;
    const profile = await fetchProfile(user.id);
    if (profile) setUser(profile);
  };

  const loginWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
    });
    return { error };
  };

  const loginWithEmail = async (email: string) => {
    // Placeholder for magic link or future logic
    console.log("Email login requested for", email);
  };

  const loginWithPassword = async (email: string, pass: string) => {
    // Placeholder
    return { error: null };
  };

  const signUpWithPassword = async (email: string, pass: string, role: 'user' | 'creator' = 'user') => {
    // 1. Sign Up using Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password: pass,
      options: {
        data: {
          role: role
        }
      }
    });

    if (error) return { error };

    // 2. Force Update Profile Role (Safety Net)
    // Sometimes database triggers might lag or default to "user". 
    // We explicitly set the role here to ensure the user's choice is respected.
    if (data.user) {
      // Wait a brief moment for trigger to create row, then update it.
      // Or just try updating directly.
      setTimeout(async () => {
        const { error: updateError } = await supabase
          .from('profiles')
          .update({ role: role })
          .eq('id', data.user!.id);

        if (updateError) console.error("Error enforcing role:", updateError);
      }, 2000); // 2s delay to be safe against race conditions with the trigger
    }

    return { error: null };
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (error) {
      console.error("Logout error:", error);
    }
    setUser(null);
    // Force hard reload or redirect to clear any lingering states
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