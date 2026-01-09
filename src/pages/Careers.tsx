
import React from 'react';
import { Link } from 'react-router-dom';
import { Building, Users, Heart, Zap, ArrowRight } from 'lucide-react';

export const Careers: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold dark:text-white mb-6 font-heading">Join Our Mission</h1>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
                We're a passionate team building the future of AI-driven creativity. Find the right way for you to contribute.
            </p>
        </div>

        <div className="space-y-12">
            <div>
                <h2 className="text-2xl font-bold dark:text-white mb-2 font-heading border-b pb-3">Full-Time / Contractual</h2>
                <p className="text-gray-500 mb-6">Ready to go all in? Become a core part of our team and build with us every day.</p>
                <Link to="/careers/roles" className="block p-8 rounded-2xl bg-white dark:bg-neutral-surface border border-gray-200 dark:border-gray-800 hover:border-primary-blue transition-all group shadow-sm hover:shadow-xl">
                    <div className="flex flex-col md:flex-row items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold dark:text-white mb-2 flex items-center gap-3 group-hover:text-primary-blue"><Building /> Full-Time Roles</h2>
                            <p className="text-gray-500 max-w-lg">Become a core part of our team and build with us every day. We're looking for passionate people to join us for the long haul.</p>
                        </div>
                        <ArrowRight className="w-8 h-8 text-gray-400 mt-4 md:mt-0 group-hover:text-primary-blue group-hover:translate-x-1 transition-transform" />
                    </div>
                </Link>
            </div>

            <div>
                <h2 className="text-2xl font-bold dark:text-white mb-2 font-heading border-b pb-3">Part-Time / Freelancing</h2>
                 <p className="text-gray-500 mb-6">Not looking for a full-time commitment? No problem. We have other ways you can get involved.</p>
                <div className="space-y-8 mt-6">
                    <Link to="/no-strings-attached" className="block p-8 rounded-2xl bg-white dark:bg-neutral-surface border border-gray-200 dark:border-gray-800 hover:border-yellow-500 transition-all group shadow-sm hover:shadow-xl">
                        <div className="flex flex-col md:flex-row items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-bold dark:text-white mb-2 flex items-center gap-3 group-hover:text-yellow-500"><Zap /> No Strings Attached</h2>
                                <p className="text-gray-500 max-w-lg">Got a specific skill we need? Jump in for a project, do your magic, and ride off into the sunset.</p>
                            </div>
                            <ArrowRight className="w-8 h-8 text-gray-400 mt-4 md:mt-0 group-hover:text-yellow-500 group-hover:translate-x-1 transition-transform" />
                        </div>
                    </Link>

                    <Link to="/friends-with-benefits" className="block p-8 rounded-2xl bg-white dark:bg-neutral-surface border border-gray-200 dark:border-gray-800 hover:border-red-500 transition-all group shadow-sm hover:shadow-xl">
                        <div className="flex flex-col md:flex-row items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-bold dark:text-white mb-2 flex items-center gap-3 group-hover:text-red-500"><Heart /> Friends With Benefits</h2>
                                <p className="text-gray-500 max-w-lg">Join our trusted circle of freelancers. Get a steady stream of interesting work with a team that gets you.</p>
                            </div>
                            <ArrowRight className="w-8 h-8 text-gray-400 mt-4 md:mt-0 group-hover:text-red-500 group-hover:translate-x-1 transition-transform" />
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    </div>
  );
};
