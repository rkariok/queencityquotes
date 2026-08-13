import type { Metadata } from "next";
import "./globals.css";

// Real brand — domain queencityquotes.com registered.
export const SITE_NAME = "Queen City Quotes";

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} — Exclusive Home Improvement Leads in Charlotte, NC`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Exclusive fencing, decks & patios, and flooring leads for homeowners and contractors in the Charlotte, NC metro.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
