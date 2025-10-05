# PeakFrame - Premium Curated Galleries

A Base Wallet MiniApp delivering curated, quality-verified adult image galleries with AI-powered search and personal collections, designed for instant in-frame browsing and social sharing.

## Features

- 🎨 **AI-Powered Search**: Intelligent contextual tag search with semantic matching
- 🖼️ **Curated Collections**: Human + AI curated galleries organized by intent
- ✨ **Quality Verification**: Auto-filter pipeline ensuring HD/4K content only
- 🔐 **Personal Vault**: Private, encrypted bookmark system synced to wallet
- 🚀 **In-Frame Browsing**: Complete experience without leaving Farcaster
- 🤝 **Social Discovery**: Share collections and discover through trusted taste
- 💰 **Micro-transactions**: Frictionless payments via 402 protocol
- 🎫 **Unlimited Pass**: $2/month subscription for unlimited access

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Database**: PostgreSQL with Prisma ORM
- **Blockchain**: Base (via OnchainKit & MiniKit)
- **AI**: OpenAI Embeddings for semantic search
- **Styling**: Tailwind CSS with custom design system
- **Wallet**: Base Wallet integration via MiniKit
- **Social**: Farcaster Frame integration
- **Deployment**: Vercel with smart contract on Base

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL database
- OpenAI API key
- Coinbase OnchainKit API key

### Installation

1. **Clone and install**:
   ```bash
   git clone <repository-url>
   cd peakframe
   npm install
   ```

2. **Set up environment**:
   ```bash
   cp .env.local.example .env.local
   ```
   Fill in your API keys and database URL.

3. **Set up database**:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Run development server**:
   ```bash
   npm run dev
   ```

5. **Open in browser**:
   Navigate to http://localhost:3000

## Project Structure

```
peakframe/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── galleries/     # Gallery CRUD operations
│   │   ├── images/        # Image management
│   │   ├── search/        # AI-powered search
│   │   ├── payments/      # Payment processing
│   │   ├── collections/   # Vault collections
│   │   └── frame/         # Farcaster Frame API
│   ├── vault/            # Personal vault page
│   ├── subscription/     # Subscription management
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Design system
├── components/           # React components
│   ├── GalleryCard.tsx   # Gallery display card
│   ├── VaultDrawer.tsx   # Personal collections
│   ├── SubscriptionBanner.tsx # Subscription UI
│   └── ...               # Other UI components
├── contracts/           # Smart contracts
│   └── PeakFrameSubscription.sol
├── lib/                 # Utilities
│   ├── db.ts            # Database connection
│   ├── embeddings.ts    # OpenAI integration
│   ├── payments.ts      # MiniKit payments
│   ├── vector-search.ts # Search functionality
│   └── types.ts         # TypeScript definitions
├── prisma/              # Database schema
│   └── schema.prisma
└── public/              # Static assets
```

## Database Schema

### Core Entities
- **User**: Wallet address, subscription status, Farcaster ID
- **Gallery**: Curated collections with metadata and pricing
- **Image**: Individual images with quality scores and tags
- **Collection**: User's personal collections in vault
- **UnlockedGallery**: Payment records for premium access

### Key Relationships
- User → Collections (1:many)
- User → UnlockedGalleries (1:many)
- Gallery → Images (1:many)
- Gallery → UnlockedGalleries (1:many)

## API Endpoints

### Galleries
- `GET /api/galleries` - List galleries with filtering
- `POST /api/galleries` - Create new gallery

### Search
- `GET /api/search?q=...` - AI-powered semantic search

### Payments
- `POST /api/payments` - Process gallery unlocks
- `PUT /api/payments/subscribe` - Handle subscriptions

### Collections (Vault)
- `GET /api/collections?userId=...` - Get user's collections
- `POST /api/collections` - Create collection
- `PUT /api/collections?id=...` - Update collection

### Farcaster Frames
- `GET /api/frame/gallery/:id` - Generate frame metadata
- `POST /api/frame` - Handle frame interactions

## Design System

### Color Palette
- **Background**: `hsl(260, 40%, 7%)` - Deep purple
- **Foreground**: `hsl(0, 0%, 98%)` - Off-white
- **Accent**: `hsl(280, 100%, 70%)` - Vibrant purple
- **Premium**: `hsl(45, 100%, 51%)` - Gold
- **Primary**: `hsl(340, 82%, 52%)` - Magenta
- **Success**: `hsl(142, 71%, 45%)` - Green

### Components
- Glass-morphism cards with backdrop blur
- Gradient buttons and premium badges
- Smooth animations and hover effects
- Mobile-first responsive design

## Business Model

### Revenue Streams
1. **Micro-transactions**: $0.10-$0.50 per premium gallery unlock
2. **Monthly Subscription**: $2/month for unlimited access
3. **Token-gated Access**: Future NFT-based premium tiers

### User Flow
1. **Free Browsing**: Preview galleries with 3 free images
2. **Premium Unlock**: Pay per gallery or subscribe monthly
3. **Vault Management**: Save favorites and create collections
4. **Social Sharing**: Share collections on Farcaster

## Smart Contracts

### PeakFrameSubscription.sol
- Monthly subscription management
- Gallery unlock payments
- Revenue distribution
- Deployed on Base network

### Key Functions
- `subscribe()`: Purchase monthly unlimited access
- `unlockGallery()`: Pay for individual gallery access
- `checkSubscription()`: Verify active subscription status

## Deployment

### Production Setup
1. **Database**: Set up PostgreSQL on Vercel Postgres or Railway
2. **Smart Contract**: Deploy to Base mainnet via Remix or Hardhat
3. **Environment**: Configure production API keys
4. **Build**: `npm run build && npm start`

### Environment Variables
```env
DATABASE_URL=postgresql://...
OPENAI_API_KEY=sk-...
NEXT_PUBLIC_ONCHAINKIT_API_KEY=...
CONTRACT_ADDRESS=0x...
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

## Development Roadmap

- ✅ Database schema and API infrastructure
- ✅ AI-powered search with embeddings
- ✅ MiniKit payment integration
- ✅ Personal vault and collections
- ✅ Farcaster Frame support
- ✅ Subscription management
- 🔄 Quality verification pipeline
- 🔄 Social sharing features
- 🔄 Production deployment
- 🔄 Performance optimizations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details
