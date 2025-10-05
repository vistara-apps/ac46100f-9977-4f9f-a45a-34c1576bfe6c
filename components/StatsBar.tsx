'use client';

import { Users, TrendingUp, Star } from 'lucide-react';

export function StatsBar() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div className="metric-card">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-2xl font-bold">13.2k</p>
            <p className="text-sm text-text-muted">Active Users</p>
          </div>
        </div>
      </div>

      <div className="metric-card">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-premium flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-bg" />
          </div>
          <div>
            <p className="text-2xl font-bold">847</p>
            <p className="text-sm text-text-muted">Galleries Unlocked Today</p>
          </div>
        </div>
      </div>

      <div className="metric-card">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center">
            <Star className="w-5 h-5 text-success" />
          </div>
          <div>
            <p className="text-2xl font-bold">4.9</p>
            <p className="text-sm text-text-muted">Average Quality Score</p>
          </div>
        </div>
      </div>
    </div>
  );
}
