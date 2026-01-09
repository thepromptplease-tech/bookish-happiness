import React from 'react';
import { ArrowLeft, Smartphone, Apple, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../shared/ui/Shared';

export const GetTheApp: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto px-6 py-12 text-center">
            <Link to="/" className="inline-flex items-center text-gray-500 hover:text-primary-blue mb-12 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
            </Link>

            <div className="relative mb-12">
                <div className="absolute inset-0 flex items-center justify-center opacity-5 dark:opacity-10 pointer-events-none">
                    <Smartphone className="w-96 h-96" />
                </div>
                <div className="relative z-10 py-12">
                    <h1 className="text-4xl md:text-6xl font-extrabold dark:text-white mb-6 font-heading">
                        Mobile App <br /><span className="text-primary-blue">Coming Soon</span>
                    </h1>
                    <p className="text-xl text-gray-500 max-w-lg mx-auto leading-relaxed mb-8">
                        Prompt on the go. We are building native experiences for iOS and Android to let you browse and create wherever inspiration strikes.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
                        <button className="flex items-center justify-center px-6 py-3 bg-black text-white rounded-xl gap-3 hover:opacity-80 transition cursor-not-allowed opacity-60">
                            <Apple className="w-6 h-6" />
                            <div className="text-left">
                                <div className="text-[10px] uppercase font-bold">Download on the</div>
                                <div className="text-sm font-bold leading-none">App Store</div>
                            </div>
                        </button>
                        <button className="flex items-center justify-center px-6 py-3 bg-gray-900 text-white rounded-xl gap-3 hover:opacity-80 transition cursor-not-allowed opacity-60">
                            <Play className="w-6 h-6 fill-current" />
                            <div className="text-left">
                                <div className="text-[10px] uppercase font-bold">Get it on</div>
                                <div className="text-sm font-bold leading-none">Google Play</div>
                            </div>
                        </button>
                    </div>

                    <div className="bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-800 p-6 rounded-2xl max-w-md mx-auto">
                        <p className="font-bold text-orange-800 dark:text-orange-200 mb-2">Want to speed this up?</p>
                        <p className="text-sm text-orange-700 dark:text-orange-300 mb-4">
                            We are looking for mobile developers (React Native / Swift / Kotlin) to join our founding team.
                        </p>
                        <Link to="/careers">
                            <Button variant="accent" size="sm">View Openings</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};