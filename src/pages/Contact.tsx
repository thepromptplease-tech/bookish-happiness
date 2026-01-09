import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, MapPin, Send } from 'lucide-react';
import { Button } from '../shared/ui/Shared';

export const Contact: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            <Link to="/" className="inline-flex items-center text-gray-500 hover:text-primary-blue mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
            </Link>

            <div className="grid md:grid-cols-2 gap-12">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold dark:text-white mb-4 font-heading">Slide into our DMs 😉</h1>
                    <p className="text-gray-500 mb-8 leading-relaxed">
                        Got a burning question? A wild idea? Or just want to tell us we're pretty? We're all ears. We promise we don't ghost (unless you're a bot).
                    </p>

                    <div className="space-y-6">
                        {/* Email - Clickable */}
                        <a href="mailto:thepromptplease@gmail.com" className="flex items-center gap-4 group cursor-pointer">
                            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 text-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Mail className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-bold dark:text-white group-hover:text-primary-blue transition-colors">Shoot your shot (via Email)</h3>
                                <p className="text-sm text-gray-500 selection:bg-blue-100 dark:selection:bg-blue-900">thepromptplease@gmail.com</p>
                            </div>
                        </a>

                        {/* Office - Coming Soon */}
                        <div className="flex items-center gap-4 opacity-60">
                            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/20 text-orange-600 rounded-full flex items-center justify-center">
                                <MapPin className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <h3 className="font-bold dark:text-white">Our Crib</h3>
                                    <span className="bg-gray-100 dark:bg-gray-800 text-[10px] uppercase font-bold px-2 py-0.5 rounded text-gray-500">Playing Hard to Get</span>
                                </div>
                                <p className="text-sm text-gray-500">Somewhere cool in SF (Good luck finding us)</p>
                            </div>
                        </div>

                        {/* Social Media Links */}
                        <div className="pt-6 border-t border-gray-100 dark:border-gray-800">
                            <h3 className="font-bold dark:text-white mb-4">Stalk us (respectfully)</h3>
                            <div className="flex gap-4">
                                <a href="https://twitter.com/promptplease" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
                                </a>
                                <a href="https://instagram.com/promptplease" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-pink-600 hover:text-white transition-all">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.047-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.067-.06-1.407-.06-4.123v-.08c0-2.643.012-2.987.06-4.043.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465 1.067-.047 1.407-.06 4.123-.06h.08zm1.619 5.838a-3.113 3.818 0 01-7.868 0 3.113 3.818 0 017.868 0z" clipRule="evenodd"></path></svg>
                                </a>
                                <a href="https://linkedin.com/company/promptplease" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-blue-600 hover:text-white transition-all">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd"></path></svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative bg-white dark:bg-neutral-surface p-8 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
                    {/* Coming Soon Overlay */}
                    <div className="absolute inset-0 z-10 bg-white/60 dark:bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center text-center p-6">
                        <div className="bg-black dark:bg-white text-white dark:text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
                            She's Dramatic
                        </div>
                        <p className="font-bold text-gray-900 dark:text-white">This Form is on a Mental Health Break</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Don't be shy, just email us directly.</p>
                    </div>

                    <form className="space-y-6 opacity-40 pointer-events-none select-none grayscale">
                        <div>
                            <label className="block text-sm font-bold dark:text-gray-300 mb-2">Your Name</label>
                            <input disabled type="text" className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 outline-none" placeholder="Definitely not a robot" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold dark:text-gray-300 mb-2">Your Email</label>
                            <input disabled type="email" className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 outline-none" placeholder="u_up?@example.com" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold dark:text-gray-300 mb-2">The Tea (Message)</label>
                            <textarea disabled rows={4} className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 outline-none resize-none" placeholder="Tell us everything..." />
                        </div>
                        <Button disabled type="submit" className="w-full">
                            <Send className="w-4 h-4 mr-2" /> Send (If you could)
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
};