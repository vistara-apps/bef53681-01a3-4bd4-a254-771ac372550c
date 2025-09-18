'use client';

import { ReactNode } from 'react';
import { cn } from '../lib/utils';

interface AppShellProps {
  children: ReactNode;
  variant?: 'default' | 'glass';
  className?: string;
}

export function AppShell({ children, variant = 'default', className }: AppShellProps) {
  return (
    <div className={cn(
      'min-h-screen bg-gradient-to-br from-blue-500 via-blue-400 to-blue-300',
      variant === 'glass' && 'backdrop-blur-sm',
      className
    )}>
      <div className="max-w-md mx-auto h-screen flex flex-col">
        {children}
      </div>
    </div>
  );
}
