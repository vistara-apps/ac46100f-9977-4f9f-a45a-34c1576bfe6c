'use client';

import { Mountain } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-xl bg-gradient-primary flex items-center justify-center mx-auto mb-6">
          <Mountain className="w-8 h-8 text-white" />
        </div>
        
        <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
        
        <p className="text-text-muted mb-6">
          We encountered an error while loading PeakFrame. Please try again.
        </p>
        
        <button
          onClick={reset}
          className="btn-primary"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
