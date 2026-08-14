"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createBrowserSupabaseClient } from "@/lib/supabase/browser";
import { createBuyerProfile } from "@/actions/buyerActions";
import { Footer } from "@/components/Footer";

export default function BuyerSignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    licenseNumber: "",
    password: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const supabase = createBrowserSupabaseClient();
      const { data, error: authError } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
      });
      if (authError || !data.user) throw new Error(authError?.message ?? "Signup failed");

      await createBuyerProfile({
        authUserId: data.user.id,
        companyName: form.companyName,
        contactName: form.contactName || undefined,
        email: form.email,
        phone: form.phone || undefined,
        licenseNumber: form.licenseNumber || undefined,
      });

      router.push("/buyers/dashboard");
    } catch (err: any) {
      setError(err.message ?? "Something went wrong");
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-2xl font-bold text-gray-900">Create your account</h1>
      <p className="mt-2 text-sm text-gray-600">
        Your first 2 leads are free. Set your coverage area and budget floor after signup.
      </p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {(
          [
            ["companyName", "Company name", "text", true],
            ["contactName", "Your name", "text", false],
            ["email", "Email", "email", true],
            ["phone", "Phone", "tel", false],
            ["licenseNumber", "NC contractor license number (if applicable)", "text", false],
            ["password", "Password", "password", true],
          ] as const
        ).map(([key, label, type, required]) => (
          <div key={key}>
            <label className="mb-1 block text-sm font-medium text-gray-900">{label}</label>
            <input
              type={type}
              required={required}
              value={(form as any)[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5"
            />
          </div>
        ))}
        {error && <p className="text-sm text-red-600">{error}</p>}
        <p className="text-xs text-gray-500">
          By creating an account, you agree to our{" "}
          <Link href="/terms" className="text-brand">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-brand">
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-brand px-4 py-3 font-semibold text-white disabled:opacity-40"
        >
          {submitting ? "Creating account…" : "Create account"}
        </button>
      </form>
      <p className="mt-4 text-sm text-gray-500">
        Note: your account is created immediately, but leads won't route to you until an operator
        manually verifies your license — usually within one business day.
      </p>
      <Footer />
    </main>
  );
}
