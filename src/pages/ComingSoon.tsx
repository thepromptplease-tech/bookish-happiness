import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Video, PlayCircle, Layers, Check, ThumbsUp, Calendar, Users } from 'lucide-react';
import { Button } from '../shared/ui/Shared';

export const ComingSoon: React.FC = () => {
    const [votes, setVotes] = useState<Record<string, number>>({
        'in-app-gen': 124,
        'video-prompts': 89,
        'workshops': 45,
        'bundles': 210
    });

    const handleVote = (key: string) => {
        setVotes(prev => ({ ...prev, [key]: prev[key] + 1 }));
    };

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            <Link to="/" className="inline-flex items-center text-gray-500 hover:text-primary-blue mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
            </Link>

            <h1 className="text-4xl md:text-5xl font-bold dark:text-white mb-4 font-heading">Roadmap & Voting</h1>
            <p className="text-gray-500 mb-12 text-lg">Help shape the future of PromptPlease. Vote on what we should build next.</p>

            {/* Feature Voting Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-20">
                {[
                    { id: 'in-app-gen', icon: Sparkles, color: 'text-purple-600', bg: 'bg-purple-100', title: 'In-App Generation', desc: 'Generate images directly using Gemini/DALL-E APIs without leaving.' },
                    { id: 'video-prompts', icon: Video, color: 'text-red-600', bg: 'bg-red-100', title: 'Video Prompts', desc: 'Specialized support for Sora and Veo video generation prompts.' },
                    { id: 'workshops', icon: PlayCircle, color: 'text-blue-600', bg: 'bg-blue-100', title: 'Live Workshops', desc: 'Interactive sessions with top prompt engineers.' },
                    { id: 'bundles', icon: Layers, color: 'text-orange-600', bg: 'bg-orange-100', title: 'Prompt Bundles', desc: 'Marketplace for creators to sell premium prompt collections.' },
                ].map((feature) => (
                    <div key={feature.id} className="bg-white dark:bg-neutral-surface p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm flex flex-col h-full">
                        <div className="flex items-start justify-between mb-4">
                            <div className={`w-12 h-12 ${feature.bg} dark:bg-opacity-20 rounded-lg flex items-center justify-center`}>
                                <feature.icon className={`w-6 h-6 ${feature.color}`} />
                            </div>
                            <div
                                className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs font-bold text-gray-500 uppercase tracking-wide"
                            >
                                Coming Soon
                            </div>
                        </div>
                        <h3 className="text-xl font-bold mb-2 dark:text-white">{feature.title}</h3>
                        <p className="text-gray-500 text-sm mb-4 flex-1">{feature.desc}</p>
                    </div>
                ))}
            </div>

            {/* Timeline */}
            <section className="mb-20">
                <h2 className="text-2xl font-bold dark:text-white mb-8 flex items-center gap-2">
                    <Calendar className="w-6 h-6 text-primary-blue" /> Rough Timeline
                </h2>
                <div className="relative border-l-2 border-gray-200 dark:border-gray-800 ml-3 space-y-12">
                    <div className="relative pl-8">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 bg-green-500 rounded-full border-4 border-white dark:border-[#0B0F12]"></div>
                        <h3 className="font-bold text-lg dark:text-white">Phase 1: Foundation (Live 2025)</h3>
                        <p className="text-gray-500 text-sm mt-1">Basic browsing, copying, and creator profiles.</p>
                    </div>
                    <div className="relative pl-8">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 bg-blue-500 rounded-full border-4 border-white dark:border-[#0B0F12]"></div>
                        <h3 className="font-bold text-lg dark:text-white">Phase 2: Monetization (Late 2025)</h3>
                        <p className="text-gray-500 text-sm mt-1">Ad revenue sharing payouts and premium creator tools.</p>
                    </div>
                    <div className="relative pl-8 opacity-60">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 bg-gray-300 dark:bg-gray-700 rounded-full border-4 border-white dark:border-[#0B0F12]"></div>
                        <h3 className="font-bold text-lg dark:text-white">Phase 3: Generation (2026)</h3>
                        <p className="text-gray-500 text-sm mt-1">Native generation capabilities and mobile app.</p>
                    </div>
                </div>
            </section>

            {/* Referral Program */}
            <section className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 md:p-12 text-center text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-6">
                        <Users className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-white/20">
                        Coming Soon
                    </div>
                    <h2 className="text-3xl font-bold mb-4 font-heading">Get Pro for Free?</h2>
                    <p className="text-indigo-100 max-w-lg mx-auto mb-8 text-lg">
                        Refer 3 friends to PromptPlease and you'll get <strong>6 months of Pro</strong> completely free when we launch.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4 opacity-70 pointer-events-none select-none grayscale">
                        <input type="text" readOnly value="promptplease.com/ref/u/alex" className="px-6 py-3 rounded-full text-gray-800 font-mono text-sm bg-white/90 outline-none w-full max-w-xs text-center" />
                        <Button variant="accent" className="shadow-lg">Copy Link</Button>
                    </div>
                </div>
                {/* Decorative Circles */}
                <div className="absolute top-[-50%] left-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-50%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            </section>
        </div>
    );
};