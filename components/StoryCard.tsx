'use client';

import { Clock, User } from 'lucide-react';
import { cn } from '../lib/utils';

interface Story {
  id: string;
  title: string;
  content: string;
  style: string;
  choices?: string[];
  createdAt: Date;
}

interface StoryCardProps {
  story: Story;
  variant?: 'preview' | 'final';
  className?: string;
}

export function StoryCard({ story, variant = 'preview', className }: StoryCardProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const getStyleEmoji = (style: string) => {
    const styleMap: Record<string, string> = {
      fantasy: '🏰',
      scifi: '🚀',
      mystery: '🔍',
      comedy: '😄',
    };
    return styleMap[style] || '📖';
  };

  return (
    <div className={cn(
      'bg-white rounded-lg shadow-card overflow-hidden',
      variant === 'final' && 'border border-gray-100',
      className
    )}>
      {/* Header */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <h3 className="font-bold text-gray-900 text-lg mb-1">{story.title}</h3>
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <span className="text-base">{getStyleEmoji(story.style)}</span>
                <span className="capitalize">{story.style}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{formatDate(story.createdAt)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className={cn(
          'text-gray-800 leading-relaxed whitespace-pre-line',
          variant === 'preview' && 'line-clamp-4'
        )}>
          {story.content}
        </div>

        {/* Choices */}
        {story.choices && story.choices.length > 0 && variant === 'final' && (
          <div className="mt-6">
            <h4 className="font-medium text-gray-900 mb-3">What happens next?</h4>
            <div className="space-y-2">
              {story.choices.map((choice, index) => (
                <div
                  key={index}
                  className="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </span>
                    <span className="text-gray-800 text-sm">{choice}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer for preview variant */}
      {variant === 'preview' && (
        <div className="px-4 pb-4">
          <button className="text-primary text-sm font-medium hover:underline">
            Read full story →
          </button>
        </div>
      )}
    </div>
  );
}
