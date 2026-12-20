"use client";

import Image from "next/image";
import { RABBIT_LOGO_ICON } from "@/lib/brand-logo";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useEffect, useState } from "react";
import { Lock, Mail, ShieldCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

export default function AdminLoginPage() {
  const router = useRouter();
  const { locale, t } = useI18n();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [setupDone, setSetupDone] = useState<boolean | null>(null);
  useEffect(() => {
    fetch("/api/admin/setup-status")
      .then((r) => r.json())
      .then((d) => setSetupDone(Boolean(d.configured)))
      .catch(() => setSetupDone(null));
    const params = new URLSearchParams(window.location.search);
    const errParam = params.get("error");
    if (errParam === "Configuration") {
      setError("Admin setup এখনো সম্পূর্ণ হয়নি। নিচের নির্দেশনা দেখুন।");
    } else if (errParam) {
      setError(
        locale === "bn"
          ? "ইমেইল বা পাসওয়ার্ড সঠিক নয়, অথবা অ্যাকাউন্ট অনুমোদিত নয়।"
          : "Invalid credentials or unauthorized admin account."
      );
    }
  }, [locale]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await signIn("credentials", {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (!res || res.error) {
        setError(
          locale === "bn"
            ? "ইমেইল বা পাসওয়ার্ড সঠিক নয়, অথবা অ্যাকাউন্ট অনুমোদিত নয়।"
            : "Invalid credentials or unauthorized admin account."
        );
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError(
        locale === "bn"
          ? "লগইন করতে সমস্যা হয়েছে। অনুগ্রহ করে পরে চেষ্টা করুন।"
          : "Unable to sign in right now."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#efe9ff] via-[#FAF3E8] to-[#ffe9d6] px-4 py-12 dark:from-[#17122b] dark:via-[#0a0a0c] dark:to-[#1d130a]">
      <div className="w-full max-w-md relative overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-7 shadow-xl shadow-[#7a5ae0]/10 sm:p-9 before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-[#7a5ae0] before:to-[#ffb25e]">
        {/* Brand */}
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
              SERVICE
            </span>
          </div>
        </div>

        <div className="mt-5 text-center">
          <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            {t.admin.loginTitle}
          </h1>
          <p className="mt-1.5 text-xs text-[var(--text-muted)]">{t.admin.loginSubtitle}</p>
        </div>

        {setupDone === false && (
          <div role="alert" className="mt-5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
            <strong>Admin setup এখনো সম্পূর্ণ হয়নি।</strong> Vercel-এ AUTH_SECRET, ADMIN_ALLOWED_EMAILS আর ADMIN_PASSWORD_HASH বসানো হয়নি, তাই এখন login করা যাবে না। Admin email আর password ঠিক করে দিলে setup করে দেওয়া হবে।
          </div>
        )}
        {error && (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]"
            >
              {t.admin.emailLabel}
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                aria-hidden="true"
              />
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@rabbitservice.bd"
                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] py-3 pr-4 pl-10 text-sm text-[var(--text-primary)]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]"
            >
              {t.admin.passwordLabel}
            </label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                aria-hidden="true"
              />
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] py-3 pr-4 pl-10 text-sm text-[var(--text-primary)]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="rabbit-btn w-full !py-3.5 text-sm disabled:opacity-60"
          >
            <ShieldCheck className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
            <span>{loading ? t.admin.loggingIn : t.admin.loginButton}</span>
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs font-medium text-[var(--text-muted)] hover:text-[#7a5ae0]">
            ← {t.nav.home}
          </Link>
        </div>
      </div>
    </div>
  );
}
