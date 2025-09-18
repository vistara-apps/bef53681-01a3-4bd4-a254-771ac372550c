export const STORY_STYLES = [
  {
    id: 'fantasy',
    name: 'Fantasy Epic',
    emoji: '🏰',
    description: 'Magic, dragons, and heroic quests'
  },
  {
    id: 'scifi',
    name: 'Sci-Fi Adventure',
    emoji: '🚀',
    description: 'Space travel, aliens, and technology'
  },
  {
    id: 'mystery',
    name: 'Mystery Thriller',
    emoji: '🔍',
    description: 'Clues, suspects, and plot twists'
  },
  {
    id: 'comedy',
    name: 'Comedy Adventure',
    emoji: '😄',
    description: 'Humor, wit, and funny situations'
  }
] as const;

export const CREDIT_PACKAGES = [
  {
    id: 'starter',
    name: '5 Credits',
    credits: 5,
    price: 2.99,
    description: 'Perfect for trying out'
  },
  {
    id: 'popular',
    name: '20 Credits',
    credits: 20,
    price: 9.99,
    savings: 17,
    popular: true,
    description: 'Most popular choice'
  },
  {
    id: 'power',
    name: '50 Credits',
    credits: 50,
    price: 19.99,
    savings: 33,
    description: 'For power users'
  }
] as const;

export const FREE_TIER_CREDITS = 5;
export const STORY_GENERATION_COST = 1;

export const APP_CONFIG = {
  name: 'Story Weaver',
  tagline: 'Craft and share AI-powered adventures instantly',
  description: 'Create interactive choose-your-own-adventure stories with AI',
  version: '1.0.0'
} as const;
