import { Pool } from 'pg';

const globalForDb = globalThis as unknown as { tripsignalPool?: Pool; tripsignalSchemaReady?: Promise<void> };

export function getDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not configured.');
  }

  if (!globalForDb.tripsignalPool) {
    globalForDb.tripsignalPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 3,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 10_000,
      ssl: process.env.DATABASE_URL.includes('sslmode=disable') ? false : { rejectUnauthorized: false },
    });
  }

  return globalForDb.tripsignalPool;
}

export async function ensureSchema() {
  if (!globalForDb.tripsignalSchemaReady) {
    // Clear the cached promise on rejection so one transient DB blip does
    // not brick the instance forever — the next call retries the migration.
    const db = getDb();
    const schemaPromise = db.query(`
      create extension if not exists pgcrypto;

      create table if not exists users (
        id uuid primary key default gen_random_uuid(),
        email text not null unique,
        name text,
        password_hash text,
        plan text not null default 'free',
        stripe_customer_id text unique,
        stripe_subscription_id text unique,
        subscription_status text not null default 'inactive',
        subscription_current_period_end timestamptz,
        created_at timestamptz not null default now()
      );

      alter table users add column if not exists name text;
      alter table users add column if not exists password_hash text;
      alter table users add column if not exists plan text not null default 'free';
      alter table users add column if not exists stripe_customer_id text;
      alter table users add column if not exists stripe_subscription_id text;
      alter table users add column if not exists subscription_status text not null default 'inactive';
      alter table users add column if not exists subscription_current_period_end timestamptz;
      alter table users add column if not exists referral_code text;
      alter table users add column if not exists bonus_watches integer not null default 0;
      alter table users add column if not exists search_credits integer not null default 0;
      alter table users add column if not exists referred_by uuid;
      alter table users add column if not exists phone text;
      alter table users add column if not exists sms_opt_in boolean not null default false;
      alter table users add column if not exists pending_referral_code text;
      alter table users add column if not exists signup_city text;
      alter table users add column if not exists signup_region text;
      alter table users add column if not exists signup_country text;
      alter table users add column if not exists last_city text;
      alter table users add column if not exists last_region text;
      alter table users add column if not exists last_country text;
      alter table users add column if not exists last_seen_at timestamptz;
      create unique index if not exists users_referral_code_idx on users (referral_code) where referral_code is not null;

      update users
      set subscription_status = 'lifetime'
      where plan = 'pro'
        and subscription_status = 'canceled'
        and stripe_subscription_id is null
        and subscription_current_period_end is null;

      create unique index if not exists users_stripe_customer_idx on users (stripe_customer_id) where stripe_customer_id is not null;
      create unique index if not exists users_stripe_subscription_idx on users (stripe_subscription_id) where stripe_subscription_id is not null;

      create table if not exists auth_tokens (
        id uuid primary key default gen_random_uuid(),
        user_id uuid not null references users(id) on delete cascade,
        token_hash text not null unique,
        expires_at timestamptz not null,
        created_at timestamptz not null default now()
      );

      alter table auth_tokens add column if not exists token_type text not null default 'magic';
      create index if not exists auth_tokens_expiry_idx on auth_tokens (expires_at);
      create index if not exists auth_tokens_user_type_idx on auth_tokens (user_id, token_type);

      create table if not exists sessions (
        id uuid primary key default gen_random_uuid(),
        user_id uuid not null references users(id) on delete cascade,
        token_hash text not null unique,
        expires_at timestamptz not null,
        created_at timestamptz not null default now()
      );

      create index if not exists sessions_expiry_idx on sessions (expires_at);

      create table if not exists alerts (
        id uuid primary key default gen_random_uuid(),
        email text not null,
        user_id uuid references users(id) on delete set null,
        criteria jsonb not null,
        frequency text not null check (frequency in ('Daily', 'Weekly', 'Monthly')),
        active boolean not null default true,
        last_checked_at timestamptz,
        created_at timestamptz not null default now()
      );

      alter table alerts drop constraint if exists alerts_frequency_check;
      alter table alerts add constraint alerts_frequency_check check (frequency in ('Daily', 'Weekly', 'Monthly'));

      alter table alerts add column if not exists user_id uuid references users(id) on delete set null;
      alter table alerts add column if not exists last_monthly_digest_at timestamptz;
      alter table alerts add column if not exists deleted_at timestamptz;
      alter table alerts add column if not exists pending_verification boolean not null default false;
      alter table alerts add column if not exists criteria_updated_at timestamptz;
      create index if not exists alerts_user_idx on alerts (user_id, created_at desc);
      create index if not exists alerts_due_idx on alerts (active, last_checked_at, frequency);

      -- Christmas offer (Dec 25, 2026): accounts created Dec 25-31,
      -- 2026 Central (Dec 25 06:00 UTC to Jan 1 06:00 UTC) get Pro
      -- free for a year from signup, no card. This backfills signups
      -- from earlier on Dec 25, before the grant deployed, and any
      -- path that created the row without granting. Paid and
      -- lifetime accounts are excluded by the status check.
      update users
      set plan = 'pro', subscription_status = 'christmas_2026',
          subscription_current_period_end = created_at + interval '1 year'
      where plan = 'free'
        and subscription_status = 'inactive'
        and stripe_subscription_id is null
        and created_at >= timestamptz '2026-12-25 06:00:00+00'
        and created_at < timestamptz '2027-01-01 06:00:00+00';

      -- The free year ends. Flip expired Christmas grants back to
      -- free; the daily-watch downgrade below then moves their
      -- Daily watches to Weekly in the same run. Period end stays
      -- set, so the lifetime repair above never touches them.
      update users
      set plan = 'free', subscription_status = 'canceled'
      where subscription_status = 'christmas_2026'
        and subscription_current_period_end is not null
        and subscription_current_period_end <= now();

      -- Daily fare-watch checks are Pro-only (Dec 17, 2026). Watches
      -- already set to Daily on a free (or ownerless) account move to
      -- Weekly, column and criteria both, so the account page never
      -- promises a check the worker won't run. Running this on every
      -- cold start also catches downgrades from Pro; upgrading again
      -- doesn't restore Daily automatically, the user picks it in edit.
      update alerts
      set frequency = 'Weekly',
          criteria = jsonb_set(criteria, '{frequency}', '"Weekly"'::jsonb, true)
      where frequency = 'Daily'
        and not exists (
          select 1 from users
          where users.id = alerts.user_id
            and (users.plan <> 'free' or users.subscription_status in ('active', 'trialing', 'lifetime'))
        );

      create table if not exists signals (
        id uuid primary key default gen_random_uuid(),
        alert_id uuid not null references alerts(id) on delete cascade,
        offer_id text not null,
        offer jsonb not null,
        sent_at timestamptz not null default now(),
        unique (alert_id, offer_id)
      );

      create index if not exists signals_alert_idx on signals (alert_id, sent_at desc);
      alter table signals add column if not exists sms_failed boolean not null default false;
      -- One still-there reminder per fare (Dec 17, 2026): dedupe means
      -- an identical fare never alerts twice, so a fare still under
      -- target a week later earns exactly one reminder, then silence.
      alter table signals add column if not exists reminder_sent_at timestamptz;

      create table if not exists alert_runs (
        id uuid primary key default gen_random_uuid(),
        alert_id uuid not null references alerts(id) on delete cascade,
        status text not null check (status in ('running', 'success', 'error')),
        started_at timestamptz not null default now(),
        finished_at timestamptz,
        offers_found integer not null default 0,
        email_sent boolean not null default false,
        error_message text
      );

      alter table alert_runs add column if not exists lowest_price numeric(10,2);
      alter table alert_runs add column if not exists qualifying_found integer;
      -- Backfill Dec 17, 2026: each successful run stored its lowest
      -- offer as an observation inside the run window, so old rows can
      -- say what they found instead of just "7 offers".
      update alert_runs r set lowest_price = o.price from fare_observations o where r.lowest_price is null and r.status='success' and o.alert_id=r.alert_id and o.observed_at >= r.started_at - interval '1 minute' and o.observed_at <= coalesce(r.finished_at, r.started_at) + interval '1 minute';
      create index if not exists alert_runs_alert_idx on alert_runs (alert_id, started_at desc);
      create index if not exists alert_runs_status_idx on alert_runs (status, started_at desc);

      create table if not exists fare_observations (
        id uuid primary key default gen_random_uuid(),
        alert_id uuid references alerts(id) on delete cascade,
        observed_at timestamptz not null default now(),
        price numeric(10,2) not null,
        offer jsonb not null,
        origin text,
        destination_mode text,
        destination text,
        trip_type text,
        cabin text
      );

      alter table fare_observations alter column alert_id drop not null;
      alter table fare_observations add column if not exists origin text;
      alter table fare_observations add column if not exists destination_mode text;
      alter table fare_observations add column if not exists destination text;
      alter table fare_observations add column if not exists trip_type text;
      alter table fare_observations add column if not exists cabin text;
      alter table fare_observations add column if not exists departure_date date;
      alter table fare_observations add column if not exists return_date date;
      alter table fare_observations add column if not exists destination_airport text;

      create index if not exists fare_observations_alert_idx on fare_observations (alert_id, observed_at asc);
      create index if not exists fare_observations_route_idx on fare_observations (origin, destination_mode, destination, trip_type, observed_at desc);

      create table if not exists deal_subscribers (
        id uuid primary key default gen_random_uuid(),
        email text not null unique,
        created_at timestamptz not null default now(),
        unsubscribed_at timestamptz
      );

      create index if not exists deal_subscribers_active_idx on deal_subscribers (created_at) where unsubscribed_at is null;

      create table if not exists airport_lounges (
        id uuid primary key default gen_random_uuid(),
        airport text not null,
        name text not null,
        terminal text,
        location text,
        airside boolean,
        access_methods jsonb not null default '[]'::jsonb,
        membership_required boolean,
        day_pass_price text,
        hourly_price text,
        max_stay text,
        amenities jsonb not null default '[]'::jsonb,
        guest_policy text,
        hours text,
        source_name text,
        source_url text,
        last_verified_at timestamptz,
        created_at timestamptz not null default now(),
        updated_at timestamptz not null default now()
      );

      create index if not exists airport_lounges_airport_idx on airport_lounges (airport, name);
      create index if not exists airport_lounges_verified_idx on airport_lounges (last_verified_at desc);

      create table if not exists airport_lounge_reviews (
        id uuid primary key default gen_random_uuid(),
        lounge_id uuid not null references airport_lounges(id) on delete cascade,
        user_id uuid references users(id) on delete set null,
        rating integer not null check (rating between 1 and 5),
        title text,
        body text,
        created_at timestamptz not null default now()
      );

      create index if not exists airport_lounge_reviews_lounge_idx on airport_lounge_reviews (lounge_id, created_at desc);

      create table if not exists admin_audit_log (
        id uuid primary key default gen_random_uuid(),
        admin_email text not null,
        action text not null,
        target_type text,
        target_id text,
        details jsonb,
        created_at timestamptz not null default now()
      );

      create index if not exists admin_audit_log_created_idx on admin_audit_log (created_at desc);

      create table if not exists affiliate_clicks (
        id uuid primary key default gen_random_uuid(),
        user_id uuid references users(id) on delete set null,
        vertical text not null,
        provider text not null,
        destination text,
        origin text,
        departure_date date,
        return_date date,
        alert_id uuid references alerts(id) on delete set null,
        signal_id uuid references signals(id) on delete set null,
        referrer text,
        user_agent text,
        clicked_at timestamptz not null default now()
      );

      create index if not exists affiliate_clicks_clicked_idx on affiliate_clicks (clicked_at desc);
      create index if not exists affiliate_clicks_vertical_idx on affiliate_clicks (vertical, clicked_at desc);
      create index if not exists affiliate_clicks_provider_idx on affiliate_clicks (provider, clicked_at desc);
      create index if not exists affiliate_clicks_user_idx on affiliate_clicks (user_id, clicked_at desc);

      create table if not exists rebooking_watches (
        id uuid primary key default gen_random_uuid(),
        email text not null,
        user_id uuid references users(id) on delete set null,
        origin text not null,
        destination text not null,
        departure_date date not null,
        return_date date,
        cabin text not null default 'economy',
        price_paid numeric(10,2) not null,
        lowest_seen numeric(10,2),
        last_alerted_price numeric(10,2),
        last_checked_at timestamptz,
        active boolean not null default true,
        pending_verification boolean not null default false,
        created_at timestamptz not null default now(),
        deleted_at timestamptz
      );

      create table if not exists push_subscriptions (
        id uuid primary key default gen_random_uuid(),
        endpoint text not null unique,
        p256dh text not null,
        auth text not null,
        user_id uuid references users(id) on delete cascade,
        email text,
        user_agent text,
        created_at timestamptz not null default now()
      );

      create index if not exists push_subscriptions_user_idx on push_subscriptions (user_id);
      create index if not exists push_subscriptions_email_idx on push_subscriptions (lower(email));

      create table if not exists sponsors (
        id uuid primary key default gen_random_uuid(),
        airport_code text not null,
        business_name text not null,
        category text not null default 'restaurant',
        tagline text,
        description text,
        terminal text,
        hours text,
        image_url text,
        link_url text,
        coupon_text text,
        contact_email text,
        status text not null default 'pending',
        starts_at timestamptz,
        ends_at timestamptz,
        monthly_price_cents integer,
        created_at timestamptz not null default now()
      );

      create index if not exists sponsors_airport_idx on sponsors (airport_code, status);

      create table if not exists sponsor_inquiries (
        id uuid primary key default gen_random_uuid(),
        business_name text not null,
        airport_code text not null,
        category text not null default 'restaurant',
        contact_email text not null,
        contact_name text,
        message text,
        handled boolean not null default false,
        created_at timestamptz not null default now()
      );

      create index if not exists sponsor_inquiries_created_idx on sponsor_inquiries (handled, created_at desc);

      create table if not exists sponsor_clicks (
        id uuid primary key default gen_random_uuid(),
        sponsor_id uuid not null references sponsors(id) on delete cascade,
        referrer text,
        user_agent text,
        clicked_at timestamptz not null default now()
      );

      create index if not exists sponsor_clicks_sponsor_idx on sponsor_clicks (sponsor_id, clicked_at desc);

      create index if not exists rebooking_watches_due_idx on rebooking_watches (active, departure_date);
      create index if not exists rebooking_watches_user_idx on rebooking_watches (user_id, created_at desc);

      -- First-party analytics (Dec 19, 2026). Visitor ids arrive
      -- already hashed, IP addresses are never stored, and location
      -- is the coarse city/region/country from Vercel's headers.
      -- Heartbeats (one a minute while a page is visible) are their
      -- own event type so "visitors right now" is real without
      -- inflating pageviews.
      create table if not exists analytics_events (
        id uuid primary key default gen_random_uuid(),
        created_at timestamptz not null default now(),
        event_type text not null,
        path text,
        visitor_hash text,
        session_id text,
        referrer_host text,
        utm_source text,
        utm_medium text,
        utm_campaign text,
        device text,
        browser text,
        os text,
        country text,
        region text,
        city text,
        screen_width int,
        props jsonb not null default '{}'::jsonb
      );

      create index if not exists analytics_events_created_idx on analytics_events (created_at desc);
      create index if not exists analytics_events_type_created_idx on analytics_events (event_type, created_at desc);
      create index if not exists analytics_events_path_created_idx on analytics_events (path, created_at);
    `).then(() => undefined);
    globalForDb.tripsignalSchemaReady = schemaPromise;
    schemaPromise.catch(() => {
      if (globalForDb.tripsignalSchemaReady === schemaPromise) globalForDb.tripsignalSchemaReady = undefined;
    });
  }

  await globalForDb.tripsignalSchemaReady;
}
