import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { User, Shield, Bell, HelpCircle, LogOut, ChevronRight, Trash2, Smartphone, Laptop, Lock } from 'lucide-react';
import { useAuth } from '../shared/services/authContext';
import { Button } from '../shared/ui/Shared';

export const Settings: React.FC = () => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const isActive = (path: string) => location.pathname === path;

    // Sidebar Component
    const SidebarLink = ({ icon: Icon, label, to }: any) => (
        <Link
            to={to}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive(to) ? 'bg-blue-50 dark:bg-blue-900/20 text-primary-blue font-bold' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
        >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
        </Link>
    );

    return (
        <div className="max-w-6xl mx-auto py-8 px-4">
            <h1 className="text-3xl font-bold dark:text-white mb-8">Settings</h1>

            <div className="grid md:grid-cols-12 gap-8">

                {/* Left Sidebar (4 cols) */}
                <div className="md:col-span-4 lg:col-span-3 space-y-2">
                    <div className="p-4 bg-white dark:bg-neutral-surface rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm mb-6 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg text-white font-bold shadow-sm" style={{ backgroundColor: user?.avatar_color || '#ccc' }}>
                            {user?.handle?.[0]?.toUpperCase() || 'U'}
                        </div>
                        <div className="overflow-hidden">
                            <div className="font-bold dark:text-white truncate">@{user?.handle}</div>
                            <div className="text-xs text-gray-500 truncate">Manage account</div>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <SidebarLink icon={Shield} label="Security & Login" to="/settings" />
                        <SidebarLink icon={User} label="Edit Profile" to="/settings/profile" />
                        <SidebarLink icon={Lock} label="Privacy" to="/settings/privacy" />
                        <SidebarLink icon={Bell} label="Notifications" to="/settings/notifications" />
                        <SidebarLink icon={HelpCircle} label="Help & About" to="/about" />
                    </div>

                    <div className="pt-6 border-t border-gray-200 dark:border-gray-700 mt-6">
                        <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 w-full text-left rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">
                            <LogOut className="w-5 h-5" />
                            <span>Log Out</span>
                        </button>
                    </div>
                </div>

                {/* Right Content (8 cols) - General Security Dashboard */}
                <div className="md:col-span-8 lg:col-span-9 space-y-8">

                    {/* Active Sessions */}
                    <div className="bg-white dark:bg-neutral-surface rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800">
                            <h2 className="font-bold text-lg dark:text-white">Active Sessions</h2>
                            <p className="text-sm text-gray-500">Manage devices where you're logged in.</p>
                        </div>
                        <div className="divide-y divide-gray-100 dark:divide-gray-800">
                            <div className="p-6 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full">
                                        <Laptop className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <div className="font-bold dark:text-white flex items-center gap-2">
                                            Chrome on Windows <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full uppercase font-bold">Current</span>
                                        </div>
                                        <div className="text-sm text-gray-500">New York, USA • Active now</div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-gray-100 dark:bg-gray-800 text-gray-500 rounded-full">
                                        <Smartphone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <div className="font-bold dark:text-white">Safari on iPhone 14</div>
                                        <div className="text-sm text-gray-500">Los Angeles, USA • 2 hours ago</div>
                                    </div>
                                </div>
                                <Button variant="outline" size="sm">Log Out</Button>
                            </div>
                        </div>
                    </div>

                    {/* Danger Zone */}
                    <div className="bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-200 dark:border-red-900/30 overflow-hidden">
                        <div className="px-6 py-4 border-b border-red-100 dark:border-red-900/30">
                            <h2 className="font-bold text-lg text-red-700 dark:text-red-400">Danger Zone</h2>
                        </div>
                        <div className="p-6 flex items-center justify-between">
                            <div>
                                <div className="font-bold dark:text-white">Delete Account</div>
                                <div className="text-sm text-gray-600 dark:text-gray-400 max-w-sm">
                                    Permanently remove your account and all of your content. This action cannot be undone.
                                </div>
                            </div>
                            <Button variant="danger" className="shrink-0">
                                <Trash2 className="w-4 h-4 mr-2" /> Delete Account
                            </Button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};