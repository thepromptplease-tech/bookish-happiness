
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Zap, ArrowRight, Search, Copy, Layers, Star, ChevronDown, Instagram, Palette, TrendingUp } from 'lucide-react';
import { Button } from '../shared/ui/Shared';
import { ShuffleGrid } from '../shared/ui/ShuffleGrid';
import { mockApi } from '../shared/services/mockDb';
import { Post } from '../shared/types';
import { Footer } from '../shared/ui/Footer';
import { SEO } from '../shared/ui/SEO';

const HorizonDivider = () => (
    <div className="horizon-divider">
        <div className="horizon-divider-line"></div>
    </div>
);

const SectionGlow = ({ position = "bottom", color = "rgba(4, 116, 186, 0.15)" }) => (
    <div
        className={`absolute pointer-events-none w-full h-[600px] blur-[120px] rounded-full opacity-60 z-0 left-1/2 -translate-x-1/2 ${position === 'top' ? '-top-[300px]' : '-bottom-[300px]'}`}
        style={{ background: color }}
    />
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="bg-gray-50 dark:bg-[#1F2937]/50 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden transition-all duration-300">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-colors"
            >
                <span className="text-lg font-bold text-gray-900 dark:text-white">{question}</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 dark:text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <div className={`px-6 transition-all duration-300 ease-in-out ${isOpen ? 'pb-6 max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium">{answer}</p>
            </div>
        </div>
    );
};

import { supabase } from '../shared/services/supabaseClient';

export const Landing: React.FC = () => {
    const navigate = useNavigate();
    const [trending, setTrending] = useState<Post[]>([]);
    const [calculatorCopies, setCalculatorCopies] = useState(500);

    useEffect(() => {
        const fetchTrending = async () => {
            const { data, error } = await supabase
                .from('posts')
                .select('*')
                .order('copies', { ascending: false })
                .limit(4);

            if (error) {
                console.error('Error fetching trending posts:', error);
            } else if (data) {
                // Map Supabase response to match UI types if necessary (e.g. date strings to numbers)
                // For Landing Page, we strictly need id, title, image_url.
                const mappedPosts = data.map(post => ({
                    ...post,
                    created_at: new Date(post.created_at).getTime(), // Ensure compatible type
                })) as unknown as Post[];

                setTrending(mappedPosts);
            }
        };

        fetchTrending();
    }, []);

    return (
        <div className="flex flex-col min-h-screen bg-white dark:bg-[#0B0F12]">
            <SEO
                title="PromptPlease | The Best AI Prompts for Gemini & ChatGPT"
                description="Discover and copy the best AI prompts for Gemini, ChatGPT, and Midjourney. Join thousands of creators and find verified prompts instantly."
            />

            {/* 1. HERO SECTION */}
            <section className="relative pt-16 pb-24 px-6 lg:pt-32 lg:pb-40 overflow-hidden dark:bg-[#0B0F12]">
                {/* Subtle orange glow positioned further away/off-screen */}
                <div className="absolute -bottom-[500px] -left-[500px] w-[750px] h-[750px] bg-primary-yellow/15 rounded-full blur-[160px] pointer-events-none opacity-30 z-0" />

                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
                    <div className="space-y-8">
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-neutral-dark dark:text-white leading-[1.1] font-heading">
                            Discover AI <br /> Prompts. <br />
                            <span className="text-primary-blue">Copy in One Tap.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 max-w-lg leading-relaxed font-medium">
                            No DMs. No delays. Just instant prompts from top creators.
                            Browse thousands of styles for Gemini, ChatGPT, and more.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" variant="accent" onClick={() => navigate('/explore')} className="h-14 px-8 text-lg font-bold rounded-full">
                                <Search className="w-5 h-5 mr-2" /> Explore Prompts
                            </Button>
                            <Button size="lg" variant="outline" onClick={() => navigate('/become-creator')} className="h-14 px-8 text-lg font-bold rounded-full dark:border-gray-700 dark:bg-white/5 backdrop-blur-sm">
                                Become a Creator
                            </Button>
                        </div>
                    </div>
                    <div className="relative">
                        <ShuffleGrid />
                    </div>
                </div>
            </section>

            <HorizonDivider />

            {/* 2. FOR EVERYONE */}
            <section className="py-24 bg-gray-50 dark:bg-[#0F1216] relative overflow-hidden">
                {/* Blue top glow - larger and more visible */}
                <SectionGlow position="top" color="rgba(4, 116, 186, 0.18)" />

                <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 font-heading">For Everyone</h2>
                    <p className="text-gray-500 dark:text-gray-400 mb-16 text-lg font-medium">Whether you build or browse, we have you covered.</p>

                    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                        <div className="bg-white dark:bg-[#1F2937]/30 p-10 rounded-[2.5rem] border border-gray-200 dark:border-gray-800 text-left space-y-6 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-14 h-14 bg-blue-500/10 text-primary-blue rounded-2xl flex items-center justify-center">
                                <Palette className="w-8 h-8" />
                            </div>
                            <h3 className="text-3xl font-bold text-gray-900 dark:text-white font-heading">For Collectors</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                                Find endless inspiration. Access the world's best AI prompts for Gemini, Midjourney, and more. No more guessing games.
                            </p>
                            <Button onClick={() => navigate('/explore')} className="h-12 px-8 font-bold">Start Collecting</Button>
                        </div>

                        <div className="bg-white dark:bg-[#1F2937]/30 p-10 rounded-[2.5rem] border border-gray-200 dark:border-gray-800 text-left space-y-6 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-14 h-14 bg-orange-500/10 text-primary-yellow rounded-2xl flex items-center justify-center">
                                <TrendingUp className="w-8 h-8" />
                            </div>
                            <h3 className="text-3xl font-bold text-gray-900 dark:text-white font-heading">For Creators</h3>
                            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                                Monetize your creativity. Build an audience and earn revenue every time someone copies your prompt.
                            </p>
                            <Button variant="accent" onClick={() => navigate('/become-creator')} className="h-12 px-8 font-bold">Start Earning</Button>
                        </div>
                    </div>
                </div>
            </section>

            <HorizonDivider />

            {/* NEW: Earnings Teaser for Landing Page */}
            <section className="py-24 bg-black relative overflow-hidden text-white">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black z-0"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-4xl font-bold font-heading mb-6">Earn from your Prompts</h2>
                        <p className="text-gray-400 text-lg leading-relaxed mb-8">
                            Join thousands of creators who are monetizing their prompt engineering skills. It's simple: Post Prompts → Get Copied → Get Paid.
                        </p>
                        <Button variant="accent" onClick={() => navigate('/become-creator')} className="h-12 px-8 font-bold">
                            Calculate Your Potential
                        </Button>
                    </div>

                    {/* Mini Calculator Preview */}
                    <div className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold uppercase tracking-wider text-orange-400 text-sm">Potential Income</h3>
                            <div className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-bold">Live Estimate</div>
                        </div>
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-sm text-gray-400 mb-2">
                                    <span>If you get</span>
                                    <span className="text-white font-bold">{calculatorCopies.toLocaleString()} copies/day</span>
                                </div>
                                <input
                                    type="range"
                                    min="100"
                                    max="10000"
                                    step="100"
                                    value={calculatorCopies}
                                    onChange={(e) => setCalculatorCopies(parseInt(e.target.value))}
                                    className="w-full h-2 bg-gray-700 rounded-full appearance-none cursor-pointer accent-orange-500 mb-4"
                                />
                            </div>
                            <div className="text-center py-4 border-t border-white/10 border-b">
                                <span className="block text-sm text-gray-500 mb-1">You could earn approx.</span>
                                <span className="text-5xl font-bold text-white font-heading">₹{Math.round(calculatorCopies * 2.55).toLocaleString()}<span className="text-lg text-gray-500">/mo</span></span>
                            </div>
                            <p className="text-xs text-center text-gray-500 italic">* This is avg this could vary subtley to drastically</p>
                        </div>
                    </div>
                </div>
            </section>

            <HorizonDivider />

            {/* 3. TRENDING NOW */}
            <section className="py-24 px-6 bg-white dark:bg-[#0B0F12] relative overflow-hidden">
                {/* Red bottom glow - Updated to red */}
                <SectionGlow position="bottom" color="rgba(239, 68, 68, 0.15)" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex justify-between items-end mb-10">
                        <div>
                            <h2 className="text-4xl font-bold text-gray-900 dark:text-white font-heading">Trending Now</h2>
                            <p className="text-gray-500 dark:text-gray-400 font-medium mt-2">The most copied prompts today.</p>
                        </div>
                        <Link to="/explore" className="text-primary-blue font-bold flex items-center gap-2 hover:underline">
                            View All <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {trending.map(p => (
                            <Link to={`/post/${p.id}`} key={p.id} className="aspect-[4/5] rounded-3xl overflow-hidden bg-gray-100 dark:bg-gray-800 group relative shadow-md">
                                <img src={p.image_url} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={p.title} />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                                    <span className="text-white font-bold text-sm truncate">{p.title}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <HorizonDivider />

            {/* 4. THE JOURNEY */}
            <section className="py-24 bg-gray-50 dark:bg-[#0F1216] relative overflow-hidden">
                {/* Blue top glow - larger and more visible */}
                <SectionGlow position="top" color="rgba(4, 116, 186, 0.18)" />

                <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-20 font-heading">The Journey</h2>
                    <div className="relative">
                        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-orange-500/30 -translate-y-1/2 hidden md:block"></div>

                        <div className="grid md:grid-cols-3 gap-12 relative z-10">
                            {[
                                { step: 1, title: 'Discover', desc: 'Browse thousands of verified prompts.', icon: Search },
                                { step: 2, title: 'Copy & Use', desc: 'One click to get the exact recipe.', icon: Copy },
                                { step: 3, title: 'Create Art', desc: 'Paste into AI and generate magic.', icon: Sparkles },
                            ].map((item) => (
                                <div key={item.step} className="flex flex-col items-center">
                                    <div className="w-20 h-20 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-full flex items-center justify-center mb-6 shadow-sm relative">
                                        <item.icon className="w-8 h-8 text-primary-blue" />
                                    </div>
                                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2 font-heading">{item.step}. {item.title}</h4>
                                    <p className="text-gray-500 dark:text-gray-400 max-w-[200px] font-medium">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <HorizonDivider />

            {/* 5. WHY USE */}
            <section className="py-24 px-6 bg-white dark:bg-[#0B0F12] relative">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-[#0474BA] rounded-[2.5rem] p-8 md:p-16 relative overflow-hidden grid-pattern shadow-xl">
                        <div className="relative z-10 text-center space-y-12">
                            <h2 className="text-4xl md:text-5xl font-bold text-white font-heading">Why Use PromptPlease?</h2>
                            <div className="grid md:grid-cols-3 gap-8">
                                <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10 text-left space-y-4 hover:bg-white/15 transition-colors group">
                                    <div className="w-12 h-12 bg-primary-yellow rounded-xl flex items-center justify-center text-white shadow-lg">
                                        <Zap className="w-6 h-6 fill-current" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white font-heading">Instant Access</h3>
                                    <p className="text-blue-100/80 leading-relaxed font-medium">Skip the "DM for prompt" games. Get exactly what you need immediately.</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10 text-left space-y-4 hover:bg-white/15 transition-colors group">
                                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-white border border-white/30">
                                        <Layers className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white font-heading">Curated Quality</h3>
                                    <p className="text-blue-100/80 leading-relaxed font-medium">Only high-quality generations from verified creators make it to the top.</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10 text-left space-y-4 hover:bg-white/15 transition-colors group">
                                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-white border border-white/30">
                                        <Star className="w-6 h-6 fill-current" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white font-heading">Save Favorites</h3>
                                    <p className="text-blue-100/80 leading-relaxed font-medium">Build your personal library of inspiration for future projects.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <HorizonDivider />

            {/* 6. FAQ SECTION */}
            <section className="py-24 bg-white dark:bg-[#0B0F12] relative overflow-hidden">
                {/* Blue bottom glow - larger and more visible */}
                <SectionGlow position="bottom" color="rgba(4, 116, 186, 0.15)" />

                <div className="max-w-3xl mx-auto px-4 relative z-10">
                    <h2 className="text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white font-heading">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        <FAQItem question="Is PromptPlease free?" answer="Yes! Browsing and copying prompts is 100% free for users. We believe inspiration should be accessible." />
                        <FAQItem question="How do creators earn?" answer="Creators earn a share of ad revenue generated when users copy their prompts. Every copy triggers a reward flow for the original engineer." />
                        <FAQItem question="Do I own my prompts?" answer="Yes, you retain ownership. You grant us a license to display and distribute them on the marketplace for others to find and enjoy." />
                        <FAQItem question="Can I use these prompts commercially?" answer="Generally yes, but check the specific rights granted by the AI model you use. PromptPlease provides the recipe, the output belongs to the chef." />
                    </div>
                </div>
            </section>

            {/* 7. FOOTER */}
            <Footer />
        </div>
    );
};
