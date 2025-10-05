'use client';

import { TrendingUp } from 'lucide-react';

const creators = [
  {
    name: 'Sarah',
    handle: '@sarahcurates',
    collections: 'Aesthetic Vibes Collection',
    unlocks: '2.3k',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
  },
  {
    name: 'Alex',
    handle: '@alexvisuals',
    collections: 'Urban Exploration Series',
    unlocks: '1.8k',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
  },
  {
    name: 'Maya',
    handle: '@mayaframes',
    collections: 'Nature & Landscapes',
    unlocks: '3.1k',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
  },
  {
    name: 'Jordan',
    handle: '@jordanshots',
    collections: 'Abstract Expressions',
    unlocks: '1.5k',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
  },
];

export function FeaturedCreators() {
  return (
    <aside className="hidden xl:block w-80 glass-card h-[calc(100vh-5rem)] sticky top-20 p-6">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-5 h-5 text-accent" />
        <h2 className="text-lg font-bold">Featured Curators</h2>
      </div>

      <div className="space-y-4">
        {creators.map((creator) => (
          <div
            key={creator.handle}
            className="flex items-start gap-3 p-3 rounded-lg hover:bg-surface-hover transition-all duration-200 cursor-pointer"
          >
            <img
              src={creator.avatar}
              alt={creator.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{creator.name}</p>
              <p className="text-sm text-text-muted truncate">{creator.handle}</p>
              <p className="text-xs text-text-muted mt-1 truncate">
                {creator.collections}
              </p>
              <p className="text-xs text-accent mt-1">
                {creator.unlocks} unlocks
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Activity Feed */}
      <div className="mt-8">
        <h3 className="text-sm font-bold mb-4 text-text-muted">Recent Activity</h3>
        <div className="space-y-3">
          <div className="text-sm">
            <span className="text-accent">@mike</span>
            <span className="text-text-muted"> unlocked </span>
            <span className="text-fg">Neon Dreams</span>
          </div>
          <div className="text-sm">
            <span className="text-accent">@lisa</span>
            <span className="text-text-muted"> shared </span>
            <span className="text-fg">Summer Collection</span>
          </div>
          <div className="text-sm">
            <span className="text-accent">@tom</span>
            <span className="text-text-muted"> created </span>
            <span className="text-fg">Urban Vibes</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
