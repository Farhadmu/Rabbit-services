"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { CheckCircle2, Lock, Search } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { normalizeBdPhone, toEnglishDigits } from "@/lib/phone";
import { useI18n } from "@/lib/i18n/context";
import type { PublicBookingTrackingView } from "@/types/booking";

function TrackBookingContent() {
  const searchParams = useSearchParams();
  const { locale, t } = useI18n();
  const urlId = searchParams.get("id") || "";

  const [bookingId, setBookingId] = useState(urlId);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PublicBookingTrackingView | null>(null);

  useEffect(() => {
    if (urlId) setBookingId(urlId);
  }, [urlId]);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);

    try {
      const res = await fetch("/api/bookings/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          booking_id: toEnglishDigits(bookingId).trim().toUpperCase(),
          phone: normalizeBdPhone(phone),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || t.tracking.notFoundError);
        return;
      }
      setResult(data as PublicBookingTrackingView);
    } catch {
      setError(t.tracking.notFoundError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
          {t.tracking.eyebrow}
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          {t.tracking.title}
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--text-muted)]">
          {t.tracking.subtitle}
        </p>
      </div>

      {/* Lookup Form */}
      <form
        onSubmit={handleTrack}
        className="mt-8 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-md sm:p-7"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-5">
            <label
              htmlFor="track-booking-id"
              className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]"
            >
              {t.tracking.bookingIdLabel} *
            </label>
            <input
              id="track-booking-id"
              type="text"
              required
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              placeholder={t.tracking.bookingIdPlaceholder}
              className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-3 text-sm uppercase text-[var(--text-primary)]"
            />
          </div>

          <div className="sm:col-span-5">
            <label
              htmlFor="track-phone"
              className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]"
            >
              {t.tracking.phoneLabel} *
            </label>
            <input
              id="track-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t.tracking.phonePlaceholder}
              className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-3 text-sm text-[var(--text-primary)]"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="rabbit-btn w-full !rounded-xl !px-4 !py-3 text-sm disabled:opacity-60"
            >
              <Search className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
              <span>{loading ? t.tracking.searching : t.tracking.searchButton}</span>
            </button>
          </div>
        </div>
      </form>

      {error && (
        <div
          role="alert"
          className="mt-6 rounded-2xl border border-rose-300 bg-rose-50 px-5 py-4 text-sm text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200"
        >
          {error}
        </div>
      )}

      {result && (
        <div className="mt-8 space-y-6 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-color)] pb-5">
            <div>
              <p className="text-xs font-semibold text-[var(--text-muted)]">
                {t.tracking.bookingIdLabel}:{" "}
                <span className="font-bold text-[var(--text-primary)]">{result.booking_id}</span>
              </p>
              <h2 className="font-display mt-1 text-xl font-bold text-[var(--text-primary)]">
                {result.service_name}
              </h2>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                {t.tracking.createdAtLabel}:{" "}
                {new Date(result.created_at).toLocaleString(locale === "bn" ? "bn-BD" : "en-US")}
              </p>
            </div>
            <StatusBadge status={result.status} />
          </div>

          <div>
            <h3 className="font-display mb-4 text-base font-bold text-[var(--text-primary)]">
              {t.tracking.timelineTitle}
            </h3>
            <ol className="space-y-4 border-l-2 border-[#7a5ae0]/30 pl-5">
              {result.timeline.map((evt) => (
                <li key={evt.event_id} className="relative">
                  <span className="absolute -left-[27px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#7a5ae0] text-white">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={evt.status} />
                    <span className="text-xs text-[var(--text-muted)]">
                      {new Date(evt.event_timestamp).toLocaleString(
                        locale === "bn" ? "bn-BD" : "en-US"
                      )}
                    </span>
                  </div>
                  {evt.customer_visible_message && (
                    <p className="mt-1.5 text-sm text-[var(--text-primary)]">
                      {evt.customer_visible_message}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-[var(--bg-subtle)] px-4 py-3 text-xs text-[var(--text-muted)]">
            <Lock className="h-4 w-4 shrink-0 text-[#7a5ae0]" aria-hidden="true" />
            <span>{t.tracking.privacyNote}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TrackBookingPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm">Loading tracker...</div>}>
      <TrackBookingContent />
    </Suspense>
  );
}
