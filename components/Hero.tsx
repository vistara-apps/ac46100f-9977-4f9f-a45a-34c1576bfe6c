'use client';

import { Mountain } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative overflow-hidden rounded-2xl glass-card p-8 md:p-12 mb-12">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-primary/10 to-transparent" />
      
      {/* Content */}
      <div className="relative z-10 max-w-3xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
            <Mountain className="w-7 h-7 text-white" />
          </div>
          <span className="text-sm font-medium text-accent">Welcome to</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          PeakFrame
        </h1>
        
        <p className="text-lg text-text-muted mb-6 max-w-2xl">
          Your AI-powered curation engine for premium image galleries. 
          Discover quality-verified collections, instant in-frame browsing, 
          and personal vaults—all in your wallet.
        </p>

        <div className="flex flex-wrap gap-4">
          <button className="btn-primary">
            Explore Galleries
          </button>
          <button className="btn-secondary">
            Learn More
          </button>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
    </div>
  );
}
