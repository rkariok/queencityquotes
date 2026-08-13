-- Piedmont Leads — initial schema
-- Mirrors the approved plan's data model, with the technical-audit fixes applied:
--   * budget_bands is a numeric-ordered table (was a text-comparison bug)
--   * leads.request_id dedupes double form-submits
--   * claim_lead_for_buyer() closes the routing race condition via row locking
--     and reserves the daily_cap slot atomically with the qualification check,
--     not just with buyer ordering (see comments below for why that matters)
--   * stripe_webhook_events gives async Stripe events a durable log
--   * pii_purge_at supports the retention policy from the plan

create extension if not exists "pgcrypto";

create table trades (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  min_budget_cents integer not null,
  priority integer not null default 0,
  created_at timestamptz not null default now()
);

create table budget_bands (
  id uuid primary key default gen_random_uuid(),
  trade_id uuid not null references trades(id) on delete cascade,
  band_label text not null,
  min_value_cents integer not null,
  sort_order integer not null,
  unique (trade_id, sort_order)
);

create table trade_pricing (
  id uuid primary key default gen_random_uuid(),
  trade_id uuid not null references trades(id) on delete cascade,
  budget_band_id uuid not null references budget_bands(id) on delete cascade,
  price_cents integer not null,
  unique (trade_id, budget_band_id)
);

create table served_areas (
  id uuid primary key default gen_random_uuid(),
  trade_id uuid not null references trades(id) on delete cascade,
  zip text not null,
  unique (trade_id, zip)
);

create table buyers (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid not null references auth.users(id) on delete cascade,
  company_name text not null,
  contact_name text,
  email text not null,
  phone text,
  license_number text,
  license_verified_manually boolean not null default false,
  license_verified_at timestamptz,
  stripe_customer_id text,
  stripe_payment_method_id text,
  payment_method_needs_reauth boolean not null default false,
  free_leads_remaining integer not null default 0,
  credit_balance_cents integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
create unique index idx_buyers_auth_user on buyers(auth_user_id);

create table buyer_filters (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid not null references buyers(id) on delete cascade,
  trade_id uuid not null references trades(id) on delete cascade,
  served_zip_prefixes text[] not null default '{}',
  min_budget_band_id uuid not null references budget_bands(id),
  daily_cap integer,
  is_active boolean not null default true,
  last_delivered_at timestamptz,
  unique (buyer_id, trade_id)
);

create table leads (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null unique,
  trade_id uuid not null references trades(id),
  budget_band_id uuid not null references budget_bands(id),
  full_name text not null,
  phone text not null,
  email text not null,
  zip text not null,
  timeline text not null,
  trade_details jsonb not null default '{}',
  score integer not null default 0,
  status text not null default 'pending'
    check (status in ('pending','qualified','rejected_spam','rejected_out_of_area','rejected_invalid_contact','rejected_low_score')),
  rejection_reason text,
  routing_status text not null default 'not_routed'
    check (routing_status in ('not_routed','pending_charge','sold','no_buyer_matched')),
  sold_to_buyer_id uuid references buyers(id),
  sold_price_cents integer,
  stripe_charge_id text,
  stripe_idempotency_key text,
  consent_tcpa boolean not null,
  consent_timestamp timestamptz not null,
  consent_certificate_id uuid not null default gen_random_uuid(),
  consent_ip text,
  consent_user_agent text,
  ip_address text,
  user_agent text,
  honeypot_tripped boolean not null default false,
  source_page text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  pii_purge_at timestamptz,
  created_at timestamptz not null default now()
);
create index idx_leads_trade_status on leads(trade_id, status);
create index idx_leads_created_at on leads(created_at desc);
create index idx_leads_routing_status on leads(routing_status) where routing_status = 'no_buyer_matched';
create index idx_leads_phone_email on leads(phone, email);
-- Note: a hard unique constraint on (phone,email) within a rolling 24h window
-- isn't expressible as a Postgres partial index (now() isn't IMMUTABLE, so it
-- can't appear in an index predicate). Duplicate-submission protection is
-- instead enforced in application logic: leads.request_id dedupes retried
-- form-submits (lib/scoring/qualify.ts), and the dispute engine's "duplicate"
-- category (lib/disputes/resolve.ts) queries this index for same phone+email
-- sold within 24h. This index makes that query fast; it isn't a constraint.

create table lead_disputes (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references leads(id) on delete cascade,
  buyer_id uuid not null references buyers(id),
  category text not null check (category in ('disconnected_contact','wrong_area','wrong_trade','duplicate')),
  submitted_at timestamptz not null default now(),
  window_expires_at timestamptz not null,
  status text not null default 'pending' check (status in ('pending','auto_approved','auto_denied','manual_review')),
  resolution_note text,
  credit_cents integer,
  resolved_at timestamptz
);
create index idx_disputes_buyer on lead_disputes(buyer_id);

create table submission_attempts (
  id uuid primary key default gen_random_uuid(),
  ip_address text not null,
  created_at timestamptz not null default now()
);
create index idx_attempts_ip_time on submission_attempts(ip_address, created_at);

create table stripe_webhook_events (
  id uuid primary key default gen_random_uuid(),
  stripe_event_id text not null unique,
  event_type text not null,
  payload jsonb not null,
  processed_at timestamptz,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Atomic buyer-claim function (fixes the technical audit's race-condition
-- finding). Two near-simultaneous leads for the same buyer/trade must not
-- both succeed past the daily_cap check. Locking buyer_filters FOR UPDATE
-- serializes concurrent claims for the SAME buyer; reserving the slot by
-- writing routing_status='pending_charge' on the lead *inside* the same
-- locked statement (not after, once a Stripe charge succeeds) is what
-- closes the gap — without that, two leads could both pass the cap check
-- before either had actually recorded a sale.
-- ---------------------------------------------------------------------------
create or replace function claim_lead_for_buyer(
  p_lead_id uuid,
  p_buyer_id uuid,
  p_trade_id uuid,
  p_business_tz text default 'America/New_York'
) returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_daily_cap integer;
  v_sold_today integer;
  v_day_start timestamptz;
begin
  perform 1 from buyer_filters
  where buyer_id = p_buyer_id and trade_id = p_trade_id
  for update;

  select daily_cap into v_daily_cap
  from buyer_filters
  where buyer_id = p_buyer_id and trade_id = p_trade_id;

  if v_daily_cap is not null then
    v_day_start := date_trunc('day', now() at time zone p_business_tz) at time zone p_business_tz;
    select count(*) into v_sold_today
    from leads
    where sold_to_buyer_id = p_buyer_id
      and trade_id = p_trade_id
      and routing_status in ('pending_charge','sold')
      and created_at >= v_day_start;

    if v_sold_today >= v_daily_cap then
      return false;
    end if;
  end if;

  update leads
  set sold_to_buyer_id = p_buyer_id,
      routing_status = 'pending_charge'
  where id = p_lead_id and routing_status = 'not_routed';

  if not found then
    return false; -- lead already claimed/routed by a concurrent call
  end if;

  update buyer_filters
  set last_delivered_at = now()
  where buyer_id = p_buyer_id and trade_id = p_trade_id;

  return true;
end;
$$;

-- Releases a reserved-but-unbilled slot (hard decline, SCA failure) so the
-- next candidate buyer can be tried without permanently losing the lead.
create or replace function release_lead_claim(p_lead_id uuid) returns void
language sql
security definer
set search_path = public
as $$
  update leads
  set sold_to_buyer_id = null, routing_status = 'not_routed'
  where id = p_lead_id and routing_status = 'pending_charge';
$$;

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------
alter table trades enable row level security;
alter table budget_bands enable row level security;
alter table trade_pricing enable row level security;
alter table served_areas enable row level security;
alter table buyers enable row level security;
alter table buyer_filters enable row level security;
alter table leads enable row level security;
alter table lead_disputes enable row level security;
alter table submission_attempts enable row level security;
alter table stripe_webhook_events enable row level security;

-- trades/budget_bands/trade_pricing/served_areas: public read (landing pages
-- need trade names + pricing to render), service-role write only.
create policy trades_public_read on trades for select using (true);
create policy budget_bands_public_read on budget_bands for select using (true);
create policy trade_pricing_public_read on trade_pricing for select using (true);
create policy served_areas_public_read on served_areas for select using (true);

-- leads/lead_disputes/submission_attempts/stripe_webhook_events: service-role
-- only, no public policies at all (no policy = no access for anon/authenticated).

-- buyers/buyer_filters: a buyer can read/write only their own row. Both
-- USING (read/existing-row check) and WITH CHECK (new/updated-row check) are
-- set explicitly — the audit flagged that a missing WITH CHECK would let a
-- buyer write rows under another buyer's auth_user_id even with correct read scoping.
create policy buyers_own_row_select on buyers for select using (auth_user_id = auth.uid());
create policy buyers_own_row_update on buyers for update
  using (auth_user_id = auth.uid()) with check (auth_user_id = auth.uid());
create policy buyers_own_row_insert on buyers for insert
  with check (auth_user_id = auth.uid());

create policy buyer_filters_own_select on buyer_filters for select
  using (buyer_id in (select id from buyers where auth_user_id = auth.uid()));
create policy buyer_filters_own_insert on buyer_filters for insert
  with check (buyer_id in (select id from buyers where auth_user_id = auth.uid()));
create policy buyer_filters_own_update on buyer_filters for update
  using (buyer_id in (select id from buyers where auth_user_id = auth.uid()))
  with check (buyer_id in (select id from buyers where auth_user_id = auth.uid()));
