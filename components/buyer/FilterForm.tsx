"use client";

import { useState } from "react";
import { upsertBuyerFilter } from "@/actions/buyerActions";
import { TRADE_SLUGS, BUDGET_BANDS, type TradeSlug } from "@/lib/domain/trades";

export function FilterForm({ buyerId }: { buyerId: string }) {
  const [tradeSlug, setTradeSlug] = useState<TradeSlug>("fencing");
  const [zipInput, setZipInput] = useState("");
  const [minBudgetBandIndex, setMinBudgetBandIndex] = useState(0);
  const [dailyCap, setDailyCap] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSave() {
    setSaving(true);
    setSaved(false);
    const servedZipPrefixes = zipInput
      .split(",")
      .map((z) => z.trim())
      .filter(Boolean);
    await upsertBuyerFilter({
      buyerId,
      tradeSlug,
      servedZipPrefixes,
      minBudgetBandIndex,
      dailyCap: dailyCap ? Number(dailyCap) : null,
    });
    setSaving(false);
    setSaved(true);
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h3 className="font-semibold text-gray-900">Lead preferences</h3>
      <div className="mt-4 space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-900">Trade</label>
          <select
            value={tradeSlug}
            onChange={(e) => setTradeSlug(e.target.value as TradeSlug)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5"
          >
            {TRADE_SLUGS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-900">
            ZIP codes you cover (comma-separated)
          </label>
          <input
            value={zipInput}
            onChange={(e) => setZipInput(e.target.value)}
            placeholder="28105, 28104, 28173"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-900">Minimum project budget</label>
          <select
            value={minBudgetBandIndex}
            onChange={(e) => setMinBudgetBandIndex(Number(e.target.value))}
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5"
          >
            {BUDGET_BANDS[tradeSlug].map((b, i) => (
              <option key={i} value={i}>
                {b.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-900">
            Daily lead cap (optional)
          </label>
          <input
            type="number"
            min={1}
            value={dailyCap}
            onChange={(e) => setDailyCap(e.target.value)}
            placeholder="No limit"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5"
          />
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full rounded-lg bg-brand px-4 py-2.5 font-semibold text-white disabled:opacity-40"
        >
          {saving ? "Saving…" : saved ? "Saved ✓" : "Save preferences"}
        </button>
      </div>
    </div>
  );
}
