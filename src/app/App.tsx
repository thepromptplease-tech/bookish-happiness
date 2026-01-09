import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';

import { Layout } from '../shared/ui/Layout';
import { Home } from '../features/feed/Home';
import { Landing } from '../pages/Landing';
import { Explore } from '../features/feed/Explore';
import { Search } from '../pages/Search';
import { CreatePost } from '../features/creator/CreatePost';
import { PostDetail } from '../features/feed/PostDetail';
import { CreatorProfile } from '../features/creator/CreatorProfile';
import { CreatorStudio } from '../features/creator/CreatorStudio';
import { Earnings } from '../features/creator/Earnings';
import { Settings } from '../pages/Settings';
import { EditProfile } from '../features/creator/EditProfile';
import { PrivacySettings } from '../pages/PrivacySettings';
import { NotificationSettings } from '../pages/NotificationSettings';
import { Admin } from '../pages/Admin';
import { About } from '../pages/About';
import { Terms } from '../pages/Terms';
import { Privacy } from '../pages/Privacy';
import { NotFound } from '../pages/NotFound';
import { Maintenance } from '../pages/Maintenance';
import { AuthProvider, useAuth } from '../shared/services/authContext';
import { ErrorBoundary } from '../shared/ui/ErrorBoundary';
import { BecomeCreator } from '../features/creator/BecomeCreator';
import { AuthPage } from '../features/auth/Auth';
import { ComingSoon } from '../pages/ComingSoon';
import { Profile } from '../pages/Profile';
import { Careers } from '../pages/Careers';
import { GetTheApp } from '../pages/GetTheApp';
import { Help } from '../pages/Help';
import { Contact } from '../pages/Contact';
import { Blog } from '../pages/Blog';
import { NoStringsAttached } from '../pages/NoStringsAttached';
import { FriendsWithBenefits } from '../pages/FriendsWithBenefits';
import { OpenRoles } from '../pages/OpenRoles';
import OtherTools from '../pages/OtherTools';
import ScrollManager from '../shared/ui/ScrollManager';

const AuthCallback = () => <div className="p-20 text-center"><h2 className="animate-pulse">Authenticating...</h2></div>;

const RootRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();

  // Show a simple loading state to prevent flickering of the Landing page
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background-light dark:bg-background-dark">
        <div className="animate-pulse text-xl font-bold text-gray-400">Loading...</div>
      </div>
    );
  }

  return isAuthenticated ? <Navigate to="/home" replace /> : <Landing />;
};

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <AuthProvider>
          <HashRouter>
            <ScrollManager />
            <Layout>
              <Routes>
                <Route path="/" element={<RootRoute />} />
                <Route path="/home" element={<Home />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/search" element={<Search />} />
                <Route path="/create" element={<CreatePost />} />
                <Route path="/post/:id" element={<PostDetail />} />
                <Route path="/creator/studio" element={<CreatorStudio />} />
                <Route path="/earnings" element={<Earnings />} />
                <Route path="/creator/:handle" element={<CreatorProfile />} />
                <Route path="/profile" element={<Profile />} />

                {/* New Pages */}
                <Route path="/become-creator" element={<BecomeCreator />} />
                <Route path="/coming-soon" element={<ComingSoon />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/careers/roles" element={<OpenRoles />} />
                <Route path="/get-the-app" element={<GetTheApp />} />
                <Route path="/help" element={<Help />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/other-tools" element={<OtherTools />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/no-strings-attached" element={<NoStringsAttached />} />
                <Route path="/friends-with-benefits" element={<FriendsWithBenefits />} />

                {/* Auth Routes */}
                <Route path="/auth/login" element={<AuthPage initialMode="login" />} />
                <Route path="/auth/signup" element={<AuthPage initialMode="signup" />} />
                <Route path="/auth/callback" element={<AuthCallback />} />

                {/* Settings Sub-routes */}
                <Route path="/settings" element={<Settings />} />
                <Route path="/settings/profile" element={<EditProfile />} />
                <Route path="/settings/privacy" element={<PrivacySettings />} />
                <Route path="/settings/notifications" element={<NotificationSettings />} />

                <Route path="/admin" element={<Admin />} />

                <Route path="/terms" element={<Terms />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/about" element={<About />} />
                <Route path="/maintenance" element={<Maintenance />} />

                {/* 404 Fallback */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Layout>
          </HashRouter>
        </AuthProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
};

export default App;
