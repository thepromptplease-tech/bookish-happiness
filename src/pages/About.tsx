import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Zap, Search, Copy, Layers, X, Loader2, Play, Sparkles, User, Github, Linkedin } from 'lucide-react';
import { Button } from '../shared/ui/Shared';
import { motion, AnimatePresence } from 'framer-motion';

// --- MOCK DATA ---
const TEAM = [
    { name: "Sarah Chen", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80", bio: "Ex-Google AI researcher passionate about democratizing creativity." },
    { name: "Marcus Rodriguez", role: "Head of Engineering", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80", bio: "Full-stack wizard who loves clean code and coffee." },
    { name: "Elena Volkov", role: "Lead Designer", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80", bio: "Believes in UI that feels like magic. Prompt artist." },
    { name: "David Kim", role: "Community Lead", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80", bio: "Building bridges between humans and machines." }
];

const DynamicHeroCarousel = () => {
    const images = [
        "https://picsum.photos/seed/tech/800/600",
        "https://picsum.photos/seed/abstract/800/600",
        "https://picsum.photos/seed/cyber/800/600",
        "https://picsum.photos/seed/art/800/600"
    ];
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % images.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full h-full overflow-hidden rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 group bg-gray-900">
            {images.map((src, i) => (
                <img
                    key={i}
                    src={src}
                    alt="Carousel"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === index ? 'opacity-100' : 'opacity-0'}`}
                />
            ))}
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90 flex items-end p-8">
                <div className="text-white">
                    <div className="flex items-center gap-2 text-sm font-bold text-primary-yellow mb-1 uppercase tracking-wider">
                        <Play className="w-3 h-3 fill-current" /> Live Feed
                    </div>
                    <p className="font-bold text-xl">Featured Community Generations</p>
                </div>
            </div>
        </div>
    );
};

export const About: React.FC = () => {
    const [demoState, setDemoState] = useState<'search' | 'copy' | 'generate' | null>(null);

    return (
        <div className="min-h-screen pb-20">

            {/* User Focused Hero */}
            <div className="bg-white dark:bg-[#0B0F12] pt-20 pb-16 px-4 text-center">
                <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 text-primary-blue px-4 py-1.5 rounded-full text-sm font-bold mb-6 animate-fade-up">
                    <Zap className="w-4 h-4" /> The future of prompting
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-neutral-dark dark:text-white mb-6 font-heading tracking-tight animate-fade-up delay-100">
                    Prompting Made <span className="text-primary-blue">Simple.</span>
                </h1>
                <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed mb-8 animate-fade-up delay-200">
                    Stop struggling to find the right words. Stop waiting for DMs.
                    PromptPlease is the open library for high-quality AI prompts.
                </p>
                <Link to="/explore">
                    <Button size="lg" className="h-14 px-8 text-lg rounded-full animate-fade-up delay-300">
                        <Search className="w-5 h-5 mr-2" /> Find a Prompt
                    </Button>
                </Link>
            </div>

            <div className="max-w-5xl mx-auto px-6 space-y-24">

                {/* Interactive Value Props */}
                <section className="grid md:grid-cols-3 gap-8">
                    {/* 1. Search */}
                    <div
                        onClick={() => setDemoState('search')}
                        className="bg-gray-50 dark:bg-neutral-surface p-8 rounded-3xl border border-gray-100 dark:border-gray-800 cursor-pointer hover:border-blue-500/50 hover:shadow-lg hover:-translate-y-1 transition-all group"
                    >
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-primary-blue rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <Search className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold dark:text-white mb-3 flex items-center gap-2">
                            1. Search <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">Try it</span>
                        </h3>
                        <p className="text-gray-500 leading-relaxed">
                            Filter by category (Anime, Realistic, Logo), AI model (Gemini, ChatGPT), or keywords.
                        </p>
                    </div>

                    {/* 2. Copy */}
                    <div
                        onClick={() => setDemoState('copy')}
                        className="bg-gray-50 dark:bg-neutral-surface p-8 rounded-3xl border border-gray-100 dark:border-gray-800 cursor-pointer hover:border-orange-500/50 hover:shadow-lg hover:-translate-y-1 transition-all group"
                    >
                        <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 text-primary-yellow rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <Copy className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold dark:text-white mb-3 flex items-center gap-2">
                            2. Copy <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full">Try it</span>
                        </h3>
                        <p className="text-gray-500 leading-relaxed">
                            View the exact prompt used to generate the image. Click copy. No paywalls, no hidden text.
                        </p>
                    </div>

                    {/* 3. Generate */}
                    <div
                        onClick={() => setDemoState('generate')}
                        className="bg-gray-50 dark:bg-neutral-surface p-8 rounded-3xl border border-gray-100 dark:border-gray-800 cursor-pointer hover:border-purple-500/50 hover:shadow-lg hover:-translate-y-1 transition-all group"
                    >
                        <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <Layers className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold dark:text-white mb-3 flex items-center gap-2">
                            3. Generate <span className="text-xs bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full">Try it</span>
                        </h3>
                        <p className="text-gray-500 leading-relaxed">
                            Paste the prompt into your favorite AI tool and create stunning visuals in seconds.
                        </p>
                    </div>
                </section>

                {/* Frictionless Section (Dynamic Hero) */}
                <section className="bg-white dark:bg-neutral-surface p-10 md:p-16 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-xl flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1 space-y-6">
                        <h2 className="text-3xl font-bold dark:text-white font-heading">Why we built this</h2>
                        <p className="text-gray-500 text-lg leading-relaxed">
                            We were tired of seeing amazing AI art on social media followed by comments begging for "prompt please?"
                        </p>
                        <p className="text-gray-500 text-lg leading-relaxed">
                            We believe inspiration should be free and accessible. By centralizing prompts, we help everyone learn how to talk to AI better and faster.
                        </p>
                        <ul className="space-y-3 pt-4">
                            <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-medium"><CheckCircle className="w-5 h-5 text-green-500" /> No Gatekeeping</li>
                            <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-medium"><CheckCircle className="w-5 h-5 text-green-500" /> Verified Quality</li>
                            <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-medium"><CheckCircle className="w-5 h-5 text-green-500" /> Constantly Updated</li>
                        </ul>
                    </div>
                    <div className="flex-1 w-full h-[400px]">
                        <DynamicHeroCarousel />
                    </div>
                </section>

                {/* Team Section */}
                <section className="py-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold dark:text-white mb-4 font-heading">Meet the Team</h2>
                        <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                            The humans behind the machines. We are a diverse team of researchers, designers, and engineers.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {TEAM.map((member, i) => (
                            <div key={i} className="group text-center">
                                <div className="relative w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-gray-100 dark:border-gray-800 group-hover:border-primary-blue transition-colors shadow-lg">
                                    <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <h3 className="text-xl font-bold dark:text-white mb-1">{member.name}</h3>
                                <p className="text-primary-blue font-medium text-sm mb-3 uppercase tracking-wide">{member.role}</p>
                                <p className="text-gray-500 text-sm leading-relaxed px-2">{member.bio}</p>
                                <div className="flex justify-center gap-3 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Github className="w-4 h-4 text-gray-400 hover:text-black dark:hover:text-white cursor-pointer" />
                                    <Linkedin className="w-4 h-4 text-gray-400 hover:text-blue-700 cursor-pointer" />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Creator CTA */}
                <section className="bg-gradient-to-r from-gray-900 to-black rounded-3xl p-12 text-center text-white relative overflow-hidden shadow-2xl">
                    <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                        <h2 className="text-3xl font-bold font-heading">Are you a Prompt Engineer?</h2>
                        <p className="text-gray-400 text-lg">
                            Join our creator program to earn money every time someone copies your prompt. Turn your skills into passive income.
                        </p>
                        <Link to="/become-creator">
                            <Button variant="accent" size="lg" className="mt-4">
                                Learn About Monetization
                            </Button>
                        </Link>
                    </div>
                    {/* Abstract BG Pattern */}
                    <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                </section>

            </div>

            {/* Demo Interaction Modal */}
            <AnimatePresence>
                {demoState && (
                    <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setDemoState(null)}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md w-full shadow-2xl overflow-hidden relative"
                            onClick={e => e.stopPropagation()}
                        >
                            <button onClick={() => setDemoState(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"><X className="w-5 h-5" /></button>

                            {demoState === 'search' && (
                                <div className="space-y-6">
                                    <h3 className="text-2xl font-bold dark:text-white text-center">Live Search Demo</h3>
                                    <div className="relative">
                                        <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                                        <input
                                            type="text"
                                            autoFocus
                                            defaultValue="Cyberpunk"
                                            className="w-full pl-12 p-3 rounded-xl border border-gray-200 dark:bg-gray-900 dark:border-gray-700 dark:text-white shadow-inner"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Results</div>
                                        <div className="flex gap-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors border border-transparent hover:border-blue-200">
                                            <div className="w-12 h-12 bg-blue-100 rounded-lg shrink-0"></div>
                                            <div>
                                                <div className="font-bold text-sm dark:text-white">Cyberpunk City 2077</div>
                                                <div className="text-xs text-gray-500 mt-1">Realistic • 8k • Neon</div>
                                            </div>
                                        </div>
                                        <div className="flex gap-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors border border-transparent hover:border-blue-200">
                                            <div className="w-12 h-12 bg-purple-100 rounded-lg shrink-0"></div>
                                            <div>
                                                <div className="font-bold text-sm dark:text-white">Neon Samurai Portrait</div>
                                                <div className="text-xs text-gray-500 mt-1">Anime • Character • Glow</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {demoState === 'copy' && (
                                <div className="text-center space-y-6 py-4">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="bg-green-100 dark:bg-green-900/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto"
                                    >
                                        <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
                                    </motion.div>
                                    <div>
                                        <h3 className="text-2xl font-bold dark:text-white mb-2">Copied to Clipboard!</h3>
                                        <p className="text-gray-500">Ready to paste into Gemini or ChatGPT.</p>
                                    </div>
                                    <div className="p-4 bg-gray-100 dark:bg-black/30 rounded-xl text-sm font-mono text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 text-left relative">
                                        "A futuristic city with neon lights reflecting on wet pavement..."
                                        <div className="absolute top-2 right-2 text-[10px] bg-gray-200 dark:bg-gray-700 px-1.5 rounded text-gray-500">PROMPT</div>
                                    </div>
                                </div>
                            )}

                            {demoState === 'generate' && (
                                <div className="text-center space-y-6 py-4">
                                    <div className="relative w-full aspect-square bg-gray-100 dark:bg-gray-900 rounded-2xl overflow-hidden flex items-center justify-center border border-gray-200 dark:border-gray-700">
                                        <img
                                            src="https://picsum.photos/seed/magic/600/600"
                                            className="absolute inset-0 w-full h-full object-cover animate-in fade-in duration-[2000ms]"
                                        />
                                        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center backdrop-blur-md animate-out fade-out duration-[2000ms] fill-mode-forwards pointer-events-none">
                                            <Loader2 className="w-10 h-10 text-primary-yellow animate-spin mb-4" />
                                            <span className="text-white font-bold tracking-widest text-sm">GENERATING...</span>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold dark:text-white">Magic in Seconds</h3>
                                        <p className="text-sm text-gray-500 mt-2">Paste the prompt and watch the AI work.</p>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};