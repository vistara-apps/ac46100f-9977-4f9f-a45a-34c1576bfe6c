'use client';

import { Crown, Check } from 'lucide-react';

interface SubscriptionBannerProps {
  subscriptionStatus: any;
  onSubscribe: () => void;
}

export function SubscriptionBanner({ subscriptionStatus, onSubscribe }: SubscriptionBannerProps) {
  const isSubscribed = subscriptionStatus?.subscriptionStatus === 'unlimited';
  const isExpired = subscriptionStatus?.subscriptionExpiry &&
    new Date(subscriptionStatus.subscriptionExpiry) < new Date();

  if (isSubscribed && !isExpired) {
    return (
      <div className="glass-card p-8 border-2 border-success/50">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center">
            <Crown className="w-6 h-6 text-success" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-success mb-1">Unlimited Access Active</h3>
            <p className="text-text-muted">
              Expires {new Date(subscriptionStatus.subscriptionExpiry).toLocaleDateString()}
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-success">$2/month</div>
            <div className="text-sm text-text-muted">Auto-renews</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-8 border-2 border-premium/50">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-gradient-premium rounded-full flex items-center justify-center mx-auto mb-4">
          <Crown className="w-8 h-8 text-bg" />
        </div>
        <h3 className="text-2xl font-bold mb-2">Unlock Unlimited Access</h3>
        <p className="text-text-muted max-w-md mx-auto">
          Get unlimited access to all premium galleries, early access to new collections,
          and enjoy an ad-free experience.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="text-center">
          <div className="text-3xl font-bold text-premium mb-1">$2</div>
          <div className="text-sm text-text-muted">per month</div>
        </div>

        <div className="text-center">
          <div className="text-3xl font-bold text-accent mb-1">∞</div>
          <div className="text-sm text-text-muted">galleries</div>
        </div>

        <div className="text-center">
          <div className="text-3xl font-bold text-success mb-1">24h</div>
          <div className="text-sm text-text-muted">early access</div>
        </div>
      </div>

      <button
        onClick={onSubscribe}
        className="w-full btn-primary text-lg py-4 flex items-center justify-center gap-2"
      >
        <Crown className="w-5 h-5" />
        Subscribe Now - $2/month
      </button>

      <div className="mt-6 grid md:grid-cols-2 gap-4 text-sm text-text-muted">
        <div className="flex items-center gap-2">
          <Check className="w-4 h-4 text-success" />
          <span>Cancel anytime</span>
        </div>
        <div className="flex items-center gap-2">
          <Check className="w-4 h-4 text-success" />
          <span>No setup fees</span>
        </div>
        <div className="flex items-center gap-2">
          <Check className="w-4 h-4 text-success" />
          <span>Secure blockchain payments</span>
        </div>
        <div className="flex items-center gap-2">
          <Check className="w-4 h-4 text-success" />
          <span>Instant activation</span>
        </div>
      </div>
    </div>
  );
}

