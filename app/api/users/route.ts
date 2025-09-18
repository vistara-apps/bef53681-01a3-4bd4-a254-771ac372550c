import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { FREE_TIER_CREDITS } from '@/lib/constants';

export async function POST(request: NextRequest) {
  try {
    const { telegramId } = await request.json();

    if (!telegramId) {
      return NextResponse.json(
        { error: 'Telegram ID is required' },
        { status: 400 }
      );
    }

    // Check if user already exists
    let user = await prisma.user.findUnique({
      where: { telegramId },
    });

    if (user) {
      return NextResponse.json({
        success: true,
        user: {
          userId: user.userId,
          telegramId: user.telegramId,
          credits: user.credits,
          createdAt: user.createdAt,
        },
      });
    }

    // Create new user
    user = await prisma.user.create({
      data: {
        telegramId,
        credits: FREE_TIER_CREDITS,
      },
    });

    return NextResponse.json({
      success: true,
      user: {
        userId: user.userId,
        telegramId: user.telegramId,
        credits: user.credits,
        createdAt: user.createdAt,
      },
    });

  } catch (error) {
    console.error('Error creating/finding user:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { userId },
      include: {
        stories: {
          orderBy: { createdAt: 'desc' },
          take: 10, // Limit to recent stories
        },
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      user: {
        userId: user.userId,
        telegramId: user.telegramId,
        credits: user.credits,
        createdAt: user.createdAt,
        stories: user.stories.map(story => ({
          id: story.storyId,
          prompt: story.prompt,
          style: story.style,
          createdAt: story.createdAt,
          assetUrl: story.assetUrl,
        })),
      },
    });

  } catch (error) {
    console.error('Error fetching user:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

