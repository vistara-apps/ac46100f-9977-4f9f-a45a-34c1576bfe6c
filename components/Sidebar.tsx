'use client';

import { Home, Compass, Bookmark, Settings2, TrendingUp } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { icon: Home, label: 'Dashboard', href: '/' },
  { icon: Compass, label: 'Explore', href: '/explore' },
  { icon: TrendingUp, label: 'Trending', href: '/trending' },
  { icon: Bookmark, label: 'My Vault', href: '/vault' },
  { icon: Settings2, label: 'Settings', href: '/settings' },
];

export function Sidebar() {
  const [activeItem, setActiveItem] = useState('Dashboard');

  return (
    <aside className="hidden lg:block w-64 glass-card h-[calc(100vh-5rem)] sticky top-20 p-4">
      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.label;
          
          return (
            <button
              key={item.label}
              onClick={() => setActiveItem(item.label)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-primary text-white shadow-lg'
                  : 'text-text-muted hover:bg-surface-hover hover:text-fg'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Subscription CTA */}
      <div className="mt-8 p-4 rounded-lg bg-gradient-premium">
        <h3 className="text-bg font-bold mb-2">Go Unlimited</h3>
        <p className="text-bg/80 text-sm mb-3">
          Unlock all premium galleries for $2/month
        </p>
        <button className="w-full px-4 py-2 rounded-lg bg-bg text-premium font-medium hover:bg-bg/90 transition-colors duration-200">
          Upgrade Now
        </button>
      </div>
    </aside>
  );
}
