import React from 'react';
import { ArrowLeft, BookOpen, User, PenTool, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Terms: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/" className="inline-flex items-center text-gray-500 hover:text-primary-blue mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
      </Link>
      
      <h1 className="text-4xl font-bold dark:text-white mb-4 font-heading">Terms of Service</h1>
      <p className="text-gray-500 mb-10">Last Updated: October 27, 2025</p>

      {/* PLAIN ENGLISH SUMMARY - GENERAL */}
      <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 mb-12">
          <h2 className="text-lg font-bold mb-4 flex items-center dark:text-white">
              <BookOpen className="w-5 h-5 mr-2 text-primary-blue" /> Quick Summary
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-neutral-surface p-4 rounded-xl border border-gray-100 dark:border-gray-800">
                  <div className="font-bold mb-1 text-sm dark:text-white">Be Nice</div>
                  <p className="text-xs text-gray-500">Don't post illegal, harmful, or hateful content. Treat others with respect.</p>
              </div>
              <div className="bg-white dark:bg-neutral-surface p-4 rounded-xl border border-gray-100 dark:border-gray-800">
                  <div className="font-bold mb-1 text-sm dark:text-white">You Own It</div>
                  <p className="text-xs text-gray-500">Creators keep ownership of their prompts. We just get permission to show them.</p>
              </div>
              <div className="bg-white dark:bg-neutral-surface p-4 rounded-xl border border-gray-100 dark:border-gray-800">
                  <div className="font-bold mb-1 text-sm dark:text-white">We Pay Fairly</div>
                  <p className="text-xs text-gray-500">Creators earn from ad revenue. We track it transparently.</p>
              </div>
          </div>
      </div>

      <div className="space-y-12 text-gray-700 dark:text-gray-300 leading-relaxed">
        
        {/* --- CREATOR TERMS --- */}
        <section className="bg-orange-50 dark:bg-orange-900/10 p-8 rounded-3xl border border-orange-100 dark:border-orange-900/30">
            <h2 className="text-2xl font-bold text-orange-700 dark:text-orange-400 mb-6 flex items-center">
                <PenTool className="w-6 h-6 mr-3" /> Terms for Creators
            </h2>
            
            <div className="space-y-6">
                <div>
                    <h3 className="font-bold text-lg dark:text-white mb-2">1. Content Ownership & Licensing</h3>
                    <p className="text-sm">
                        You retain full ownership of the prompts and images you upload. By posting on PromptPlease, you grant us a worldwide, non-exclusive, royalty-free license to display, distribute, and promote your content on our platform.
                    </p>
                </div>
                <div>
                    <h3 className="font-bold text-lg dark:text-white mb-2">2. Earnings & Payouts</h3>
                    <p className="text-sm">
                        Earnings are calculated based on valid unique copy interactions and ad impressions. Payouts are issued monthly via PayPal or Bank Transfer once your balance exceeds $50. We reserve the right to withhold payment in cases of fraudulent activity (e.g., bot traffic).
                    </p>
                </div>
                <div>
                    <h3 className="font-bold text-lg dark:text-white mb-2">3. Content Standards</h3>
                    <p className="text-sm">
                        You must ensure your prompts do not generate illegal content, hate speech, or sexually explicit material involving minors. Violations will result in immediate account termination.
                    </p>
                </div>
            </div>
        </section>

        {/* --- USER TERMS --- */}
        <section className="bg-blue-50 dark:bg-blue-900/10 p-8 rounded-3xl border border-blue-100 dark:border-blue-900/30">
            <h2 className="text-2xl font-bold text-blue-700 dark:text-blue-400 mb-6 flex items-center">
                <User className="w-6 h-6 mr-3" /> Terms for Users/Collectors
            </h2>
            
            <div className="space-y-6">
                <div>
                    <h3 className="font-bold text-lg dark:text-white mb-2">1. Usage License</h3>
                    <p className="text-sm">
                        When you copy a prompt, you are granted a personal license to use that text to generate images. You do not own the prompt text itself, but you own the images you generate (subject to the AI model's own terms).
                    </p>
                </div>
                <div>
                    <h3 className="font-bold text-lg dark:text-white mb-2">2. Prohibited Conduct</h3>
                    <p className="text-sm">
                        Data scraping, automated copying, and using the platform to train competing AI models without permission is strictly prohibited.
                    </p>
                </div>
            </div>
        </section>

        {/* --- GENERAL TERMS --- */}
        <section>
          <h2 className="text-xl font-bold dark:text-white mb-3">Limitation of Liability</h2>
          <p>PromptPlease is provided "as is" without warranties of any kind. We are not liable for any damages arising from your use of the service, including but not limited to direct, indirect, incidental, or consequential damages.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold dark:text-white mb-3">Termination</h2>
          <p>We reserve the right to suspend or terminate accounts that violate these terms at our sole discretion, with or without notice.</p>
        </section>
      </div>
    </div>
  );
};