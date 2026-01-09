import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, HelpCircle, FileText, MessageCircle, AlertTriangle } from 'lucide-react';
import { Button } from '../shared/ui/Shared';
import { Footer } from '../shared/ui/Footer';

export const Help: React.FC = () => {
  return (
    <>
      <div className="max-w-4xl mx-auto px-6 py-12">
        <Link to="/" className="inline-flex items-center text-gray-500 hover:text-primary-blue mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>

        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold dark:text-white mb-4 font-heading">Help Center</h1>
          <p className="text-gray-500 mb-8">How can we help you today?</p>

          <div className="relative max-w-lg mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles..."
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-neutral-surface shadow-sm focus:ring-2 focus:ring-primary-blue outline-none"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <Link to="/terms" className="bg-white dark:bg-neutral-surface p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary-blue transition-colors group">
            <FileText className="w-8 h-8 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-bold dark:text-white mb-2">Terms & Policies</h3>
            <p className="text-sm text-gray-500">Understand the rules of the road.</p>
          </Link>
          <Link to="/contact" className="bg-white dark:bg-neutral-surface p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary-blue transition-colors group">
            <MessageCircle className="w-8 h-8 text-green-500 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-bold dark:text-white mb-2">Contact Support</h3>
            <p className="text-sm text-gray-500">Get in touch with our team.</p>
          </Link>
          <div className="bg-white dark:bg-neutral-surface p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary-blue transition-colors group cursor-pointer">
            <AlertTriangle className="w-8 h-8 text-orange-500 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-bold dark:text-white mb-2">Report Issue</h3>
            <p className="text-sm text-gray-500">Found a bug? Let us know.</p>
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-xl font-bold dark:text-white mb-4">Frequently Asked Questions</h2>

          <div className="space-y-4">
            {[
              { q: "How do I reset my password?", a: "Go to the login page and click 'Forgot Password'. We'll send you a magic link." },
              { q: "Can I change my username?", a: "Yes, you can edit your handle in your Profile Settings." },
              { q: "Where are my saved prompts?", a: "Navigate to your Profile and click on the 'Saved' tab." },
              { q: "How do payouts work?", a: "Creators are paid monthly via PayPal once they reach the $50 threshold." }
            ].map((faq, i) => (
              <div key={i} className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
                <h3 className="font-bold dark:text-white mb-2">{faq.q}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};
