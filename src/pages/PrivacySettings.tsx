
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../shared/services/supabaseClient';
import { ArrowLeft, Lock, EyeOff, Bookmark, MessageSquare } from 'lucide-react';
import { Button } from '../shared/ui/Shared';
import { useAuth } from '../shared/services/authContext';

export const PrivacySettings: React.FC = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    const [settings, setSettings] = useState(user?.settings?.privacy || {
        privateAccount: false,
        hideLikes: false,
        hideBookmarks: true,
        allowMessages: true
    });

    const handleToggle = async (key: string, value: boolean) => {
        const newSettings = { ...settings, [key]: value };
        setSettings(newSettings);

        if (!user) return;

        try {
            const updatedSettings = {
                ...(user.settings || {}),
                privacy: newSettings
            };

            const { error } = await supabase
                .from('profiles')
                .update({ settings: updatedSettings })
                .eq('id', user.id);

            if (error) console.error(error);
        } catch (err) {
            console.error(err);
        }
    };

    const Toggle = ({ checked, onChange }: any) => (
        <div
            onClick={() => onChange(!checked)}
            className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${checked ? 'bg-primary-blue' : 'bg-gray-300 dark:bg-gray-700'}`}
        >
            <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${checked ? 'translate-x-6' : 'translate-x-0'}`} />
        </div>
    );

    const handleSettingChange = (key: string, val: boolean) => {
        handleToggle(key, val);
    };

    return (
        <div className="max-w-2xl mx-auto py-8 px-4">
            <Button variant="ghost" onClick={() => navigate('/settings')} className="mb-6 pl-0">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Settings
            </Button>

            <h1 className="text-3xl font-bold dark:text-white mb-8">Privacy & Security</h1>

            <div className="bg-white dark:bg-neutral-surface rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">

                <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                    <div className="flex gap-4">
                        <Lock className="w-6 h-6 text-gray-500" />
                        <div>
                            <h3 className="font-bold dark:text-white">Private Account</h3>
                            <p className="text-sm text-gray-500">Only people you approve can see your posts.</p>
                        </div>
                    </div>
                    <Toggle checked={settings.privateAccount} onChange={(v: boolean) => handleSettingChange('privateAccount', v)} />
                </div>

                <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                    <div className="flex gap-4">
                        <EyeOff className="w-6 h-6 text-gray-500" />
                        <div>
                            <h3 className="font-bold dark:text-white">Hide Likes</h3>
                            <p className="text-sm text-gray-500">Hide like counts on your posts from others.</p>
                        </div>
                    </div>
                    <Toggle checked={settings.hideLikes} onChange={(v: boolean) => handleSettingChange('hideLikes', v)} />
                </div>

                <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                    <div className="flex gap-4">
                        <Bookmark className="w-6 h-6 text-gray-500" />
                        <div>
                            <h3 className="font-bold dark:text-white">Hide Bookmarks</h3>
                            <p className="text-sm text-gray-500">Keep your saved collection lists private.</p>
                        </div>
                    </div>
                    <Toggle checked={settings.hideBookmarks} onChange={(v: boolean) => handleSettingChange('hideBookmarks', v)} />
                </div>

                <div className="p-6 flex items-center justify-between">
                    <div className="flex gap-4">
                        <MessageSquare className="w-6 h-6 text-gray-500" />
                        <div>
                            <h3 className="font-bold dark:text-white">Allow Messages</h3>
                            <p className="text-sm text-gray-500">Allow other users to send you direct messages.</p>
                        </div>
                    </div>
                    <Toggle checked={settings.allowMessages} onChange={(v: boolean) => handleSettingChange('allowMessages', v)} />
                </div>

            </div>

            <p className="text-xs text-gray-400 mt-4 text-center">Changes are autosaved.</p>
        </div>
    );
};