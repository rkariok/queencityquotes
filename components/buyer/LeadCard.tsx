"use client";

import { useState } from "react";
import { submitDisputeAction } from "@/actions/buyerActions";

const DISPUTE_CATEGORIES = [
  { value: "disconnected_contact", label: "Disconnected number/email" },
  { value: "wrong_area", label: "Outside my coverage area" },
  { value: "wrong_trade", label: "Wrong trade" },
  { value: "duplicate", label: "Duplicate of another lead" },
];

export function LeadCard({
  lead,
  buyerId,
  existingDisputeStatus,
}: {
  lead: {
    id: string;
    full_name: string;
    phone: string;
    email: string;
    zip: string;
    timeline: string;
    trade_details: Record<string, string>;
    sold_price_cents: number | null;
    created_at: string;
    trade_name: string;
  };
  buyerId: string;
  existingDisputeStatus: string | null;
}) {
  const [expanded, setExpanded] = useState(false);
  const [disputing, setDisputing] = useState(false);
  const [disputeResult, setDisputeResult] = useState<string | null>(existingDisputeStatus);

  async function handleDispute(category: string) {
    setDisputing(true);
    try {
      const result = await submitDisputeAction({ leadId: lead.id, buyerId, category });
      setDisputeResult(result.status);
    } finally {
      setDisputing(false);
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center justify-between text-left"
      >
        <div>
          <p className="font-semibold text-gray-900">
            {lead.trade_name} — {lead.zip}
          </p>
          <p className="text-sm text-gray-500">{new Date(lead.created_at).toLocaleDateString()}</p>
        </div>
        <p className="font-semibold text-brand-dark">
          {lead.sold_price_cents ? `$${(lead.sold_price_cents / 100).toFixed(0)}` : "Free"}
        </p>
      </button>

      {expanded && (
        <div className="mt-4 space-y-2 border-t border-gray-100 pt-4 text-sm">
          <p>
            <span className="font-medium">{lead.full_name}</span> — {lead.phone} — {lead.email}
          </p>
          <p className="text-gray-600">Timeline: {lead.timeline}</p>
          <p className="text-gray-600">
            {Object.entries(lead.trade_details)
              .map(([k, v]) => `${k}: ${v}`)
              .join(", ")}
          </p>

          <div className="pt-2">
            {disputeResult ? (
              <p className="text-sm text-gray-500">
                Dispute status: <span className="font-medium">{disputeResult}</span>
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {DISPUTE_CATEGORIES.map((c) => (
                  <button
                    key={c.value}
                    disabled={disputing}
                    onClick={() => handleDispute(c.value)}
                    className="rounded-full border border-gray-300 px-3 py-1 text-xs font-medium text-gray-700 hover:border-brand disabled:opacity-40"
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
