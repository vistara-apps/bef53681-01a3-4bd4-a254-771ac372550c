'use client';

import { Coins, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

interface CreditBalanceDisplayProps {
  credits: number;
  variant?: 'inline' | 'standalone';
  onPurchaseCredits?: () => void;
  className?: string;
}

export function CreditBalanceDisplay({ 
  credits, 
  variant = 'inline', 
  onPurchaseCredits,
  className 
}: CreditBalanceDisplayProps) {
  const handlePurchaseCredits = () => {
    // Simulate credit purchase
    if (onPurchaseCredits) {
      onPurchaseCredits();
    } else {
      alert('Credit purchase coming soon! This would integrate with payment systems.');
    }
  };

  if (variant === 'inline') {
    return (
      <div className={cn('flex items-center gap-2', className)}>
        <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
          <Coins className="w-4 h-4 text-yellow-300" />
          <span className="text-white font-medium text-sm">{credits}</span>
        </div>
        {credits < 3 && (
          <button
            onClick={handlePurchaseCredits}
            className="p-1 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={cn('bg-white rounded-lg shadow-card p-6', className)}>
      <div className="text-center">
        <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Coins className="w-8 h-8 text-yellow-600" />
        </div>
        <h3 className="font-bold text-gray-900 text-xl mb-2">
          {credits} Credits
        </h3>
        <p className="text-gray-600 text-sm mb-6">
          Use credits to generate amazing stories with AI
        </p>
        
        {credits < 5 && (
          <div className="space-y-3">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-yellow-800 text-sm">
                Running low on credits? Get more to keep creating!
              </p>
            </div>
            
            <div className="grid grid-cols-1 gap-3">
              <div className="border border-gray-200 rounded-lg p-3 text-left">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium text-gray-900">5 Credits</div>
                    <div className="text-sm text-gray-600">Perfect for trying out</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-primary">$2.99</div>
                  </div>
                </div>
              </div>
              
              <div className="border border-primary rounded-lg p-3 text-left bg-primary/5">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium text-gray-900">20 Credits</div>
                    <div className="text-sm text-gray-600">Most popular choice</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-primary">$9.99</div>
                    <div className="text-xs text-green-600">Save 17%</div>
                  </div>
                </div>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-3 text-left">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium text-gray-900">50 Credits</div>
                    <div className="text-sm text-gray-600">For power users</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-primary">$19.99</div>
                    <div className="text-xs text-green-600">Save 33%</div>
                  </div>
                </div>
              </div>
            </div>
            
            <button
              onClick={handlePurchaseCredits}
              className="w-full btn-primary"
            >
              Purchase Credits
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
