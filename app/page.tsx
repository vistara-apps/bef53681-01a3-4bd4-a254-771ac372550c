'use client';

import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { AgentChat } from '../components/AgentChat';
import { StoryGenerator } from '../components/StoryGenerator';
import { CreditBalanceDisplay } from '../components/CreditBalanceDisplay';

export default function HomePage() {
  const [currentView, setCurrentView] = useState<'chat' | 'generator'>('chat');
  const [userCredits, setUserCredits] = useState(5); // Free tier starts with 5 credits

  return (
    <AppShell>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-white/10 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-primary font-bold text-sm">SW</span>
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">Story Weaver</h1>
              <p className="text-white/80 text-xs">AI Adventure Bot</p>
            </div>
          </div>
          <CreditBalanceDisplay credits={userCredits} variant="inline" />
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-hidden">
          {currentView === 'chat' ? (
            <AgentChat 
              onGenerateStory={() => setCurrentView('generator')}
              credits={userCredits}
              onCreditsChange={setUserCredits}
            />
          ) : (
            <StoryGenerator 
              onBack={() => setCurrentView('chat')}
              credits={userCredits}
              onCreditsChange={setUserCredits}
            />
          )}
        </div>
      </div>
    </AppShell>
  );
}
