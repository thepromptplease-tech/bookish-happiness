import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, UserPlus, Heart, MessageCircle, AtSign, Settings as SettingsIcon, Copy, Bell, MessageSquare } from 'lucide-react';
import { Button } from '../shared/ui/Shared';
import { useAuth } from '../shared/services/authContext';
import { supabase } from '../shared/services/supabaseClient';

export const NotificationSettings: React.FC = () => {
    const navigate = useNavigate();
    const { user } = useAuth(); // Get user from context

    // Initialize state from User Context
    const [notifs, setNotifs] = useState(user?.settings?.notifications || {
        newFollowers: true, likes: true, copies: true,
        commentsOnMyPosts: true, repliesToComments: true, mentions: true,
        systemUpdates: true
    });

    const [isSaving, setIsSaving] = useState(false);

    // Auto-save effect
    const handleToggle = async (key: string, value: boolean) => {
        const newNotifs = { ...notifs, [key]: value };
        setNotifs(newNotifs);

        if (!user) return;

        setIsSaving(true);
        try {
            const updatedSettings = {
                ...(user.settings || {}),
                notifications: newNotifs
            };

            const { error } = await supabase
                .from('profiles')
                .update({ settings: updatedSettings })
                .eq('id', user.id);

            if (error) throw error;
            // Optimistically we're good, AuthContext won't update until refresh unless we force it, 
            // but the DB is updated.
        } catch (err) {
            console.error('Error saving settings:', err);
            // Revert state?
        } finally {
            setIsSaving(false);
        }
    };

    const Toggle = ({ checked, onChange }: any) => (
        <div
            onClick={() => onChange(!checked)}
            className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${checked ? 'bg-primary-yellow' : 'bg-gray-300 dark:bg-gray-700'}`}
        >
            <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${checked ? 'translate-x-6' : 'translate-x-0'}`} />
        </div>
    );

    const Item = ({ icon: Icon, label, settingKey, desc }: any) => (
        <div className="p-5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
            <div className="flex gap-4 items-start">
                <div className="p-2 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg shadow-sm">
                    <Icon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </div>
                <div>
                    <h3 className="font-bold text-sm dark:text-white">{label}</h3>
                    {desc && <p className="text-xs text-gray-500 mt-0.5">{desc}</p>}
                </div>
            </div>
            <Toggle
                checked={(notifs as any)[settingKey]}
                onChange={(v: boolean) => handleToggle(settingKey, v)}
            />
        </div>
    );

    return (
        <div className="max-w-3xl mx-auto py-8 px-4">
            <Button variant="ghost" onClick={() => navigate('/settings')} className="mb-6 pl-0">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Settings
            </Button>

            <h1 className="text-3xl font-bold dark:text-white mb-2">Notifications</h1>
            <p className="text-gray-500 mb-8">Choose what you want to hear about.</p>

            {/* Activity Group */}
            <div className="mb-8">
                <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 px-1">Activity</h2>
                <div className="bg-white dark:bg-neutral-surface rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
                    <Item icon={Heart} label="Likes" settingKey="likes" desc="When someone likes your post." />
                    <Item icon={Copy} label="Prompt Copies" settingKey="copies" desc="When someone copies your prompt (Cha-ching!)." />
                    <Item icon={UserPlus} label="New Followers" settingKey="newFollowers" desc="When someone starts following you." />
                </div>
            </div>

            {/* Comments Group */}
            <div className="mb-8">
                <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 px-1">Comments & Mentions</h2>
                <div className="bg-white dark:bg-neutral-surface rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
                    <Item icon={MessageSquare} label="Comments on my posts" settingKey="commentsOnMyPosts" desc="When someone comments on your creations." />
                    <Item icon={MessageCircle} label="Replies to my comments" settingKey="repliesToComments" desc="When someone replies to a comment you made." />
                    <Item icon={AtSign} label="Mentions" settingKey="mentions" desc="When someone @mentions you." />
                </div>
            </div>

            {/* System Group */}
            <div className="mb-8">
                <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 px-1">Platform</h2>
                <div className="bg-white dark:bg-neutral-surface rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
                    <Item icon={SettingsIcon} label="System Updates" settingKey="systemUpdates" desc="Important announcements and feature drops." />
                </div>
            </div>
        </div>
    );
};