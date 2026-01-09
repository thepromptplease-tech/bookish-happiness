import React from 'react';
import { Hammer, RefreshCw, Twitter, MessageSquare } from 'lucide-react';

export const Maintenance: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-[#0B0F12] p-4 text-center">
       {/* Animated Icon */}
       <div className="w-24 h-24 bg-orange-100 dark:bg-orange-900/20 rounded-full flex items-center justify-center mb-8 animate-bounce">
           <Hammer className="w-12 h-12 text-primary-yellow" />
       </div>
       
       <h1 className="text-4xl font-bold dark:text-white mb-4 font-heading">Tuning the Engines</h1>
       
       <p className="text-gray-600 dark:text-gray-300 max-w-lg mb-4 text-lg leading-relaxed">
           Our prompt engineers are hard at work deploying exciting new features. We expect to be back online around <strong>3:00 PM PST</strong>.
       </p>
       
       <p className="text-sm text-gray-500 italic mb-10">
           "A robot polishing a prompt is worth a thousand waits."
       </p>

       <div className="bg-white dark:bg-neutral-surface p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm w-full max-w-md">
           <h3 className="font-bold dark:text-white mb-4 text-sm uppercase tracking-wider">Stay Updated</h3>
           <div className="flex gap-4 justify-center">
               <a href="#" className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
                   <Twitter className="w-4 h-4" /> Twitter
               </a>
               <a href="#" className="flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/30 transition-colors">
                   <MessageSquare className="w-4 h-4" /> Discord
               </a>
           </div>
       </div>
       
       <div className="mt-8 flex items-center gap-2 text-sm text-gray-400">
           <RefreshCw className="w-3 h-3 animate-spin" />
           System Status: Deployment in progress...
       </div>
    </div>
  );
};