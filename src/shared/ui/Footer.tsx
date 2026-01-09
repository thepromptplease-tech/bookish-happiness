
import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Instagram, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-[#0B0F12] border-t border-gray-200 dark:border-gray-800 pt-16 pb-12">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link to="/" className="text-2xl font-bold tracking-tight flex items-center gap-0.5 font-heading">
                <span>Prompt</span><span className="text-primary-blue">Please</span>
            </Link>
            <p className="text-gray-500 dark:text-gray-400 mt-4 text-sm">
              The best place to find and share AI prompts.
            </p>
            <div className="flex items-center space-x-4 mt-4">
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary-blue"><Twitter size={20} /></a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary-blue"><Instagram size={20} /></a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary-blue"><Facebook size={20} /></a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-800 dark:text-white mb-4">Product</h3>
            <ul className="space-y-3">
              <li><Link to="/explore" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-blue">Explore</Link></li>
              <li><Link to="/creators" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-blue">For Creators</Link></li>
              <li><Link to="/get-the-app" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-blue">Get the App</Link></li>
              <li><Link to="/coming-soon" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-blue">Coming Soon</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-800 dark:text-white mb-4">Company</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-blue">About Us</Link></li>
              <li><Link to="/careers" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-blue">Careers</Link></li>
              <li><Link to="/blog" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-blue">Blog</Link></li>
              <li><Link to="/terms" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-blue">Terms of Service</Link></li>
              <li><Link to="/privacy" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-blue">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-800 dark:text-white mb-4">Support</h3>
            <ul className="space-y-3">
              <li><Link to="/help" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-blue">Help Center</Link></li>
              <li><Link to="/contact" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-blue">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-gray-800 dark:text-white mb-4">Tools</h3>
            <ul className="space-y-3">
              <li><Link to="/other-tools" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-blue">Other Tools</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">&copy; 2025 PromptPlease Inc. All rights reserved.</p>
            <a href="https://ziaftra.vercel.app" target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-gray-800 dark:text-white hover:text-primary-blue">By ZIAFTRA</a>
        </div>
      </div>
    </footer>
  );
};
