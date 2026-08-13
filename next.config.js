/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        // Placeholder hero images (free-license Unsplash) — see lib/domain/trades.ts.
        // Remove once real project photos replace these, per SETUP.md.
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

module.exports = nextConfig;
