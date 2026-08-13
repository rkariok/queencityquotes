import { redirect } from "next/navigation";
import { createAuthServerClient } from "@/lib/supabase/auth-server";
import { LeadCard } from "@/components/buyer/LeadCard";
import { FilterForm } from "@/components/buyer/FilterForm";
import { PaymentMethodCard } from "@/components/buyer/PaymentMethodCard";

export default async function BuyerDashboardPage() {
  const supabase = await createAuthServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/buyers/login");

  const { data: buyer } = await supabase
    .from("buyers")
    .select("*")
    .eq("auth_user_id", user.id)
    .single();
  if (!buyer) redirect("/buyers/signup");

  const { data: leads } = await supabase
    .from("leads")
    .select("id, full_name, phone, email, zip, timeline, trade_details, sold_price_cents, created_at, trades(name)")
    .eq("sold_to_buyer_id", buyer.id)
    .order("created_at", { ascending: false });

  const { data: disputes } = await supabase
    .from("lead_disputes")
    .select("lead_id, status")
    .eq("buyer_id", buyer.id);
  const disputeByLead = new Map((disputes ?? []).map((d: any) => [d.lead_id, d.status]));

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div>
          <p className="text-sm text-gray-500">Credit balance</p>
          <p className="text-2xl font-bold text-gray-900">
            ${((buyer.credit_balance_cents ?? 0) / 100).toFixed(2)}
          </p>
        </div>
        {buyer.free_leads_remaining > 0 && (
          <p className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">
            {buyer.free_leads_remaining} free lead{buyer.free_leads_remaining === 1 ? "" : "s"} left
          </p>
        )}
        {!buyer.license_verified_manually && (
          <p className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800">
            License pending verification
          </p>
        )}
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <FilterForm buyerId={buyer.id} />
        <PaymentMethodCard buyerId={buyer.id} hasPaymentMethod={!!buyer.stripe_payment_method_id} />
      </div>

      <h2 className="mb-3 font-semibold text-gray-900">Your leads</h2>
      <div className="space-y-3">
        {(leads ?? []).length === 0 && (
          <p className="text-sm text-gray-500">No leads yet — check back soon.</p>
        )}
        {(leads ?? []).map((lead: any) => (
          <LeadCard
            key={lead.id}
            buyerId={buyer.id}
            existingDisputeStatus={disputeByLead.get(lead.id) ?? null}
            lead={{ ...lead, trade_name: lead.trades?.name ?? "Lead" }}
          />
        ))}
      </div>
    </main>
  );
}
