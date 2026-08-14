import Link from "next/link";

// Hardcoded rather than imported from app/layout.tsx: that file exports
// server-only `metadata`, and this component is also used from client
// components (buyer signup/login), which would pull that server export into
// the client bundle and break the build.
const SITE_NAME = "Queen City Quotes";

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white px-4 py-6 text-center text-sm text-gray-500">
      <p>
        © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
      </p>
      <p className="mt-1">
        <Link href="/terms" className="hover:text-gray-700">
          Terms of Service
        </Link>
        <span className="mx-2">·</span>
        <Link href="/privacy" className="hover:text-gray-700">
          Privacy Policy
        </Link>
      </p>
    </footer>
  );
}
