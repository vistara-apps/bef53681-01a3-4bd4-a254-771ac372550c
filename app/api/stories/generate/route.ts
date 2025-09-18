import { NextRequest, NextResponse } from 'next/server';
import { generateStory } from '@/lib/openai';
import { prisma } from '@/lib/db';
import { STORY_GENERATION_COST } from '@/lib/constants';
import { handleApiError, validateRequiredFields, validateUserCredits } from '@/lib/error-handler';

export async function POST(request: NextRequest) {
  try {
    const { prompt, style, userId } = await request.json();

    // Validate required fields
    validateRequiredFields({ prompt, style, userId }, ['prompt', 'style', 'userId']);

    // Check user credits
    const user = await prisma.user.findUnique({
      where: { userId },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    validateUserCredits(user.credits, STORY_GENERATION_COST);

    // Generate story with OpenAI
    const generatedStory = await generateStory({ prompt, style });

    // Deduct credits and save story
    const [updatedUser, savedStory] = await prisma.$transaction([
      prisma.user.update({
        where: { userId },
        data: { credits: { decrement: STORY_GENERATION_COST } },
      }),
      prisma.story.create({
        data: {
          userId,
          prompt,
          generatedText: generatedStory.content,
          style,
        },
      }),
    ]);

    return NextResponse.json({
      success: true,
      story: {
        id: savedStory.storyId,
        title: generatedStory.title,
        content: generatedStory.content,
        choices: generatedStory.choices,
        style,
        createdAt: savedStory.createdAt,
      },
      remainingCredits: updatedUser.credits,
    });

  } catch (error) {
    return handleApiError(error);
  }
}
