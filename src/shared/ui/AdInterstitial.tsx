import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Button } from './Shared';

interface AdInterstitialProps {
  isOpen: boolean;
  onComplete: () => void;
}

export const AdInterstitial: React.FC<AdInterstitialProps> = ({ isOpen, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState(3);
  const [canSkip, setCanSkip] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeLeft(3);
      setCanSkip(false);
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setCanSkip(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isOpen]);

  // Auto complete after timer if user doesn't skip (optional UX choice, sticking to manual skip or auto close after N seconds)
  useEffect(() => {
    if (timeLeft === 0 && isOpen) {
      const autoCloseTimer = setTimeout(() => {
        onComplete();
      }, 500); // slight delay after 0
      return () => clearTimeout(autoCloseTimer);
    }
  }, [timeLeft, isOpen, onComplete]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-md">
      <div className="bg-white dark:bg-neutral-surface w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden relative">
        {/* Fake Ad Content */}
        <div className="h-64 bg-gradient-to-br from-indigo-500 to-purple-600 flex flex-col items-center justify-center text-white p-6 text-center">
          <h3 className="text-2xl font-bold mb-2">Pro Design Tools</h3>
          <p className="opacity-90 mb-4">Upgrade your workflow with our new AI suite.</p>
          <div className="bg-white/20 px-4 py-2 rounded-lg text-sm font-mono">Ad Placeholder</div>
        </div>

        <div className="p-4 flex flex-col items-center gap-2">
          <p className="text-sm text-gray-500">Copying prompt in {timeLeft}s...</p>

          {/* Loading Bar */}
          <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-blue transition-all duration-1000 ease-linear"
              style={{ width: `${((3 - timeLeft) / 3) * 100}%` }}
            />
          </div>

          <Button
            onClick={onComplete}
            className="w-full mt-2"
            variant={canSkip ? 'primary' : 'secondary'}
            disabled={!canSkip}
          >
            {canSkip ? 'Skip to Copy' : 'Please wait...'}
          </Button>
        </div>
      </div>
    </div>
  );
};
