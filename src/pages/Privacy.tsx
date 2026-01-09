import React from 'react';
import { ArrowLeft, ShieldCheck, Database, Share2, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Privacy: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <Link to="/" className="inline-flex items-center text-gray-500 hover:text-primary-blue mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
      </Link>
      
      <h1 className="text-4xl font-bold dark:text-white mb-4 font-heading">Privacy Policy</h1>
      <p className="text-gray-500 mb-10">Last Updated: October 27, 2025</p>

      {/* PLAIN ENGLISH SUMMARY */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-2xl p-6 mb-12 shadow-sm">
          <h2 className="text-lg font-bold text-blue-800 dark:text-blue-200 mb-4 flex items-center">
              <ShieldCheck className="w-5 h-5 mr-2" /> Privacy Summary (TL;DR)
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
              <div>
                  <h3 className="font-bold text-sm text-gray-700 dark:text-gray-300 mb-1 flex items-center"><Database className="w-4 h-4 mr-2"/> What we collect</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Basic account info (email, username), content you upload, and payment info if you are a creator.</p>
              </div>
              <div>
                  <h3 className="font-bold text-sm text-gray-700 dark:text-gray-300 mb-1 flex items-center"><UserCheck className="w-4 h-4 mr-2"/> What we DON'T collect</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">We do not access your private prompt history on other platforms unless you explicitly copy/paste it here.</p>
              </div>
              <div>
                  <h3 className="font-bold text-sm text-gray-700 dark:text-gray-300 mb-1 flex items-center"><Share2 className="w-4 h-4 mr-2"/> Data Sharing</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">We do NOT sell your data. We only share with essential processors (like Stripe for payments).</p>
              </div>
              <div>
                  <h3 className="font-bold text-sm text-gray-700 dark:text-gray-300 mb-1 flex items-center"><ShieldCheck className="w-4 h-4 mr-2"/> Your Rights</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">You own your content. You can request data deletion or export your data at any time.</p>
              </div>
          </div>
      </div>

      <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold dark:text-white mb-3">1. Information We Collect</h2>
          <p className="mb-2">We collect information you provide directly to us, such as when you create an account, upload content, or contact support.</p>
          <ul className="list-disc pl-5 space-y-1">
              <li>Account information (name, email, password)</li>
              <li>Profile information (bio, social links, avatar)</li>
              <li>Content uploads (images, prompts, tags)</li>
              <li>Payment information (for creator payouts)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold dark:text-white mb-3">2. How We Use Your Information</h2>
          <p>We use the collected information to operate and improve our platform, process payments, personalize your experience, and communicate with you about updates and security alerts.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold dark:text-white mb-3">3. Data Sharing</h2>
          <p>We do not sell your personal data. We may share data with third-party service providers (e.g., cloud hosting, analytics, payment processors) strictly for the purpose of operating the service.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold dark:text-white mb-3">4. Cookies & Tracking</h2>
          <p>We use cookies and similar technologies to track user activity and store preferences. You can control cookie settings through your browser, but disabling them may limit some features of the site.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold dark:text-white mb-3">5. Data Security</h2>
          <p>We implement industry-standard security measures to protect your data. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold dark:text-white mb-3">6. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us at privacy@promptplease.com.</p>
        </section>
      </div>
    </div>
  );
};