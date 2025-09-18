import Stripe from 'stripe';
import { CREDIT_PACKAGES } from './constants';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
});

export { stripe };

export async function createPaymentSession(
  userId: string,
  packageId: string,
  successUrl: string,
  cancelUrl: string
) {
  const creditPackage = CREDIT_PACKAGES.find(pkg => pkg.id === packageId);

  if (!creditPackage) {
    throw new Error('Invalid credit package');
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: creditPackage.name,
            description: creditPackage.description,
          },
          unit_amount: Math.round(creditPackage.price * 100), // Convert to cents
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: `${successUrl}?session_id={CHECKOUT_SESSION_ID}&user_id=${userId}&package_id=${packageId}`,
    cancel_url: cancelUrl,
    metadata: {
      userId,
      packageId,
      credits: creditPackage.credits.toString(),
    },
  });

  return session;
}

export async function handleWebhook(rawBody: string, signature: string) {
  try {
    const event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      const { userId, packageId } = session.metadata!;

      const creditPackage = CREDIT_PACKAGES.find(pkg => pkg.id === packageId);
      if (!creditPackage) {
        throw new Error('Invalid credit package in webhook');
      }

      // Update user credits in database
      const { prisma } = await import('./db');
      await prisma.user.update({
        where: { userId },
        data: { credits: { increment: creditPackage.credits } },
      });
    }

    return { received: true };
  } catch (error) {
    console.error('Webhook error:', error);
    throw error;
  }
}

