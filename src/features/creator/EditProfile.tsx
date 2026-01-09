import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, Save, AlertCircle, Globe, Link as LinkIcon, AtSign, CheckCircle } from 'lucide-react';
import { Button, Toast } from '../../shared/ui/Shared';
import { useAuth } from '../../shared/services/authContext';
import { supabase } from '../../shared/services/supabaseClient';

export const EditProfile: React.FC = () => {
    const { user, refreshProfile } = useAuth() as any; // Cast for refreshProfile
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [showToast, setShowToast] = useState(false);

    const [formData, setFormData] = useState({
        handle: user?.handle || '',
        custom_url: user?.handle || '',
        bio: user?.bio || '',
        website: user?.website || '',
        location: user?.location || '',
        artstation: '',
        deviantart: '',
        role: user?.role || 'user'
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const updates = {
                handle: formData.handle,
                bio: formData.bio,
                website: formData.website,
                location: formData.location,
                // ig_link: '...', // We should add social links handling if schema supports it, for now we map what we have
                updated_at: new Date().toISOString(),
                // User can toggle role if they want to switch mode
                role: formData.role,
            };

            const { error } = await supabase
                .from('profiles')
                .update(updates)
                .eq('id', user?.id)
                .select();

            if (error) throw error;

            await refreshProfile(); // Force reload context
            setShowToast(true);
        } catch (err) {
            console.error(err);
            // Optionally show error toast
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto py-8 px-4">
            <Button variant="ghost" onClick={() => navigate('/settings')} className="mb-6 pl-0">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Settings
            </Button>

            <h1 className="text-3xl font-bold dark:text-white mb-8">Edit Profile</h1>

            <div className="bg-white dark:bg-neutral-surface rounded-xl border border-gray-200 dark:border-gray-700 p-8 shadow-sm">

                {/* Avatar */}
                <div className="flex items-center gap-6 mb-8">
                    <div className="relative group cursor-pointer">
                        <div className="w-24 h-24 rounded-full flex items-center justify-center text-3xl text-white font-bold shadow-md" style={{ backgroundColor: user?.avatar_color || '#ccc' }}>
                            {formData.handle?.[0]?.toUpperCase() || 'U'}
                        </div>
                        <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Camera className="w-8 h-8 text-white" />
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold dark:text-white">Profile Photo</h3>
                        <p className="text-sm text-gray-500 mb-2">Recommended: 400x400px</p>
                        <Button variant="outline" size="sm">Change</Button>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold dark:text-gray-300 mb-2">Display Name</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">@</span>
                                <input
                                    type="text"
                                    value={formData.handle}
                                    onChange={e => setFormData({ ...formData, handle: e.target.value })}
                                    className="w-full pl-8 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 outline-none focus:ring-2 focus:ring-primary-blue dark:text-white"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold dark:text-gray-300 mb-2">Profile URL</label>
                            <div className="relative flex items-center">
                                <span className="absolute left-3 text-gray-400 text-xs">promptplease.com/p/</span>
                                <input
                                    type="text"
                                    value={formData.custom_url}
                                    onChange={e => setFormData({ ...formData, custom_url: e.target.value })}
                                    className="w-full pl-36 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 outline-none focus:ring-2 focus:ring-primary-blue dark:text-white"
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold dark:text-gray-300 mb-2">Bio</label>
                        <textarea
                            rows={4}
                            value={formData.bio}
                            onChange={e => setFormData({ ...formData, bio: e.target.value })}
                            className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 outline-none focus:ring-2 focus:ring-primary-blue dark:text-white text-sm"
                            placeholder="Tell us about yourself..."
                        />
                        <div className="text-right text-xs text-gray-400 mt-1">{formData.bio.length}/160</div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 border-b border-gray-100 dark:border-gray-800 pb-2">Social Links</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-bold dark:text-gray-400 mb-1">Website / Portfolio</label>
                                <div className="relative">
                                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="url"
                                        value={formData.website}
                                        onChange={e => setFormData({ ...formData, website: e.target.value })}
                                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 outline-none focus:ring-2 focus:ring-primary-blue dark:text-white text-sm"
                                        placeholder="https://your-portfolio.com"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold dark:text-gray-400 mb-1">Location</label>
                                <input
                                    type="text"
                                    value={formData.location}
                                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 outline-none focus:ring-2 focus:ring-primary-blue dark:text-white text-sm"
                                    placeholder="City, Country"
                                />
                            </div>

                            {/* Role Toggle */}

                            {/* Role Toggle - Highlighted */}
                            <div className="col-span-1 md:col-span-2 bg-gray-50 dark:bg-gray-800/50 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 mt-4">
                                <label className="block text-lg font-bold dark:text-gray-200 mb-4 flex items-center gap-2">
                                    <span className="bg-primary-yellow text-black text-xs px-2 py-1 rounded inline-block uppercase tracking-wider font-extrabold">Account Mode</span>
                                    Choose your experience
                                </label>
                                <div className="grid grid-cols-2 gap-4">
                                    <div
                                        onClick={() => setFormData({ ...formData, role: 'user' })}
                                        className={`relative p-6 rounded-xl border-4 cursor-pointer transition-all duration-200 ${formData.role === 'user' ? 'border-primary-blue bg-blue-50/50 dark:bg-blue-900/10 shadow-lg scale-[1.02]' : 'border-gray-200 dark:border-gray-700 hover:border-blue-200 opacity-60 hover:opacity-100'}`}
                                    >
                                        {formData.role === 'user' && <div className="absolute top-3 right-3 text-primary-blue"><CheckCircle className="w-6 h-6 fill-blue-100" /></div>}
                                        <div className="font-bold text-lg dark:text-white mb-1">User</div>
                                        <div className="text-sm text-gray-500">I browse and copy prompts</div>
                                    </div>
                                    <div
                                        onClick={() => setFormData({ ...formData, role: 'creator' })}
                                        className={`relative p-6 rounded-xl border-4 cursor-pointer transition-all duration-200 ${formData.role === 'creator' ? 'border-primary-yellow bg-orange-50/50 dark:bg-orange-900/10 shadow-lg scale-[1.02]' : 'border-gray-200 dark:border-gray-700 hover:border-orange-200 opacity-60 hover:opacity-100'}`}
                                    >
                                        {formData.role === 'creator' && <div className="absolute top-3 right-3 text-primary-yellow"><CheckCircle className="w-6 h-6 fill-orange-100" /></div>}
                                        <div className="font-bold text-lg dark:text-white mb-1">Creator</div>
                                        <div className="text-sm text-gray-500">I create and earn money</div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold dark:text-gray-400 mb-1">ArtStation</label>
                                <div className="relative">
                                    <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        value={formData.artstation}
                                        onChange={e => setFormData({ ...formData, artstation: e.target.value })}
                                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 outline-none focus:ring-2 focus:ring-primary-blue dark:text-white text-sm"
                                        placeholder="Username"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold dark:text-gray-400 mb-1">DeviantArt</label>
                                <div className="relative">
                                    <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        value={formData.deviantart}
                                        onChange={e => setFormData({ ...formData, deviantart: e.target.value })}
                                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 outline-none focus:ring-2 focus:ring-primary-blue dark:text-white text-sm"
                                        placeholder="Username"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-6 border-t border-gray-100 dark:border-gray-800 flex justify-end">
                        <Button type="submit" isLoading={loading} size="lg">
                            <Save className="w-4 h-4 mr-2" /> Save Changes
                        </Button>
                    </div>
                </form>
            </div >

            <Toast message="Profile updated successfully!" isVisible={showToast} onClose={() => setShowToast(false)} />
        </div >
    );
};