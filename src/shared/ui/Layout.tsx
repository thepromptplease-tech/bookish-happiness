
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Compass, PlusSquare, User, Search, Sun, Moon, LogIn, Menu, Zap, X, LogOut, Settings, ChevronDown, HelpCircle, Layout as LayoutIcon } from 'lucide-react';
import { useAuth } from '../services/authContext';
import { Button } from './Shared';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const [isDark, setIsDark] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const profileRef = useRef<HTMLDivElement>(null);

  const location = useLocation();
  const navigate = useNavigate();

  const isLanding = location.pathname === '/';
  const isBecomeCreator = location.pathname === '/become-creator';
  const isAuthPage = location.pathname.startsWith('/auth');

  const isAppMode = !isLanding && !isBecomeCreator;
  const isFullWidthPage = !isAppMode;

  useEffect(() => {
    if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Header Hide/Show on Scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowHeader(false);
      } else {
        setShowHeader(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileDropdownOpen(false);
    setShowHeader(true);
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [profileRef]);

  const toggleTheme = () => {
    const newVal = !isDark;
    setIsDark(newVal);
    if (newVal) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path ? 'text-primary-yellow' : 'text-neutral-muted dark:text-gray-400';

  if (isAuthPage) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark text-neutral-dark dark:text-gray-100 font-sans">
        {children}
      </div>
    );
  }

  const AppSidebar = () => {
    const NavItem = ({ to, icon: Icon, label, exact }: { to: string, icon: any, label: string, exact?: boolean }) => {
      const active = exact ? location.pathname === to : location.pathname.startsWith(to);
      const isHome = to === '/home';
      const actuallyActive = isHome ? location.pathname === '/home' : active;

      return (
        <Link to={to} className={`flex items-center gap-4 p-3 mb-2 rounded-xl transition-all group/item overflow-hidden whitespace-nowrap ${actuallyActive ? 'bg-blue-50 dark:bg-blue-900/20 text-primary-blue' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
          <Icon className={`w-6 h-6 flex-shrink-0 ${actuallyActive ? 'text-primary-blue' : 'text-gray-500 group-hover/item:text-gray-900 dark:group-hover/item:text-white'}`} />
          <span className="font-medium opacity-0 group-hover/sidebar:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover/sidebar:translate-x-0">
            {label}
          </span>
        </Link>
      )
    }

    return (
      <aside className="hidden md:flex flex-col fixed left-0 top-16 bottom-0 w-20 hover:w-64 bg-white dark:bg-[#0B0F12] border-r border-gray-200 dark:border-gray-800 z-50 transition-all duration-300 ease-in-out group/sidebar shadow-[4px_0_24px_rgba(0,0,0,0.02)] py-6 px-3">
        <div className="flex-1">
          <NavItem to="/home" icon={Home} label="Home" />
          <NavItem to="/explore" icon={Compass} label="Explore" />
          {user?.role === 'creator' && (
            <NavItem to="/create" icon={PlusSquare} label="Create" />
          )}
          {user?.role === 'creator' && (
            <NavItem to="/creator/studio" icon={LayoutIcon} label="Studio" />
          )}
          <NavItem to="/profile" icon={User} label="Profile" />
        </div>

        <div className="mt-auto border-t border-gray-100 dark:border-gray-800 pt-4">
          <NavItem to="/settings" icon={Settings} label="Settings" />
          <NavItem to="/help" icon={HelpCircle} label="Help" />
        </div>
      </aside>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark text-neutral-dark dark:text-gray-100 font-sans">

      {/* Top Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] px-4 h-16 flex items-center justify-between transition-transform duration-300 ${showHeader ? 'translate-y-0' : '-translate-y-full'} ${isLanding ? 'bg-white/90 dark:bg-[#0B0F12]/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800' : 'bg-white dark:bg-[#0B0F12] border-b border-gray-200 dark:border-gray-800'}`}
      >
        <div className="flex items-center gap-4 md:gap-6">
          <Link to="/" className="text-2xl font-bold tracking-tight flex items-center gap-0.5 z-10 relative font-heading">
            <span>Prompt</span><span className="text-primary-blue">Please</span>
          </Link>

          {!isAppMode && (
            <div className="hidden md:flex items-center gap-6 ml-4 z-10 relative">
              <Link to="/explore" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary-blue transition">Explore</Link>
              <Link to="/about" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary-blue transition">About</Link>
            </div>
          )}
        </div>

        {isAppMode && (
          <form onSubmit={handleSearch} className="hidden sm:block flex-1 max-w-md mx-8 relative z-10">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary-yellow transition-colors" />
              <input
                type="text"
                placeholder="Search prompts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-100 dark:bg-gray-800 border-transparent focus:border-primary-yellow/50 border rounded-full py-2 pl-10 pr-4 text-sm focus:ring-4 focus:ring-primary-yellow/10 outline-none transition-all"
              />
            </div>
          </form>
        )}

        <div className="flex items-center gap-3 relative z-10">
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition text-gray-500 dark:text-gray-400">
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <div className="hidden md:flex items-center gap-2">
            {isAuthenticated && user ? (
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center gap-2 pl-2 border-l border-gray-200 dark:border-gray-700 focus:outline-none"
                >
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-sm ring-2 ring-white dark:ring-black" style={{ backgroundColor: user.avatar_color }}>
                    {user.handle[0].toUpperCase()}
                  </div>
                  <ChevronDown className="w-3 h-3 text-gray-500" />
                </button>

                {isProfileDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-neutral-surface border border-gray-100 dark:border-gray-700 rounded-xl shadow-xl py-1 animate-in fade-in slide-in-from-top-2 overflow-hidden">
                    <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-700">
                      <p className="text-xs text-gray-500">Signed in as</p>
                      <p className="font-bold text-sm truncate dark:text-white">@{user.handle}</p>
                    </div>

                    <Link to="/profile" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800">
                      <User className="w-4 h-4" /> Profile
                    </Link>

                    {user.role === 'creator' && (
                      <Link to="/creator/studio" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <LayoutIcon className="w-4 h-4" /> Creator Studio
                      </Link>
                    )}

                    <Link to="/settings" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800">
                      <Settings className="w-4 h-4" /> Settings
                    </Link>

                    <div className="border-t border-gray-100 dark:border-gray-700 mt-1">
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 w-full text-left"
                      >
                        <LogOut className="w-4 h-4" /> Log Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                {(isLanding || isBecomeCreator) ? (
                  <>
                    {!isBecomeCreator && (
                      <Link to="/become-creator" className="hidden sm:inline-flex text-sm font-bold text-gray-700 dark:text-gray-200 hover:text-primary-blue mr-2">
                        Become a Creator
                      </Link>
                    )}
                    <div className="h-6 w-px bg-gray-300 dark:bg-gray-700 hidden sm:block"></div>
                    <Link to="/auth/login">
                      <Button size="sm" variant="ghost">Log in</Button>
                    </Link>
                    <Link to="/auth/signup">
                      <Button size="sm" variant="primary">Sign up</Button>
                    </Link>
                  </>
                ) : (
                  <Link to="/auth/login">
                    <Button size="sm" variant="primary" className="gap-2"><LogIn className="w-4 h-4" /> Login</Button>
                  </Link>
                )}
              </div>
            )}

            {/* Only show 'Create' if creator (Mobile/Desktop overlap issues addressed via hidden md:flex) */}
            {user?.role === 'creator' && (
              <Link to="/create">
                <Button variant="accent" className="hidden md:flex shadow-none ml-4">
                  <PlusSquare className="w-5 h-5 mr-2" />
                  Create
                </Button>
              </Link>
            )}
          </div>

          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 text-gray-600 dark:text-gray-300">
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {isAppMode && <AppSidebar />}

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-16 z-[90] bg-white dark:bg-[#0B0F12] p-6 flex flex-col gap-6 md:hidden animate-in slide-in-from-top-10 overflow-y-auto">
          <Link to="/explore" className="text-xl font-bold dark:text-white border-b border-gray-100 dark:border-gray-800 pb-4">Explore</Link>

          {isAuthenticated ? (
            <>
              <Link to="/home" className="text-xl font-bold dark:text-white border-b border-gray-100 dark:border-gray-800 pb-4">Home</Link>
              {user?.role === 'creator' && (
                <>
                  <Link to="/create" className="text-xl font-bold dark:text-white border-b border-gray-100 dark:border-gray-800 pb-4">Create</Link>
                  <Link to="/creator/studio" className="text-xl font-bold dark:text-white border-b border-gray-100 dark:border-gray-800 pb-4">Creator Studio</Link>
                </>
              )}
              <Link to="/profile" className="text-xl font-bold dark:text-white border-b border-gray-100 dark:border-gray-800 pb-4">Profile</Link>
              <Link to="/settings" className="text-xl font-bold dark:text-white border-b border-gray-100 dark:border-gray-800 pb-4">Settings</Link>
              <Link to="/help" className="text-xl font-bold dark:text-white border-b border-gray-100 dark:border-gray-800 pb-4">Help</Link>
              <button onClick={handleLogout} className="text-xl font-bold text-red-500 text-left border-b border-gray-100 dark:border-gray-800 pb-4">Log Out</button>
            </>
          ) : (
            <>
              <Link to="/about" className="text-xl font-bold dark:text-white border-b border-gray-100 dark:border-gray-800 pb-4">About</Link>
              <Link to="/help" className="text-xl font-bold dark:text-white border-b border-gray-100 dark:border-gray-800 pb-4">Help</Link>
              <Link to="/become-creator" className="text-xl font-bold text-primary-yellow border-b border-gray-100 dark:border-gray-800 pb-4">Become a Creator</Link>
              <div className="mt-auto flex flex-col gap-4">
                <Link to="/auth/login" className="w-full"><Button variant="outline" className="w-full justify-center">Log In</Button></Link>
                <Link to="/auth/signup" className="w-full"><Button className="w-full justify-center">Sign Up</Button></Link>
              </div>
            </>
          )}
        </div>
      )}

      <div className="flex flex-1 relative z-0 pt-16">
        <main className={`flex-1 w-full transition-all duration-300 ${isAppMode ? 'md:pl-24 lg:pl-28' : ''} ${isFullWidthPage ? '' : 'max-w-9xl mx-auto p-4 md:p-8 pb-24 md:pb-8'}`}>
          {children}
        </main>
      </div>

      {isAppMode && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-[100] bg-white dark:bg-[#0B0F12] border-t border-gray-200 dark:border-gray-800 h-16 flex items-center justify-around px-2 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
          <Link to="/home" className={`p-2 flex flex-col items-center ${isActive('/home')}`}>
            <Home className="w-6 h-6" />
            <span className="text-[10px] mt-1 font-medium">Home</span>
          </Link>

          <Link to="/explore" className={`p-2 flex flex-col items-center ${isActive('/explore')}`}>
            <Compass className="w-6 h-6" />
            <span className="text-[10px] mt-1 font-medium">Explore</span>
          </Link>

          {user?.role === 'creator' && (
            <Link to="/create" className={`p-2 flex flex-col items-center ${isActive('/create')}`}>
              <PlusSquare className="w-6 h-6" />
              <span className="text-[10px] mt-1 font-medium">Create</span>
            </Link>
          )}

          <Link to={isAuthenticated ? "/profile" : "/auth/login"} className={`p-2 flex flex-col items-center ${isActive('/profile')}`}>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 overflow-hidden ${isActive('/profile') ? 'border-primary-yellow' : 'border-gray-300'}`}>
              {user ? (
                <div className="w-full h-full flex items-center justify-center text-white text-[9px] font-bold" style={{ backgroundColor: user.avatar_color }}>
                  {user.handle[0].toUpperCase()}
                </div>
              ) : (
                <User className="w-4 h-4 text-gray-500" />
              )}
            </div>
            <span className="text-[10px] mt-1 font-medium">Profile</span>
          </Link>
        </div>
      )}
    </div>
  );
};
