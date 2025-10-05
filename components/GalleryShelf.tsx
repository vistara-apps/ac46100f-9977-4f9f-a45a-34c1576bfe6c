'use client';

import { Gallery } from '@/lib/types';
import { GalleryCard } from './GalleryCard';
import { ChevronRight } from 'lucide-react';

interface GalleryShelfProps {
  title: string;
  galleries: Gallery[];
  onUnlock?: (galleryId: string) => void;
  onViewAll?: () => void;
}

export function GalleryShelf({ title, galleries, onUnlock, onViewAll }: GalleryShelfProps) {
  return (
    <section className="mb-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">{title}</h2>
        {onViewAll && (
          <button
            onClick={onViewAll}
            className="flex items-center gap-1 text-sm text-accent hover:text-primary transition-colors duration-200"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {galleries.map((gallery) => (
          <GalleryCard
            key={gallery.id}
            gallery={gallery}
            onUnlock={onUnlock}
          />
        ))}
      </div>
    </section>
  );
}
