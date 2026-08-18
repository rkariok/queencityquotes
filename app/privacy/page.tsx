import Link from "next/link";
import { SITE_NAME } from "@/app/layout";

export const metadata = {
  title: "Privacy Policy",
};

const LAST_UPDATED = "August 18, 2026";

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 text-gray-700">
      <Link href="/" className="text-sm font-medium text-brand">
        ← Back to {SITE_NAME}
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-gray-900">Privacy Policy</h1>
      <p className="mt-2 text-sm text-gray-500">
        Last updated: {LAST_UPDATED} · Template pending final review by an NC-licensed attorney
      </p>

      <div className="prose prose-gray mt-8 max-w-none space-y-6">
        <section>
          <h2 className="text-xl font-semibold text-gray-900">1. What this covers</h2>
          <p>
            This policy explains what personal information {SITE_NAME} ("we," "us," "our")
            collects through queencityquotes.com (the "Site"), how we use it, who we share it
            with, and how long we keep it. It applies to both Homeowners submitting a project
            request and Contractors creating a Buyer account.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">2. Information we collect</h2>
          <p>
            <strong>From Homeowners submitting a project request:</strong> full name, phone
            number, email address, ZIP code, project details (e.g., fence type, budget range,
            timeline), the page you submitted from, and, for fraud-prevention and consent-record
            purposes, your IP address, browser user agent, and the timestamp of your submission.
            If you arrived via an ad or campaign link, we also record the campaign source.
          </p>
          <p>
            <strong>From Contractors creating a Buyer account:</strong> company name, contact
            name, email, phone number, NC contractor license number (if provided), and your
            account password (stored securely by our authentication provider — we never see or
            store it in plain text). If you add a payment method, your card details are collected
            and stored directly by Stripe, our payment processor — we do not receive or store your
            full card number.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">3. How we use it</h2>
          <p>
            To match a Homeowner's project request with one appropriate, license-checked
            Contractor; to route and bill that lead to the Contractor; to detect duplicate or
            fraudulent submissions; to operate the Contractor dashboard, disputes, and billing; to
            send transactional emails and texts (project confirmations, lead notifications, review
            requests); and to keep a record of TCPA consent for compliance purposes.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">4. Who we share it with</h2>
          <p>
            <strong>Homeowner project details are shared with exactly one matched Contractor</strong>{" "}
            — never sold to multiple competing contractors, and never sold to third-party
            marketing lists. <strong>We do not sell personal information, and we do not share it
            with third parties for cross-context behavioral advertising.</strong>
          </p>
          <p>We also use the following service providers, each of whom processes data on our behalf:</p>
          <ul className="list-disc pl-6">
            <li>
              <strong>Supabase</strong> — hosts our database and Contractor account
              authentication.
            </li>
            <li>
              <strong>Resend</strong> — delivers transactional emails (lead notifications, review
              requests).
            </li>
            <li>
              <strong>Twilio</strong> — delivers transactional SMS, once configured.
            </li>
            <li>
              <strong>Stripe</strong> — processes Contractor payments for leads. Stripe collects
              and stores payment details directly; we do not store full card numbers.
            </li>
            <li>
              <strong>Vercel</strong> — hosts the Site, and provides cookieless, aggregate web
              analytics (page-level traffic counts — not tied to your identity) via Vercel Web
              Analytics.
            </li>
          </ul>
          <p>
            We may also disclose information if required by law, subpoena, or to protect the
            rights, property, or safety of {SITE_NAME}, our users, or the public.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">5. How long we keep it</h2>
          <p>
            We automatically remove personally identifying fields (name, phone, email, IP address,
            and consent tracking details) from a project request:
          </p>
          <ul className="list-disc pl-6">
            <li>90 days after submission, if the request was not qualified or not routed to a Contractor; or</li>
            <li>approximately 18 months after submission, if it was routed and sold to a Contractor.</li>
          </ul>
          <p>
            Aggregate, non-identifying data (e.g., trade, ZIP-level area, budget band) may be
            retained after that point for analytics. Contractor account data is retained for as
            long as the account is active, and for a reasonable period after closure for
            accounting and legal-compliance purposes.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">6. Your choices</h2>
          <p>
            You can ask us to access, correct, or delete the personal information we hold about
            you, or to stop contacting you, by emailing{" "}
            <a href="mailto:privacy@queencityquotes.com" className="text-brand">
              privacy@queencityquotes.com
            </a>
            . Homeowners can also opt out of further contact directly with the Contractor they
            were matched with. We will respond within a reasonable time. Some information may be
            retained where we have a legal obligation or legitimate business need to do so (for
            example, a completed transaction's billing record).
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">7. Cookies and tracking</h2>
          <p>
            We do not use advertising cookies or third-party tracking pixels. We use Vercel Web
            Analytics, a cookieless analytics tool that reports aggregate page-visit counts and
            cannot be used to identify or track you individually. If you arrive via a marketing
            link, we capture standard campaign-attribution parameters (UTM parameters) in the URL
            as part of your project request, for our own reporting only.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">8. Security</h2>
          <p>
            We use industry-standard safeguards — including database-level access controls that
            restrict who and what can read or write your data — to protect the information we
            hold. No method of transmission or storage is perfectly secure, and we cannot
            guarantee absolute security.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">9. Children</h2>
          <p>The Site is not directed to, and we do not knowingly collect information from, anyone under 18.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">10. Changes to this policy</h2>
          <p>
            We may update this policy from time to time. Material changes will be reflected by
            updating the "Last updated" date above.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">11. Contact</h2>
          <p>
            Questions about this policy, or a request regarding your data? Email{" "}
            <a href="mailto:privacy@queencityquotes.com" className="text-brand">
              privacy@queencityquotes.com
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
