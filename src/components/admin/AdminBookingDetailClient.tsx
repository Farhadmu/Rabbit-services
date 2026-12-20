"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, Save } from "lucide-react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getServiceBySlug } from "@/config/services";
import { useI18n } from "@/lib/i18n/context";
import {
  BOOKING_STATUSES,
  type AdminBookingView,
  type BookingStatus,
  type BookingTimelineEvent,
} from "@/types/booking";

export function AdminBookingDetailClient({
  booking,
  timeline,
}: {
  booking: AdminBookingView;
  timeline: BookingTimelineEvent[];
}) {
  const router = useRouter();
  const { locale, t } = useI18n();
  const [status, setStatus] = useState<BookingStatus>(booking.status);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const srv = getServiceBySlug(booking.service_slug);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      const res = await fetch(
        `/api/admin/bookings/${encodeURIComponent(booking.booking_id)}/status`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status,
            customer_visible_message: note.trim() || undefined,
          }),
        }
      );

      if (!res.ok) {
        const err = await res.json();
        setFeedback({ type: "err", text: err.error || t.admin.statusUpdateFailed });
        return;
      }

      setNote("");
      setFeedback({ type: "ok", text: t.admin.statusUpdatedOk });
      router.refresh();
    } catch {
      setFeedback({ type: "err", text: t.admin.networkError });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--bg-subtle)] text-[#7a5ae0] dark:text-violet-300">
            <ServiceIcon name={srv?.iconName || "Wrench"} className="h-6 w-6" />
          </div>
          <div>
            <Link
              href="/admin/bookings"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7a5ae0] hover:underline dark:text-violet-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.admin.backToList}</span>
            </Link>
            <h1 className="font-display mt-0.5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
              {booking.booking_id} — {booking.service_name}
            </h1>
          </div>
        </div>
        <StatusBadge status={booking.status} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Details */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-xs">
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              {t.admin.customerInfo}
            </h2>
            <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div className="rounded-xl bg-[var(--bg-page)] p-3.5">
                <dt className="text-xs text-[var(--text-muted)]">{t.admin.fieldName}</dt>
                <dd className="mt-0.5 font-semibold text-[var(--text-primary)]">
                  {booking.customer_name}
                </dd>
              </div>
              <div className="rounded-xl bg-[var(--bg-page)] p-3.5">
                <dt className="text-xs text-[var(--text-muted)]">{t.admin.fieldPhone}</dt>
                <dd className="mt-0.5 font-semibold text-[var(--text-primary)]">{booking.phone}</dd>
              </div>
              {booking.email && (
                <div className="rounded-xl bg-[var(--bg-page)] p-3.5">
                  <dt className="text-xs text-[var(--text-muted)]">{t.admin.fieldEmail}</dt>
                  <dd className="mt-0.5 font-semibold text-[var(--text-primary)]">
                    {booking.email}
                  </dd>
                </div>
              )}
              {booking.property_type && (
                <div className="rounded-xl bg-[var(--bg-page)] p-3.5">
                  <dt className="text-xs text-[var(--text-muted)]">{t.admin.fieldPropertyType}</dt>
                  <dd className="mt-0.5 font-semibold text-[var(--text-primary)]">
                    {booking.property_type}
                  </dd>
                </div>
              )}
              <div className="rounded-xl bg-[var(--bg-page)] p-3.5 sm:col-span-2">
                <dt className="text-xs text-[var(--text-muted)]">{t.admin.fieldAddress}</dt>
                <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                  {booking.property_address}
                </dd>
              </div>
              <div className="rounded-xl bg-[var(--bg-page)] p-3.5 sm:col-span-2">
                <dt className="text-xs text-[var(--text-muted)]">{t.admin.fieldSchedule}</dt>
                <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                  {booking.preferred_schedule}
                </dd>
              </div>
              <div className="rounded-xl bg-[var(--bg-page)] p-3.5 sm:col-span-2">
                <dt className="text-xs text-[var(--text-muted)]">{t.admin.fieldIssue}</dt>
                <dd className="mt-1 text-sm text-[var(--text-primary)]">
                  {booking.issue_description}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-xs">
            <h2 className="font-display mb-4 text-base font-bold text-[var(--text-primary)]">
              {t.admin.timelineHistory}
            </h2>
            <ol className="space-y-4 border-l-2 border-[#7a5ae0]/30 pl-5">
              {timeline.map((evt) => (
                <li key={evt.event_id} className="relative">
                  <span className="absolute -left-[27px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#7a5ae0] text-white">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={evt.status} />
                    <span className="text-xs text-[var(--text-muted)]">
                      {new Date(evt.event_timestamp).toLocaleString(
                        locale === "bn" ? "bn-BD" : "en-US"
                      )}{" "}
                      • {evt.actor_id}
                    </span>
                  </div>
                  {evt.customer_visible_message && (
                    <p className="mt-1 text-sm text-[var(--text-primary)]">
                      {evt.customer_visible_message}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Status Update Form */}
        <div className="lg:col-span-5">
          <form
            onSubmit={handleSave}
            className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-xs"
          >
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              {t.admin.updateStatus}
            </h2>

            {feedback && (
              <div
                role="status"
                className={`mt-4 rounded-xl px-4 py-3 text-xs font-medium ${
                  feedback.type === "ok"
                    ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
                    : "bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
                }`}
              >
                {feedback.text}
              </div>
            )}

            <div className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="status-select"
                  className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                >
                  {t.admin.fieldStatus}
                </label>
                <select
                  id="status-select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as BookingStatus)}
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-2.5 text-sm text-[var(--text-primary)]"
                >
                  {BOOKING_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {t.statuses[s]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="status-note"
                  className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
                >
                  {t.admin.fieldCustomerNote}
                </label>
                <textarea
                  id="status-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={t.admin.statusNotePlaceholder}
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-2.5 text-sm text-[var(--text-primary)]"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="rabbit-btn w-full text-sm disabled:opacity-60"
              >
                <Save className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
                <span>{saving ? t.common.loading : t.admin.saveStatus}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
