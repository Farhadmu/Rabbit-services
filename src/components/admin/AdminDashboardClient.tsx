"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Layers,
  Loader2,
  MoreHorizontal,
} from "lucide-react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getServiceBySlug } from "@/config/services";
import { useI18n } from "@/lib/i18n/context";
import type { AdminBookingView, BookingStatus } from "@/types/booking";

const STATUS_PROGRESS: Record<BookingStatus, { pct: number; color: string }> = {
  Pending: { pct: 20, color: "bg-amber-400" },
  Reviewed: { pct: 40, color: "bg-sky-400" },
  Approved: { pct: 60, color: "bg-indigo-500" },
  "In Progress": { pct: 80, color: "bg-[#7a5ae0]" },
  Completed: { pct: 100, color: "bg-emerald-500" },
  Cancelled: { pct: 100, color: "bg-rose-400" },
};

export function AdminDashboardClient({ bookings }: { bookings: AdminBookingView[] }) {
  const { locale, t, pick } = useI18n();
  const [tab, setTab] = useState<"all" | "pending" | "active" | "completed">("all");

  const total = bookings.length;
  const pending = bookings.filter((b) => b.status === "Pending" || b.status === "Reviewed").length;
  const active = bookings.filter((b) => b.status === "Approved" || b.status === "In Progress").length;
  const completed = bookings.filter((b) => b.status === "Completed").length;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const filtered = useMemo(() => {
    const list = bookings.filter((b) => {
      if (tab === "pending") return b.status === "Pending" || b.status === "Reviewed";
      if (tab === "active") return b.status === "Approved" || b.status === "In Progress";
      if (tab === "completed") return b.status === "Completed";
      return true;
    });
    return list.slice(0, 9);
  }, [bookings, tab]);

  const metricCards = [
    {
      label: t.admin.totalBookings,
      value: total,
      sub: `${completionRate}% ${pick({ bn: "সম্পন্ন হার", en: "completion rate" })}`,
      icon: Layers,
    },
    {
      label: t.admin.pendingCount,
      value: pending,
      sub: pick({ bn: "পর্যালোচনা অপেক্ষমান", en: "Awaiting review" }),
      icon: Clock,
    },
    {
      label: t.admin.activeCount,
      value: active,
      sub: pick({ bn: "অনুমোদিত ও চলমান", en: "Approved & active" }),
      icon: Loader2,
    },
    {
      label: t.admin.completedCount,
      value: completed,
      sub: pick({ bn: "সফলভাবে সম্পন্ন", en: "Successfully finished" }),
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="space-y-6">
      {/* 4 Pillio-style Top Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metricCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs transition hover:shadow-md"
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7a5ae0] to-[#ffb25e]" aria-hidden="true" />
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-2 font-medium">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#7a5ae0]/12 text-[#7a5ae0] dark:bg-violet-500/20 dark:text-violet-300">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {card.label}
                </span>
                <MoreHorizontal className="h-4 w-4 opacity-50" aria-hidden="true" />
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-2">
                <span className="font-display text-3xl font-bold text-[var(--text-primary)]">
                  {card.value}
                </span>
                <span className="text-[11px] font-medium text-[var(--text-muted)]">{card.sub}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter Tabs + Action Bar */}
      <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs sm:p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: pick({ bn: "সকল বুকিং", en: "All" }) },
                { id: "pending", label: t.admin.pendingCount },
                { id: "active", label: t.admin.activeCount },
                { id: "completed", label: t.admin.completedCount },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  tab === item.id
                    ? "bg-[var(--bg-subtle)] text-[#7a5ae0] ring-1 ring-[#7a5ae0]/30 dark:text-violet-300"
                    : "text-[var(--text-muted)] hover:bg-[var(--bg-page)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <Link href="/booking" className="rabbit-btn !py-2 !px-4 !text-xs">
            <CalendarPlus className="rabbit-btn-icon h-3.5 w-3.5" aria-hidden="true" />
            <span>{pick({ bn: "+ নতুন বুকিং", en: "+ New Booking" })}</span>
          </Link>
        </div>

        {/* Service Booking Cards Grid (Pillio-inspired) */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--border-color)] py-14 text-center">
            <p className="text-sm text-[var(--text-muted)]">{t.common.noResults}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((b) => {
              const srv = getServiceBySlug(b.service_slug);
              const progress = STATUS_PROGRESS[b.status] || STATUS_PROGRESS.Pending;
              return (
                <article
                  key={b.booking_id}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7a5ae0]/40 hover:shadow-md"
                >
                  <div>
                    {/* Top: Service Icon + Name + Status */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-surface)] text-[#7a5ae0] shadow-xs dark:text-violet-300">
                          <ServiceIcon name={srv?.iconName || "Wrench"} className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-bold text-[var(--text-primary)]">
                            {b.service_name}
                          </h3>
                          <p className="font-mono text-[11px] font-semibold text-[var(--text-muted)]">
                            {b.booking_id}{b.property_type ? ` • ${b.property_type}` : ""}
                          </p>
                        </div>
                      </div>
                      <StatusBadge status={b.status} />
                    </div>

                    {/* Visual Progress Bar */}
                    <div className="mt-4">
                      <div className="mb-1.5 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                        <span>{pick({ bn: "অগ্রগতি", en: "Workflow" })}</span>
                        <span className="font-semibold text-[var(--text-primary)]">
                          {progress.pct}%
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--border-color)]/60">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${progress.color}`}
                          style={{ width: `${progress.pct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Bottom Meta + Quick Action Arrow */}
                  <div className="mt-5 flex items-end justify-between gap-2 border-t border-[var(--border-color)] pt-3.5">
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="block text-[10px] text-[var(--text-muted)]">Customer</span>
                        <span className="block truncate font-semibold text-[var(--text-primary)]">
                          {b.customer_name}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-[var(--text-muted)]">Schedule</span>
                        <span className="block truncate font-semibold text-[var(--text-primary)]">
                          {b.preferred_schedule ||
                            new Date(b.created_at).toLocaleDateString(
                              locale === "bn" ? "bn-BD" : "en-US"
                            )}
                        </span>
                      </div>
                    </div>

                    <Link
                      href={`/admin/bookings/${encodeURIComponent(b.booking_id)}`}
                      aria-label={`Open ${b.booking_id}`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors group-hover:border-[#7a5ae0] group-hover:bg-[#7a5ae0] group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
