export interface User {
  userId: string;
  telegramId?: string;
  credits: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Story {
  storyId: string;
  userId: string;
  prompt: string;
  generatedText: string;
  style: string;
  createdAt: Date;
  updatedAt: Date;
  assetUrl?: string;
  choices?: string[];
}

export interface StoryStyle {
  id: string;
  name: string;
  emoji: string;
  description: string;
}

export interface CreditPackage {
  id: string;
  name: string;
  credits: number;
  price: number;
  savings?: number;
  popular?: boolean;
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}
