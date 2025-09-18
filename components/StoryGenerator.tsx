'use client';

import { useState } from 'react';
import { ArrowLeft, Download, Share2, Sparkles, Wand2 } from 'lucide-react';
import { StoryCard } from './StoryCard';

interface StoryGeneratorProps {
  onBack: () => void;
  credits: number;
  onCreditsChange: (credits: number) => void;
}

interface GeneratedStory {
  id: string;
  title: string;
  content: string;
  style: string;
  choices: string[];
  createdAt: Date;
}

export function StoryGenerator({ onBack, credits, onCreditsChange }: StoryGeneratorProps) {
  const [selectedStyle, setSelectedStyle] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedStory, setGeneratedStory] = useState<GeneratedStory | null>(null);
  const [prompt, setPrompt] = useState('A knight fights a dragon in a candy kingdom');

  const storyStyles = [
    { id: 'fantasy', name: 'Fantasy Epic', emoji: '🏰', description: 'Magic, dragons, and heroic quests' },
    { id: 'scifi', name: 'Sci-Fi Adventure', emoji: '🚀', description: 'Space travel, aliens, and technology' },
    { id: 'mystery', name: 'Mystery Thriller', emoji: '🔍', description: 'Clues, suspects, and plot twists' },
    { id: 'comedy', name: 'Comedy Adventure', emoji: '😄', description: 'Humor, wit, and funny situations' },
  ];

  const handleGenerateStory = async () => {
    if (credits < 1) return;
    
    setIsGenerating(true);
    onCreditsChange(credits - 1);

    // Simulate AI story generation
    setTimeout(() => {
      const story: GeneratedStory = {
        id: Date.now().toString(),
        title: 'The Candy Kingdom Quest',
        content: `Sir Sweetworth stood at the edge of the Candy Kingdom, his armor gleaming like spun sugar in the morning light. Before him loomed the Gumdrop Mountains, where the terrible Licorice Dragon was said to dwell.

The kingdom's candy citizens had been living in fear ever since the dragon began stealing their precious sugar crystals. As the kingdom's bravest knight, Sir Sweetworth knew it was his duty to face this sweet menace.

He checked his equipment: his Peppermint Sword, his Chocolate Shield, and a bag of magical Popping Rocks that could create distractions. The path ahead split into three directions...`,
        style: selectedStyle,
        choices: [
          'Take the Marshmallow Path through the soft, bouncy terrain',
          'Climb the Rock Candy Cliffs for a strategic advantage',
          'Enter the Dark Chocolate Caves for a stealthy approach'
        ],
        createdAt: new Date(),
      };
      
      setGeneratedStory(story);
      setIsGenerating(false);
    }, 3000);
  };

  const handleExportStory = () => {
    if (!generatedStory) return;
    
    // Create a simple text export
    const storyText = `${generatedStory.title}\n\n${generatedStory.content}\n\nChoices:\n${generatedStory.choices.map((choice, i) => `${i + 1}. ${choice}`).join('\n')}`;
    
    const blob = new Blob([storyText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${generatedStory.title.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleShareStory = async () => {
    if (!generatedStory) return;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: generatedStory.title,
          text: generatedStory.content.substring(0, 200) + '...',
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${generatedStory.title}\n\n${generatedStory.content}`);
      alert('Story copied to clipboard!');
    }
  };

  if (generatedStory) {
    return (
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center gap-3 p-4 bg-white/10 backdrop-blur-sm">
          <button
            onClick={onBack}
            className="p-2 rounded-lg bg-white/20 text-white hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-white font-bold text-lg">Your Story</h2>
        </div>

        {/* Story Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <StoryCard story={generatedStory} variant="final" />
        </div>

        {/* Actions */}
        <div className="p-4 space-y-3">
          <div className="flex gap-3">
            <button
              onClick={handleExportStory}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-white text-primary rounded-lg font-medium hover:bg-gray-50 transition-colors shadow-md"
            >
              <Download className="w-5 h-5" />
              Export as Digital Asset
            </button>
            <button
              onClick={handleShareStory}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 transition-colors shadow-md"
            >
              <Share2 className="w-5 h-5" />
              Share Story
            </button>
          </div>
          <button
            onClick={() => {
              setGeneratedStory(null);
              setSelectedStyle('');
            }}
            className="w-full py-3 px-4 bg-white/20 text-white rounded-lg font-medium hover:bg-white/30 transition-colors"
          >
            Create Another Story
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 bg-white/10 backdrop-blur-sm">
        <button
          onClick={onBack}
          className="p-2 rounded-lg bg-white/20 text-white hover:bg-white/30 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h2 className="text-white font-bold text-lg">Generate Story</h2>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Prompt Input */}
        <div className="bg-white rounded-lg p-4 shadow-card">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Story Prompt
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe your story idea..."
            className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            rows={3}
          />
        </div>

        {/* Style Selection */}
        <div className="bg-white rounded-lg p-4 shadow-card">
          <h3 className="font-medium text-gray-900 mb-3">Choose Story Style</h3>
          <div className="grid grid-cols-1 gap-3">
            {storyStyles.map((style) => (
              <button
                key={style.id}
                onClick={() => setSelectedStyle(style.id)}
                className={`p-3 rounded-lg border-2 text-left transition-all duration-200 ${
                  selectedStyle === style.id
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{style.emoji}</span>
                  <div>
                    <div className="font-medium text-gray-900">{style.name}</div>
                    <div className="text-sm text-gray-600">{style.description}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Generation Preview */}
        {isGenerating && (
          <div className="bg-white rounded-lg p-6 shadow-card text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Wand2 className="w-8 h-8 text-primary animate-pulse" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Crafting Your Adventure...</h3>
            <p className="text-gray-600 text-sm">
              Our AI is weaving together characters, plot twists, and choices just for you.
            </p>
            <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
              <div className="bg-primary h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
            </div>
          </div>
        )}
      </div>

      {/* Generate Button */}
      <div className="p-4">
        <button
          onClick={handleGenerateStory}
          disabled={!selectedStyle || !prompt.trim() || credits < 1 || isGenerating}
          className={`w-full flex items-center justify-center gap-2 py-4 px-4 rounded-lg font-medium transition-all duration-200 ${
            selectedStyle && prompt.trim() && credits >= 1 && !isGenerating
              ? 'bg-primary text-white hover:bg-primary/90 shadow-md'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          <Sparkles className="w-5 h-5" />
          {isGenerating ? 'Generating...' : `Generate Story (1 Credit)`}
        </button>
        
        {credits < 1 && (
          <p className="text-center text-white/80 text-sm mt-2">
            You need credits to generate stories. Get more credits to continue!
          </p>
        )}
      </div>
    </div>
  );
}
