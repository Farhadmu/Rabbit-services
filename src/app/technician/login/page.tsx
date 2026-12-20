"use client";

import Image from "next/image";
import { RABBIT_LOGO_ICON } from "@/lib/brand-logo";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Lock, Mail, Wrench } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

export default function TechnicianLoginPage() {
  const router = useRouter();
  const { locale, pick } = useI18n();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/technician/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(
          data.error ||
            (locale === "bn"
              ? "আইডি/ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।"
              : "Invalid technician credentials.")
        );
        return;
      }

      router.push("/technician");
      router.refresh();
    } catch {
      setError(
        locale === "bn"
          ? "লগইন করতে সমস্যা হয়েছে। পরে চেষ্টা করুন।"
          : "Unable to sign in right now."
      );
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#efe9ff] via-[#FAF3E8] to-[#ffe9d6] px-4 py-12 dark:from-[#17122b] dark:via-[#0a0a0c] dark:to-[#1d130a]">
      <div className="w-full max-w-md relative overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-7 shadow-xl shadow-[#7a5ae0]/10 sm:p-9 before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-[#7a5ae0] before:to-[#ffb25e]">
        <div className="flex items-center justify-center gap-2.5">
          <Image
            src={RABBIT_LOGO_ICON}
            alt="Rabbit Service"
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
          />
          <div className="leading-tight">
            <span className="font-display block text-lg font-bold text-[var(--text-primary)]">
              Rabbit
            </span>
            <span className="block text-[10px] font-semibold tracking-[0.2em] text-[var(--text-muted)] uppercase">
              TECHNICIAN PORTAL
            </span>
          </div>
        </div>

        <div className="mt-5 text-center">
          <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            {pick({ bn: "টেকনিশিয়ান লগইন", en: "Technician Sign In" })}
          </h1>
          <p className="mt-1.5 text-xs text-[var(--text-muted)]">
            {pick({
              bn: "আপনার কাজ, শিডিউল ও প্রোফাইল ম্যানেজ করতে লগইন করুন",
              en: "Sign in to manage your jobs, schedule, and profile",
            })}
          </p>
        </div>


        {error && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="tech-id"
              className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]"
            >
              {pick({ bn: "ইমেইল, ফোন বা টেকনিশিয়ান আইডি", en: "Email, Phone, or Technician ID" })}
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                id="tech-id"
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="TECH-101 / email / phone"
                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="tech-password"
              className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]"
            >
              {pick({ bn: "পাসওয়ার্ড", en: "Password" })}
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                id="tech-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="rabbit-btn w-full justify-center py-3 text-sm disabled:opacity-60"
          >
            <Wrench className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
            <span>
              {loading
                ? pick({ bn: "লগইন হচ্ছে...", en: "Signing in..." })
                : pick({ bn: "পোর্টালে প্রবেশ করুন", en: "Sign In to Portal" })}
            </span>
          </button>
        </form>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-color)] pt-4 text-xs">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[#7a5ae0]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{pick({ bn: "হোম পেজ", en: "Home" })}</span>
          </Link>
          <Link
            href="/technician/apply"
            className="font-semibold text-[#7a5ae0] hover:underline dark:text-violet-300"
          >
            {pick({ bn: "নতুন টেকনিশিয়ান? আবেদন করুন", en: "Become a Technician →" })}
          </Link>
        </div>
      </div>
    </div>
  );
}
