
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Briefcase, Clock, Zap } from 'lucide-react';
import { Button } from '../shared/ui/Shared';

export const NoStringsAttached: React.FC = () => {
  const gigs = [
    {
      title: "Illustrate our new onboarding flow",
      description: "Our new user tour is looking a bit... bland. We need a talented illustrator to create a set of fun, on-brand graphics. Think fun, think memes, think 'wow, I love this app'.",
      pay: "Sweet, sweet cash (~$750)",
      type: "One-time gig"
    },
    {
      title: "Write a sizzling blog post series on AI trends",
      description: "We've got the topics, we need the voice. We're looking for a writer who can make complex AI topics sound like a chat with a smart, funny friend. SEO knowledge is a major plus.",
      pay: "A respectable bag (~$1,000)",
      type: "Project"
    },
    {
      title: "Build a nifty little internal dashboard",
      description: "We need a small dashboard for our team to track some metrics. Probably a simple React app with a few charts. Should be a quick and satisfying project for the right dev.",
      pay: "Looks good on a resume (~$1,500)",
      type: "Project"
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/careers" className="inline-flex items-center text-gray-500 hover:text-primary-blue mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Opportunities
      </Link>

      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold dark:text-white mb-6 font-heading">No Strings Attached</h1>
        <p className="text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
          Think of this as the "project fling." You're a free agent, a master of your craft, and you're not looking to settle down. We have specific, well-defined tasks and we need your unique talents to get them done. You swoop in, work your magic, we pay you handsomely, and we both go our separate ways—happier and better for the experience.
        </p>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold dark:text-white mb-6 font-heading flex items-center gap-3"><Zap className="text-yellow-400" /> Hot Gigs We Need Help With</h2>
        {gigs.map((gig, i) => (
          <div key={i} className="bg-white dark:bg-neutral-surface p-6 rounded-xl border border-gray-200 dark:border-gray-800 transition-colors group">
            <div className="flex flex-col md:flex-row items-start justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="font-bold text-lg dark:text-white group-hover:text-primary-blue transition-colors">{gig.title}</h3>
                <p className="text-gray-500 mt-2 mb-3 max-w-prose">{gig.description}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                  <span className="flex items-center"><Briefcase className="w-3 h-3 mr-1.5" /> {gig.pay}</span>
                  <span className="flex items-center"><Clock className="w-3 h-3 mr-1.5" /> {gig.type}</span>
                </div>
              </div>
              <div className="text-center flex-shrink-0 md:ml-6">
                <Button disabled variant="outline">Shoot Your Shot</Button>
                <p className="text-xs text-gray-400 mt-1">(Applying soon!)</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 text-center bg-gray-50 dark:bg-gray-900 rounded-2xl p-10">
        <h2 className="text-2xl font-bold dark:text-white mb-4">Don't See a Fit?</h2>
        <p className="text-gray-500 mb-6 max-w-md mx-auto">
          Got a unique skill you think we need? We're all ears. Pitch us an idea, we might just bite.
        </p>
        <Button disabled>Tell Us More (Coming Soon)</Button>
      </div>
    </div>
  );
};
