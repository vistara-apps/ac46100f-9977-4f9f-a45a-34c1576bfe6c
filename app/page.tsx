'use client';

import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { SearchBar } from '@/components/SearchBar';
import { StatsBar } from '@/components/StatsBar';
import { GalleryShelf } from '@/components/GalleryShelf';
import { Sidebar } from '@/components/Sidebar';
import { FeaturedCreators } from '@/components/FeaturedCreators';
import { trendingGalleries, newGalleries, topRatedGalleries } from '@/lib/mock-data';
import { useState } from 'react';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    console.log('Searching for:', query);
    // TODO: Implement actual search functionality
  };

  const handleUnlock = (galleryId: string) => {
    console.log('Unlocking gallery:', galleryId);
    // TODO: Implement MiniKit.pay() flow
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Left Sidebar */}
          <Sidebar />

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Hero Section */}
            <Hero />

            {/* Search Bar */}
            <div className="mb-8">
              <SearchBar onSearch={handleSearch} />
            </div>

            {/* Stats Bar */}
            <StatsBar />

            {/* Gallery Shelves */}
            <GalleryShelf
              title="Trending Now"
              galleries={trendingGalleries}
              onUnlock={handleUnlock}
            />

            <GalleryShelf
              title="New Arrivals"
              galleries={newGalleries}
              onUnlock={handleUnlock}
            />

            <GalleryShelf
              title="Top Rated"
              galleries={topRatedGalleries}
              onUnlock={handleUnlock}
            />
          </main>

          {/* Right Sidebar */}
          <FeaturedCreators />
        </div>
      </div>
    </div>
  );
}
