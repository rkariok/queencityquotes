const TRADE_LABELS: Record<string, string> = {
  fencing: "fencing",
  "decks-patios": "deck/patio",
  flooring: "flooring",
};

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ trade?: string }>;
}) {
  const params = await searchParams;
  const tradeLabel = TRADE_LABELS[params.trade ?? ""] ?? "project";

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">You're all set!</h1>
        <p className="mt-4 text-gray-600">
          A local pro will call or text you within 24 hours about your {tradeLabel} project.
        </p>
        <a href="/" className="mt-6 inline-block font-semibold text-brand">
          Back to home
        </a>
      </div>
    </main>
  );
}
