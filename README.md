# PeakFrame - Premium Curated Galleries

A Base Wallet MiniApp delivering curated, quality-verified image galleries with AI-powered search and personal collections.

## Features

- 🎨 **AI-Powered Search**: Intelligent contextual tag search with semantic matching
- 🖼️ **Curated Collections**: Human + AI curated galleries organized by intent
- ✨ **Quality Verification**: Auto-filter pipeline ensuring HD/4K content only
- 🔐 **Personal Vault**: Private, encrypted bookmark system synced to wallet
- 🚀 **In-Frame Browsing**: Complete experience without leaving Farcaster
- 🤝 **Social Discovery**: Share collections and discover through trusted taste

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (via OnchainKit)
- **Styling**: Tailwind CSS with custom design system
- **Wallet**: Base Wallet integration via MiniKit
- **Social**: Farcaster Frame integration

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.local.example .env.local
   ```
   Add your OnchainKit API key from https://portal.cdp.coinbase.com/

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to http://localhost:3000

## Project Structure

```
peakframe/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   ├── providers.tsx      # OnchainKit provider setup
│   └── globals.css        # Global styles & design tokens
├── components/            # React components
│   ├── Header.tsx         # App header with wallet
│   ├── Hero.tsx           # Hero section
│   ├── SearchBar.tsx      # AI-powered search
│   ├── GalleryCard.tsx    # Gallery card component
│   ├── GalleryShelf.tsx   # Gallery collection shelf
│   ├── Sidebar.tsx        # Navigation sidebar
│   └── FeaturedCreators.tsx # Creator showcase
├── lib/                   # Utilities and types
│   ├── types.ts           # TypeScript interfaces
│   └── mock-data.ts       # Mock gallery data
└── public/                # Static assets
```

## Design System

### Colors
- **Background**: Deep purple (`hsl(260, 40%, 7%)`)
- **Accent**: Vibrant purple (`hsl(280, 100%, 70%)`)
- **Premium**: Gold (`hsl(45, 100%, 51%)`)
- **Primary**: Magenta (`hsl(340, 82%, 52%)`)

### Components
- Glass-morphism cards with backdrop blur
- Gradient buttons and badges
- Smooth transitions and hover effects
- Mobile-first responsive design

## Business Model

- **Free Tier**: Browse curated galleries with preview access
- **Micro-transactions**: $0.10-$0.50 per premium gallery unlock
- **Unlimited Pass**: $2/month for unlimited access via smart contract

## Roadmap

- [ ] Implement MiniKit payment flow
- [ ] Add Farcaster Frame generation
- [ ] Integrate Cloudinary for image hosting
- [ ] Add AI tagging via Clarifai/Vision API
- [ ] Implement vector search with Pinecone
- [ ] Build personal vault system
- [ ] Add social sharing features
- [ ] Deploy smart contracts for subscriptions

## License

MIT License - see LICENSE file for details
