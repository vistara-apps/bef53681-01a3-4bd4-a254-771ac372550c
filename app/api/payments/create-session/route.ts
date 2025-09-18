import { NextRequest, NextResponse } from 'next/server';
import { createPaymentSession } from '@/lib/stripe';

export async function POST(request: NextRequest) {
  try {
    const { userId, packageId } = await request.json();

    if (!userId || !packageId) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, packageId' },
        { status: 400 }
      );
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    const session = await createPaymentSession(
      userId,
      packageId,
      `${appUrl}/payment/success`,
      `${appUrl}/payment/cancel`
    );

    return NextResponse.json({
      success: true,
      sessionId: session.id,
      url: session.url,
    });

  } catch (error) {
    console.error('Error creating payment session:', error);

    if (error instanceof Error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

