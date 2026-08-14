import Link from "next/link";
import { SITE_NAME } from "@/app/layout";
import { Footer } from "@/components/Footer";

const TRADES = [
  { slug: "fencing", label: "Fencing", blurb: "Get matched with a licensed fencing pro." },
  { slug: "decks-patios", label: "Decks & Patios", blurb: "Get matched with a licensed deck/patio builder." },
  { slug: "flooring", label: "Flooring", blurb: "Get matched with a licensed flooring installer." },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-8 px-4 py-16 text-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{SITE_NAME}</h1>
          <p className="mt-2 text-gray-600">Exclusive home improvement quotes — Charlotte, NC metro</p>
        </div>
        <div className="grid w-full gap-4 sm:grid-cols-3">
          {TRADES.map((t) => (
            <Link
              key={t.slug}
              href={`/${t.slug}`}
              className="rounded-2xl border border-gray-200 bg-white p-6 text-left shadow-sm transition-shadow hover:shadow-md"
            >
              <h2 className="font-semibold text-gray-900">{t.label}</h2>
              <p className="mt-1 text-sm text-gray-600">{t.blurb}</p>
            </Link>
          ))}
        </div>
        <Link href="/for-contractors" className="text-sm font-medium text-brand">
          Are you a contractor? Get exclusive leads →
        </Link>
      </main>
      <Footer />
    </div>
  );
}
