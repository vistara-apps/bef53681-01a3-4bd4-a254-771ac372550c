'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

interface AgentChatProps {
  variant?: 'withTools' | 'compact';
  onGenerateStory: () => void;
  credits: number;
  onCreditsChange: (credits: number) => void;
}

export function AgentChat({ 
  variant = 'withTools', 
  onGenerateStory,
  credits,
  onCreditsChange 
}: AgentChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: "Welcome to Story Weaver! 🎭\n\nI'm here to help you create amazing choose-your-own-adventure stories. Just tell me what kind of story you'd like, and I'll craft it for you!\n\nTry something like:\n• A knight's quest in a magical forest\n• Space pirates searching for treasure\n• A detective solving a mystery in Victorian London",
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: `Great idea! "${inputValue}" sounds like an exciting adventure. Let me help you create this story.\n\nChoose your story style:\n1. Fantasy Epic\n2. Sci-Fi Adventure\n3. Mystery Thriller\n4. Comedy Adventure\n\nReady to generate your story?`,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className={cn(
      'flex flex-col h-full',
      variant === 'compact' && 'max-h-96'
    )}>
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              'flex',
              message.type === 'user' ? 'justify-end' : 'justify-start'
            )}
          >
            <div
              className={cn(
                'max-w-[80%] p-3 rounded-2xl whitespace-pre-line',
                message.type === 'user'
                  ? 'bg-primary text-white ml-auto'
                  : 'bg-white text-gray-800 shadow-sm'
              )}
            >
              {message.content}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white p-3 rounded-2xl shadow-sm">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Generate Story Button */}
      {messages.length > 2 && (
        <div className="p-4 pt-0">
          <button
            onClick={onGenerateStory}
            disabled={credits < 1}
            className={cn(
              'w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium transition-all duration-200',
              credits >= 1
                ? 'bg-accent text-white hover:bg-accent/90 shadow-md'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            )}
          >
            <Sparkles className="w-5 h-5" />
            Generate Story {credits < 1 && '(No Credits)'}
          </button>
        </div>
      )}

      {/* Input */}
      <div className="p-4 pt-0">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Describe your story idea..."
            className="flex-1 px-4 py-3 rounded-lg border border-white/20 bg-white/90 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim()}
            className={cn(
              'p-3 rounded-lg transition-all duration-200',
              inputValue.trim()
                ? 'bg-primary text-white hover:bg-primary/90 shadow-md'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            )}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
