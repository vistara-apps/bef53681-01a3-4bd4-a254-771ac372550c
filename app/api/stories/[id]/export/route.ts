import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { generateStoryPDF } from '@/lib/pdf-generator';
import { uploadToS3, generateS3Key } from '@/lib/storage';

interface RouteParams {
  params: {
    id: string;
  };
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = params;
    const { format = 'pdf' } = await request.json();

    // Fetch story from database
    const story = await prisma.story.findUnique({
      where: { storyId: id },
      include: { user: true },
    });

    if (!story) {
      return NextResponse.json(
        { error: 'Story not found' },
        { status: 404 }
      );
    }

    const storyData = {
      title: `Story Weaver - ${story.prompt.substring(0, 50)}...`,
      content: story.generatedText,
      style: story.style,
      createdAt: story.createdAt,
    };

    if (format === 'pdf') {
      // Generate PDF
      const pdfBuffer = generateStoryPDF(storyData);

      // Upload to S3
      const fileName = `story-${story.storyId}.pdf`;
      const s3Key = generateS3Key(story.userId, story.storyId, fileName);
      const assetUrl = await uploadToS3(s3Key, pdfBuffer, 'application/pdf');

      // Update story with asset URL
      await prisma.story.update({
        where: { storyId: id },
        data: { assetUrl },
      });

      return NextResponse.json({
        success: true,
        assetUrl,
        format: 'pdf',
      });
    } else {
      return NextResponse.json(
        { error: 'Unsupported format. Only PDF is currently supported.' },
        { status: 400 }
      );
    }

  } catch (error) {
    console.error('Error exporting story:', error);

    if (error instanceof Error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = params;

    // Fetch story from database
    const story = await prisma.story.findUnique({
      where: { storyId: id },
    });

    if (!story) {
      return NextResponse.json(
        { error: 'Story not found' },
        { status: 404 }
      );
    }

    if (!story.assetUrl) {
      return NextResponse.json(
        { error: 'No exported asset available for this story' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      assetUrl: story.assetUrl,
    });

  } catch (error) {
    console.error('Error fetching story export:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

