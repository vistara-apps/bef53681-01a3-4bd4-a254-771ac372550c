# Story Weaver - AI-Powered Adventure Stories

A Base Mini App that generates interactive choose-your-own-adventure stories using AI, built with Next.js 15 and MiniKit.

## Features

- 🎭 **AI Story Generation**: Transform prompts into engaging adventure stories
- 🎨 **Style Customization**: Choose from Fantasy, Sci-Fi, Mystery, and Comedy styles
- 💬 **Chat Interface**: Natural conversation flow for story creation
- 💰 **Credit System**: Micro-transaction model for story generation
- 📱 **Mobile-First**: Optimized for mobile devices and Base App
- 🔗 **Digital Assets**: Export and share stories as digital assets

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base network via MiniKit
- **Styling**: Tailwind CSS with custom design system
- **AI**: OpenAI API for story generation
- **TypeScript**: Full type safety throughout

## Getting Started

1. **Clone and install dependencies**:
```bash
git clone <repository-url>
cd story-weaver-miniapp
npm install
```

2. **Set up environment variables**:
```bash
cp .env.example .env.local
```

Fill in your API keys:
- `NEXT_PUBLIC_MINIKIT_API_KEY`: Your MiniKit API key
- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key  
- `OPENAI_API_KEY`: Your OpenAI API key

3. **Run the development server**:
```bash
npm run dev
```

4. **Open in browser**:
Navigate to `http://localhost:3000`

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main application page
│   ├── providers.tsx      # MiniKit provider setup
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── AppShell.tsx       # Main app container
│   ├── AgentChat.tsx      # Chat interface
│   ├── StoryGenerator.tsx # Story creation flow
│   ├── StoryCard.tsx      # Story display component
│   └── CreditBalanceDisplay.tsx # Credit management
├── lib/                   # Utilities and types
│   ├── utils.ts           # Helper functions
│   ├── types.ts           # TypeScript interfaces
│   └── constants.ts       # App constants
└── public/                # Static assets
```

## Key Components

### AgentChat
- Interactive chat interface for story prompts
- Real-time message handling
- Integration with story generation flow

### StoryGenerator  
- Style selection (Fantasy, Sci-Fi, Mystery, Comedy)
- AI-powered story creation
- Choice generation for interactive elements

### CreditBalanceDisplay
- Credit balance tracking
- Purchase flow integration
- Micro-transaction support

## Design System

The app uses a cohesive design system with:
- **Colors**: Blue gradient theme matching Base branding
- **Typography**: Clean, readable fonts optimized for mobile
- **Components**: Reusable UI components with consistent styling
- **Motion**: Smooth transitions and loading states

## Business Model

- **Free Tier**: 5 credits to start
- **Micro-transactions**: Purchase additional credits
- **Pricing Tiers**: 
  - 5 credits: $2.99
  - 20 credits: $9.99 (17% savings)
  - 50 credits: $19.99 (33% savings)

## Deployment

The app is designed to be deployed as a Base Mini App:

1. **Build the application**:
```bash
npm run build
```

2. **Deploy to your hosting platform**
3. **Configure your Mini App manifest**
4. **Submit to Base App directory**

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details
