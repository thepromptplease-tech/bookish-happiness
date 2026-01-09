
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Heart, CheckCircle } from 'lucide-react';
import { Button } from '../shared/ui/Shared';

export const FriendsWithBenefits: React.FC = () => {

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/careers" className="inline-flex items-center text-gray-500 hover:text-primary-blue mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Opportunities
      </Link>

      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold dark:text-white mb-6 font-heading">Friends With Benefits</h1>
        <p className="text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed">
          This isn’t about us just calling you when we need something. This is a real partnership. You'll be one of our trusted go-to experts, the first person we call when a new challenge pops up. You get a consistent flow of projects, a deep understanding of our product, and a seat at the table with a team that values your brain. It's all the benefits of a great client relationship, with none of the corporate baggage.
        </p>
      </div>

      <div className="bg-white dark:bg-neutral-surface p-8 rounded-xl border border-gray-200 dark:border-gray-800">
        <h2 className="text-2xl font-bold dark:text-white mb-6 font-heading flex items-center justify-center gap-3"><Heart className="text-red-400" /> What's in it for You?</h2>

        <div className="grid md:grid-cols-2 gap-x-8 gap-y-6 mt-8">
          <div className="flex items-start">
            <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-lg dark:text-white">Steady Work</h3>
              <p className="text-gray-500">First dibs on new projects and ongoing work. Less hunting, more creating.</p>
            </div>
          </div>
          <div className="flex items-start">
            <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-lg dark:text-white">Creative Freedom</h3>
              <p className="text-gray-500">We trust our partners. We'll give you the goal, you find the best way to get there.</p>
            </div>
          </div>
          <div className="flex items-start">
            <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-lg dark:text-white">No Annoying Clients</h3>
              <p className="text-gray-500">You work directly with our core team. We're fun, we promise. (Mostly).</p>
            </div>
          </div>
          <div className="flex items-start">
            <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-lg dark:text-white">Good Pay, No Chasing</h3>
              <p className="text-gray-500">We pay our friends on time, every time. No awkward invoice follow-ups.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 text-center bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl p-10 shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Sound Like a Vibe?</h2>
        <p className="opacity-90 mb-6 max-w-md mx-auto">
          If you're a top-tier designer, developer, writer, or AI wizard who likes to get things done, let's chat.
        </p>
        <Button disabled variant="light">Apply to be our FWB (Coming Soon)</Button>
      </div>
    </div>
  );
};
