import { NextResponse } from 'next/server';
import { getDb, ensureSchema } from '@/lib/db';
import { getStripe } from '@/lib/stripe';
import Stripe from 'stripe';
import { recordEvent } from '@/lib/analytics';

export async function POST(request: Request) {
  try {
    const signature = request.headers.get('stripe-signature');
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!signature || !webhookSecret) return NextResponse.json({ error: 'Stripe webhook is not configured.' }, { status: 400 });

    const payload = await request.text();
    const event = getStripe().webhooks.constructEvent(payload, signature, webhookSecret);
    await ensureSchema();
    const db = getDb();

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.userId || session.client_reference_id;
      const subscriptionId = typeof session.subscription === 'string' ? session.subscription : session.subscription?.id;
      const customerId = typeof session.customer === 'string' ? session.customer : session.customer?.id;
      if (userId) {
        await db.query(
          `update users
           set plan = 'pro',
               stripe_customer_id = coalesce($1, stripe_customer_id),
               stripe_subscription_id = coalesce($2, stripe_subscription_id),
               subscription_status = 'active'
           where id = $3`,
          [customerId || null, subscriptionId || null, userId],
        );
        // pro_purchased, from the signed webhook and nowhere else.
        // No request is passed: Stripe's user agent and IP would only
        // pollute the device and location stats. No email or Stripe
        // customer id either — the event id is there purely so a
        // webhook retry (Stripe does retry, and can deliver the same
        // event twice) can't count the same $19.99 again. An unpaid
        // session isn't a purchase yet, so it records nothing.
        if (session.payment_status === 'paid' || session.payment_status === 'no_payment_required') {
          try {
            const seen = await db.query(
              `select 1 from analytics_events
               where event_type = 'pro_purchased' and props->>'stripe_event_id' = $1 limit 1`,
              [event.id],
            );
            if (seen.rows.length === 0) {
              await recordEvent({
                eventType: 'pro_purchased',
                props: {
                  plan: 'pro',
                  amount_cents: session.amount_total ?? undefined,
                  currency: session.currency ?? undefined,
                  payment_status: session.payment_status,
                  stripe_event_id: event.id,
                },
              });
            }
          } catch (error) {
            // The plan update above already landed. Analytics trouble
            // must not turn into a 400 that makes Stripe retry forever.
            console.error('TripSignal analytics pro_purchased error:', error);
          }
        }
      }
    }

    if (event.type === 'customer.subscription.created' || event.type === 'customer.subscription.updated') {
      const subscription = event.data.object as Stripe.Subscription;
      const userId = subscription.metadata?.userId;
      const customerId = typeof subscription.customer === 'string' ? subscription.customer : subscription.customer.id;
      const plan = ['active', 'trialing'].includes(subscription.status) ? 'pro' : 'free';
      if (userId) {
        await db.query(
          `update users
           set plan = $1,
               stripe_customer_id = $2,
               stripe_subscription_id = $3,
               subscription_status = $4,
               subscription_current_period_end = to_timestamp($5)
           where id = $6`,
          [plan, customerId, subscription.id, subscription.status, subscription.items.data[0]?.current_period_end ?? null, userId],
        );
      } else {
        await db.query(
          `update users
           set plan = $1,
               stripe_subscription_id = $2,
               subscription_status = $3,
               subscription_current_period_end = to_timestamp($4)
           where stripe_customer_id = $5`,
          [plan, subscription.id, subscription.status, subscription.items.data[0]?.current_period_end ?? null, customerId],
        );
      }
    }

    if (event.type === 'customer.subscription.deleted') {
      const subscription = event.data.object as Stripe.Subscription;
      await db.query(
        `update users
         set plan = case when subscription_status = 'lifetime' then 'pro' else 'free' end,
             subscription_status = 'canceled',
             subscription_current_period_end = to_timestamp($1)
         where stripe_subscription_id = $2`,
        [subscription.items.data[0]?.current_period_end ?? null, subscription.id],
      );
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('TripSignal Stripe webhook error:', error);
    return NextResponse.json({ error: 'Webhook processing failed.' }, { status: 400 });
  }
}
