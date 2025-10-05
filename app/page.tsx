'use client';

import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { SearchBar } from '@/components/SearchBar';
import { StatsBar } from '@/components/StatsBar';
import { GalleryShelf } from '@/components/GalleryShelf';
import { Sidebar } from '@/components/Sidebar';
import { FeaturedCreators } from '@/components/FeaturedCreators';
import { Gallery } from '@/lib/types';
import { useState, useEffect } from 'react';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [galleries, setGalleries] = useState<{
    trending: Gallery[];
    new: Gallery[];
    topRated: Gallery[];
  }>({
    trending: [],
    new: [],
    topRated: []
  });
  const [loading, setLoading] = useState(true);
  const [userAddress, setUserAddress] = useState<string>('');

  useEffect(() => {
    fetchGalleries();
    getUserAddress();
  }, []);

  const fetchGalleries = async () => {
    try {
      const [trendingRes, newRes, topRatedRes] = await Promise.all([
        fetch('/api/galleries?limit=6'),
        fetch('/api/galleries?limit=6'),
        fetch('/api/galleries?minQuality=90&limit=6')
      ]);

      const [trending, newGalleries, topRated] = await Promise.all([
        trendingRes.json(),
        newRes.json(),
        topRatedRes.json()
      ]);

      setGalleries({
        trending,
        new: newGalleries,
        topRated
      });
    } catch (error) {
      console.error('Error fetching galleries:', error);
    } finally {
      setLoading(false);
    }
  };

  const getUserAddress = async () => {
    try {
      // In production, use MiniKit.user.getAddress()
      // For now, mock it
      setUserAddress('0x123...');
    } catch (error) {
      console.error('Error getting user address:', error);
    }
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      await fetchGalleries(); // Reset to default galleries
      return;
    }

    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}&limit=12`);
      if (response.ok) {
        const data = await response.json();
        // Update galleries with search results
        setGalleries(prev => ({
          ...prev,
          trending: data.results.map((r: any) => r.gallery)
        }));
      }
    } catch (error) {
      console.error('Search error:', error);
    }
  };

  const handleUnlock = async (galleryId: string) => {
    if (!userAddress) {
      alert('Please connect your wallet first');
      return;
    }

    try {
      // In production, use MiniKit.pay() here
      // For demo, simulate payment
      const mockTxHash = `0x${Math.random().toString(16).substr(2, 64)}`;

      const response = await fetch('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          galleryId,
          userAddress,
          txHash: mockTxHash
        })
      });

      if (response.ok) {
        alert('Gallery unlocked successfully!');
        // Refresh galleries to show unlocked state
        await fetchGalleries();
      } else {
        const error = await response.json();
        alert(`Unlock failed: ${error.error}`);
      }
    } catch (error) {
      console.error('Unlock error:', error);
      alert('Failed to unlock gallery');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-fg">Loading PeakFrame...</div>
      </div>
    );
  }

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
              galleries={galleries.trending}
              onUnlock={handleUnlock}
            />

            <GalleryShelf
              title="New Arrivals"
              galleries={galleries.new}
              onUnlock={handleUnlock}
            />

            <GalleryShelf
              title="Top Rated"
              galleries={galleries.topRated}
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
