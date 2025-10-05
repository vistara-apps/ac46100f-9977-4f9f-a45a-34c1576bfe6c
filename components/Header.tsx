'use client';

import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { Mountain } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 glass-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
              <Mountain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient">PeakFrame</h1>
              <p className="text-xs text-text-muted">Premium Galleries</p>
            </div>
          </div>

          {/* Wallet Connection */}
          <Wallet>
            <ConnectWallet>
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface hover:bg-surface-hover transition-all duration-200 cursor-pointer">
                <Avatar className="w-8 h-8" />
                <Name className="text-sm font-medium" />
              </div>
            </ConnectWallet>
          </Wallet>
        </div>
      </div>
    </header>
  );
}
