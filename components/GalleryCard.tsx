'use client';

import { Gallery } from '@/lib/types';
import { Lock, Star, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';

interface GalleryCardProps {
  gallery: Gallery;
  onUnlock?: (galleryId: string) => void;
}

export function GalleryCard({ gallery, onUnlock }: GalleryCardProps) {
  const handleClick = () => {
    if (gallery.isPremium && onUnlock) {
      onUnlock(gallery.id);
    }
  };

  return (
    <div className="gallery-card" onClick={handleClick}>
      {/* Cover Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={gallery.coverImageUrl}
          alt={gallery.name}
          fill
          className="object-cover"
        />
        
        {/* Premium Badge */}
        {gallery.isPremium && (
          <div className="absolute top-3 right-3 premium-badge">
            <Lock className="w-3 h-3" />
            ${(gallery.unlockPrice / 100).toFixed(2)}
          </div>
        )}

        {/* Quality Score */}
        <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 backdrop-blur-sm">
          <Star className="w-3 h-3 text-premium fill-premium" />
          <span className="text-xs font-medium">{gallery.qualityScore}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-1">{gallery.name}</h3>
        <p className="text-sm text-text-muted mb-3 line-clamp-2">
          {gallery.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {gallery.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 rounded-full text-xs bg-surface-hover text-text-muted"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-sm text-text-muted">
          <div className="flex items-center gap-1">
            <ImageIcon className="w-4 h-4" />
            <span>{gallery.imageCount} images</span>
          </div>
          <span className="capitalize text-xs">{gallery.curationType}</span>
        </div>
      </div>
    </div>
  );
}
