# Story Weaver

A Next.js-based Telegram bot mini-app that generates interactive choose-your-own-adventure stories using AI.

## Features

- **AI-Powered Story Generation**: Uses OpenAI GPT-4 to create engaging stories from user prompts
- **Style Customization**: Choose from Fantasy, Sci-Fi, Mystery, and Comedy styles
- **Digital Asset Packaging**: Export stories as PDF files stored on AWS S3
- **Credit System**: Micro-transaction based monetization with tiered pricing
- **Production Ready**: Full backend with database, API routes, and error handling

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **AI**: OpenAI GPT-4
- **Payments**: Stripe
- **Storage**: AWS S3
- **Deployment**: Vercel-ready

## Setup Instructions

### 1. Environment Variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

Required environment variables:
- `DATABASE_URL`: PostgreSQL connection string
- `OPENAI_API_KEY`: Your OpenAI API key
- `STRIPE_SECRET_KEY`: Stripe secret key
- `STRIPE_PUBLISHABLE_KEY`: Stripe publishable key
- `AWS_ACCESS_KEY_ID`: AWS access key
- `AWS_SECRET_ACCESS_KEY`: AWS secret key
- `AWS_S3_BUCKET_NAME`: S3 bucket name
- `AWS_REGION`: AWS region

### 2. Database Setup

```bash
# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Push database schema (requires running PostgreSQL)
npx prisma db push

# Optional: View database in browser
npx prisma studio
```

### 3. Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## API Documentation

### Story Generation
```
POST /api/stories/generate
Content-Type: application/json

{
  "prompt": "A knight fights a dragon",
  "style": "fantasy",
  "userId": "user-123"
}
```

### User Management
```
POST /api/users
Content-Type: application/json

{
  "telegramId": "123456789"
}
```

### Payment Sessions
```
POST /api/payments/create-session
Content-Type: application/json

{
  "userId": "user-123",
  "packageId": "credits-50"
}
```

### Story Export
```
POST /api/stories/{id}/export
Content-Type: application/json

{
  "format": "pdf"
}
```

## Business Model

- **Free Tier**: 5 credits for basic features
- **Paid Tiers**:
  - 25 credits: $4.99
  - 100 credits: $14.99
  - 500 credits: $59.99

Each story generation costs 1 credit.

## Deployment

This app is optimized for Vercel deployment:

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Set up PostgreSQL database (e.g., Vercel Postgres or Railway)
4. Configure AWS S3 bucket and Stripe webhook endpoints
5. Deploy!

## Architecture

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── layout.tsx         # Root layout
│   └── page.tsx          # Main page
├── components/            # React components
├── lib/                  # Utility libraries
│   ├── db.ts            # Database connection
│   ├── openai.ts        # AI integration
│   ├── stripe.ts        # Payment processing
│   ├── storage.ts       # File storage
│   └── pdf-generator.ts # PDF generation
├── prisma/               # Database schema
└── public/              # Static assets
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

