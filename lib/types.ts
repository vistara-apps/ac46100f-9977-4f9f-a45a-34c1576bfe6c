export interface User {
  walletAddress: string;
  fid?: string;
  createdAt: Date;
  subscriptionStatus: 'free' | 'unlimited';
  subscriptionExpiry?: Date;
}

export interface Gallery {
  id: string;
  name: string;
  description: string;
  tags: string[];
  isPremium: boolean;
  unlockPrice: number; // in cents
  qualityScore: number; // 1-100
  curationType: 'ai' | 'human' | 'hybrid';
  imageCount: number;
  coverImageUrl: string;
  createdAt: Date;
  refreshedAt: Date;
}

export interface Image {
  id: string;
  galleryId: string;
  url: string;
  thumbnailUrl: string;
  tags: string[];
  resolution: string;
  qualityScore: number;
  perceptualHash: string;
  sourceUrl: string;
  metadata?: Record<string, any>;
}

export interface Collection {
  id: string;
  userId: string;
  name: string;
  isPrivate: boolean;
  sharedFrameUrl?: string;
  imageIds: string[];
  customTags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface UnlockedGallery {
  userId: string;
  galleryId: string;
  unlockedAt: Date;
  paymentHash: string;
}
