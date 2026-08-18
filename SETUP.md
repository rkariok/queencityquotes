# Setup — Manual & External Prerequisites

This codebase is fully built per the approved plan, but it cannot go live on
its own. Everything below requires *your* identity, signature, or an account
only you can create — none of it can be done by an AI agent. This is the
checklist, in the order the plan's build sequence recommends.

## 1. Domain + brand name — DONE

Brand: **Queen City Quotes**. Domain: **queencityquotes.com**, purchased.
Codebase updated to match: `SITE_NAME` in `app/layout.tsx`, `BASE_URL` in
`app/sitemap.ts`/`app/robots.ts`, and the Resend from-address default.

**Still open from this step:**
- **Google Business Profile verification — parked, not started.** Attempted
  and deliberately paused: verification requires either a business video
  (showing a physical location/equipment we don't have) or a live-mode
  Stripe-style identity step, neither of which fit a home-based, pre-LLC
  operator. Revisit once the LLC exists and there's a cleaner path to verify.
- **Domain connected to Vercel** — DONE. `queencityquotes.com` is live in
  production (git-linked, auto-deploys on push to `main`).
- **Phone number** — the `tel:` placeholder was removed rather than
  replaced. The site currently runs form-only (no phone CTA) while it's in
  a passive/no-active-promotion phase; revisit once ready to field real
  calls.
- The Supabase project is still internally named `piedmont-leads` — cosmetic
  only, doesn't affect anything functional, rename later if you want.

## 2. NC LLC + EIN + business bank account

Not a technical requirement (Stripe accepts sole proprietors) but a real
liability shield: TCPA carries $500–1,500 statutory damages *per violation*,
and without an entity that exposure attaches to you personally. Do this
before the first real lead is captured, not after.

## 3. ToS + Privacy Policy — DONE (template, needs attorney review)

Legally required before collecting any real PII or processing any payment
— not best practice, a hard floor (FTC Act Section 5). Live at `/terms` and
`/privacy`, linked from the site footer and the lead-form/buyer-signup
consent checkboxes. **Still a template** — has not been reviewed by an
attorney licensed in NC yet; budget ~$300–600 for a light review before
relying on it beyond the current low-volume pilot. `privacy@` and
`support@queencityquotes.com`, referenced in both documents, are not yet
live inboxes — set those up (e.g. Google Workspace, or forward the domain's
inbound mail) before real traffic arrives.

## 4. Stripe account — sandbox done, live activation still pending the LLC

Sandbox/test-mode account created ("Queen City Quotes sandbox"), with a
webhook endpoint already configured against
`https://queencityquotes.com/api/webhooks/stripe` subscribed to the 5 events
below. Test-mode `STRIPE_PUBLISHABLE_KEY`/`STRIPE_SECRET_KEY`/
`STRIPE_WEBHOOK_SECRET` still need to be added to Vercel's env vars if you
want to test-charge locally — not done yet since no real payment flow is
being exercised during the current passive-SEO-test phase. Live activation
(entering your SSN/bank details) was deliberately deferred until the LLC
exists, per the liability discussion in step 2.

1. Create the account at stripe.com, using your LLC's EIN.
2. Get your **secret key**, **publishable key** from the dashboard.
3. Set up a webhook endpoint pointing at
   `https://<your-domain>/api/webhooks/stripe`, subscribed to at minimum:
   `payment_intent.succeeded`, `payment_intent.payment_failed`,
   `charge.dispute.created`, `charge.dispute.closed`,
   `payment_method.detached`. Copy the **signing secret** it gives you.
4. Fill in `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY`,
   `STRIPE_WEBHOOK_SECRET` in your env vars.
5. The buyer dashboard's "Add payment method" button currently just starts a
   SetupIntent — swap `components/buyer/PaymentMethodCard.tsx`'s placeholder
   for a real `@stripe/react-stripe-js` `<Elements>`/`<PaymentElement>` once
   `STRIPE_PUBLISHABLE_KEY` is set (the plumbing is wired, the card-entry UI
   is the one piece intentionally stubbed since it needs a real key to test).

## 5. Twilio account + A2P 10DLC registration — account exists, blocked on a phone number

**Start this early — it has a 1-2 week carrier-approval lead time, and until
it's approved, every SMS send fails (Twilio error 30034), not just degrades.**

Trial account created. Buying a trial phone number hit a wall: Twilio's
current console requires a Compliance Profile (personal identity
info — name/email/phone, no SSN at this tier) before a trial account can
purchase a number at all. Parked for the same reason as GBP/Stripe-live —
not worth the friction during the passive-SEO-test phase. Revisit once
there's real traffic to justify SMS notifications.

1. Create a Twilio account, buy a phone number.
2. Register an A2P 10DLC **Brand** (your LLC) and **Campaign** in the Twilio
   console. Register **two separate campaigns**: one for buyer-notification
   SMS, one for any homeowner-facing SMS (review requests) — they need
   distinct consent language.
3. Fill in `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER`.

## 6. Resend account + domain verification

1. Create a Resend account, add and verify your domain (SPF/DKIM/DMARC
   records at your DNS provider) — without this, lead-delivery emails land
   in spam, which defeats the point of instant delivery.
2. Fill in `RESEND_API_KEY`, `RESEND_FROM_EMAIL`.

## 7. Manual NC contractor-license verification

Before any buyer's `buyer_filters` go active (they self-serve signup, but
`buyers.license_verified_manually` defaults `false` and the routing engine
refuses to route to an unverified buyer — see `lib/routing/route.ts`):

1. Look up their license number at the NC Licensing Board for General
   Contractors (NCLBGC) public search — free, ~5 minutes per buyer.
2. If valid, run in the Supabase SQL editor (or build a tiny internal admin
   page later):
   ```sql
   update buyers set license_verified_manually = true, license_verified_at = now()
   where id = '<buyer-id>';
   ```

This is deliberately a manual gate for the pilot, not deferred — the plan's
legal-audit finding was that routing to a knowingly-unverified buyer on a
$30k+ job (decks/patios routinely cross NC's licensing threshold) creates
real negligent-referral exposure.

## 8. Vercel Cron secret

Generate any random string, set it as `CRON_SECRET` in both your `.env.local`
and your Vercel project's environment variables. The three scheduled jobs
(`/api/cron/purge-pii`, `/api/cron/retry-unsold-leads`,
`/api/cron/review-requests`, wired up in `vercel.json`) fail closed (401)
without it.

## 9. Insurance (before exceeding ~20-50 buyers)

Tech E&O + cyber liability specifically — a generic BOP/general-liability
policy doesn't cover data-breach or professional-referral-failure exposure
for a business whose product is PII. Not blocking for the initial pilot, but
don't scale past a handful of buyers without it.

## 10. Deploy

1. `npm install`
2. Fill in `.env.local` from `.env.local.example` with everything above.
3. `npm run typecheck && npm run build` locally to confirm it builds.
4. Deploy to Vercel (the Vercel MCP tools are already connected — `vercel
   deploy` or via the MCP `deploy_to_vercel` tool), setting the same env
   vars in the Vercel project settings.
5. **Before pointing any real traffic at it:** run one real end-to-end test
   per trade through the live URL — submit a real lead, confirm it routes
   (or correctly reports `no_buyer_matched` if no buyer is set up yet),
   confirm email/SMS delivery, confirm a Stripe test-mode charge succeeds.
   Only then switch Stripe/Twilio from test to live keys.

## What's already done (no action needed)

- Next.js app scaffolded, Supabase schema applied to a dedicated project
  (`piedmont-leads`, $10/month), RLS policies + a security-advisor pass
  (the routing functions were initially exposed to unauthenticated callers
  via PostgREST RPC — found and fixed).
- Qualification engine, routing/billing engine (with the atomic race-condition
  fix), dispute engine, Stripe webhook handler, all 3 scheduled jobs.
- 3 homeowner landing pages + the `/for-contractors` buyer-acquisition page,
  both per the researched UI/UX spec (3-step wizard, tap-select fields,
  contact info last).
- Buyer self-serve portal: signup, login, dashboard (lead inbox, filter
  management, dispute buttons, credit balance).
- Seed data: 3 trades, budget bands/pricing, Charlotte NC exurb-ring served
  areas (verify/expand these ZIPs once you know exactly where your first
  buyers operate — the seed list is a reasonable starting point, not a
  survey).
- 5 town-specific fencing landing pages (`/fencing/fort-mill`, `/concord`,
  `/huntersville`, `/matthews`, `/waxhaw`), each with a genuinely distinct
  local blurb (not a templated city-name swap — see `lib/domain/towns.ts`)
  and a pre-filled ZIP field, cross-linked to each other and the main
  `/fencing` page. Deliberately scoped to fencing only and 5 real towns, not
  a mass-produced page set — see the conversation for why (Google's "scaled
  content abuse" policy specifically targets thin, near-identical pages on
  low-authority domains). `sitemap.ts`/`robots.ts` list all pages.

## What's real but placeholder — swap before launch

- **GBP review link**: `GBP_REVIEW_URL` in
  `app/api/cron/review-requests/route.ts` — a fake placeholder URL until you
  have a real Google Business Profile.
- **Hero images**: one per trade in `lib/domain/trades.ts` (`heroImage`), currently
  free-license Unsplash stock photos (category-accurate, no stock-model people,
  confirmed non-paid — `images.unsplash.com` domain, not `plus.unsplash.com`).
  Per the research this was chosen from: stock is an accepted stopgap for a
  brand-new operator, but should be replaced with real Charlotte-area project
  photos — starting with real before/after shots, the single highest-leverage
  swap — as soon as jobs are completed. Don't add fabricated testimonials or
  customer photos in the meantime; that's a bigger trust risk than having none.
