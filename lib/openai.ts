import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface StoryGenerationOptions {
  prompt: string;
  style: string;
  maxTokens?: number;
}

export interface GeneratedStory {
  title: string;
  content: string;
  choices: string[];
}

export async function generateStory(options: StoryGenerationOptions): Promise<GeneratedStory> {
  const { prompt, style, maxTokens = 1000 } = options;

  // Create a style-specific prompt
  const stylePrompts = {
    fantasy: "Create a fantasy adventure story with magic, mythical creatures, and heroic quests.",
    scifi: "Create a science fiction story with advanced technology, space travel, and futuristic concepts.",
    mystery: "Create a mystery thriller with clues, suspects, and suspenseful plot twists.",
    comedy: "Create a humorous adventure story with witty dialogue and funny situations."
  };

  const systemPrompt = `You are a creative storyteller. ${stylePrompts[style as keyof typeof stylePrompts] || 'Create an engaging story.'}

Generate a choose-your-own-adventure story with:
1. A compelling title
2. An engaging narrative (300-600 words)
3. 3-4 meaningful choices at the end for the reader to continue the story

Format your response as JSON with this structure:
{
  "title": "Story Title",
  "content": "The full story content...",
  "choices": ["Choice 1", "Choice 2", "Choice 3", "Choice 4"]
}

Make the story immersive and the choices meaningful.`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        {
          role: 'user',
          content: `Create a story based on this prompt: "${prompt}"`
        }
      ],
      max_tokens: maxTokens,
      temperature: 0.8,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No content generated from OpenAI');
    }

    // Parse the JSON response
    const parsed = JSON.parse(content.trim());

    return {
      title: parsed.title || 'Untitled Story',
      content: parsed.content || 'Story content not available',
      choices: parsed.choices || []
    };
  } catch (error) {
    console.error('Error generating story with OpenAI:', error);
    throw new Error('Failed to generate story. Please try again.');
  }
}

export async function continueStory(
  originalStory: string,
  userChoice: string,
  style: string
): Promise<GeneratedStory> {
  const systemPrompt = `Continue the choose-your-own-adventure story based on the user's choice. Maintain the same style and tone.

Format your response as JSON with this structure:
{
  "title": "Continue: Original Title",
  "content": "The continuation of the story...",
  "choices": ["Choice 1", "Choice 2", "Choice 3", "Choice 4"]
}`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        {
          role: 'user',
          content: `Original story: ${originalStory}\n\nUser chose: ${userChoice}\n\nContinue the story from this point.`
        }
      ],
      max_tokens: 800,
      temperature: 0.8,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No content generated from OpenAI');
    }

    const parsed = JSON.parse(content.trim());

    return {
      title: parsed.title || 'Story Continuation',
      content: parsed.content || 'Story continuation not available',
      choices: parsed.choices || []
    };
  } catch (error) {
    console.error('Error continuing story with OpenAI:', error);
    throw new Error('Failed to continue story. Please try again.');
  }
}

