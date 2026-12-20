"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { ArrowUpRight, LayoutGrid, RotateCcw, Search, Table2 } from "lucide-react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getServiceBySlug } from "@/config/services";
import { useI18n } from "@/lib/i18n/context";
import { BOOKING_STATUSES, type AdminBookingView, type BookingStatus } from "@/types/booking";

function AdminBookingsInner({
  bookings,
  pagination,
}: {
  bookings: AdminBookingView[];
  pagination?: { page: number; totalPages: number; total: number };
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlStatus = searchParams.get("status") as BookingStatus | null;
  const urlQuery = searchParams.get("q") || "";

  const { locale, t, pick } = useI18n();
  const [query, setQuery] = useState(urlQuery);
  const [statusFilter, setStatusFilter] = useState<BookingStatus | "all">(
    urlStatus && BOOKING_STATUSES.includes(urlStatus) ? urlStatus : "all"
  );
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");

  useEffect(() => {
    setQuery(urlQuery);
    setStatusFilter(
      urlStatus && BOOKING_STATUSES.includes(urlStatus) ? urlStatus : "all"
    );
  }, [urlStatus, urlQuery]);

  const buildUrl = (next: { page?: number; status?: BookingStatus | "all"; q?: string }) => {
    const params = new URLSearchParams();
    const s = next.status ?? statusFilter;
    const qVal = (next.q ?? query).trim();
    if (s !== "all") params.set("status", s);
    if (qVal) params.set("q", qVal);
    if (next.page && next.page > 1) params.set("page", String(next.page));
    const qs = params.toString();
    return qs ? `/admin/bookings?${qs}` : "/admin/bookings";
  };

  // Sync query input changes to server-side pagination URL (debounced)
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed === urlQuery.trim()) return;
    const timer = setTimeout(() => {
      router.replace(buildUrl({ page: 1, q: trimmed }), { scroll: false });
    }, 300);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const handleStatusFilter = (nextStatus: BookingStatus | "all") => {
    setStatusFilter(nextStatus);
    router.replace(buildUrl({ page: 1, status: nextStatus }), { scroll: false });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bookings.filter((b) => {
      if (statusFilter !== "all" && b.status !== statusFilter) return false;
      if (!q) return true;
      return (
        b.booking_id.toLowerCase().includes(q) ||
        b.customer_name.toLowerCase().includes(q) ||
        b.phone.toLowerCase().includes(q) ||
        b.service_name.toLowerCase().includes(q)
      );
    });
  }, [bookings, query, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            {t.admin.bookingsTitle}
          </h1>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            {filtered.length} {pick({ bn: "টি বুকিং পাওয়া গেছে", en: "bookings shown" })}
          </p>
        </div>

        {/* View Toggle */}
        <div className="inline-flex rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-1">
          <button
            type="button"
            onClick={() => setViewMode("cards")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              viewMode === "cards"
                ? "bg-[var(--bg-subtle)] text-[#7a5ae0] dark:text-violet-300"
                : "text-[var(--text-muted)]"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Cards</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("table")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              viewMode === "table"
                ? "bg-[var(--bg-subtle)] text-[#7a5ae0] dark:text-violet-300"
                : "text-[var(--text-muted)]"
            }`}
          >
            <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Table</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="space-y-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 shadow-xs">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.admin.searchPlaceholder}
            aria-label={t.admin.searchPlaceholder}
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => handleStatusFilter("all")}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              statusFilter === "all"
                ? "bg-[#7a5ae0] text-white"
                : "bg-[var(--bg-page)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            {t.admin.allStatuses}
          </button>
          {BOOKING_STATUSES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => handleStatusFilter(s)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                statusFilter === s
                  ? "bg-[#7a5ae0] text-white"
                  : "bg-[var(--bg-page)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {t.statuses[s]}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[var(--border-color)] bg-[var(--bg-surface)] p-12 text-center">
          <p className="text-sm text-[var(--text-muted)]">{t.common.noResults}</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setStatusFilter("all");
              router.replace("/admin/bookings", { scroll: false });
            }}
            className="rabbit-btn mt-4 !text-xs"
          >
            <RotateCcw className="rabbit-btn-icon h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.common.resetFilters}</span>
          </button>
        </div>
      ) : viewMode === "cards" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((b) => {
            const srv = getServiceBySlug(b.service_slug);
            return (
              <article
                key={b.booking_id}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#7a5ae0]/40 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[#7a5ae0] dark:text-violet-300">
                        <ServiceIcon name={srv?.iconName || "Wrench"} className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="truncate text-sm font-bold text-[var(--text-primary)]">
                          {b.service_name}
                        </h2>
                        <p className="font-mono text-[11px] font-semibold text-[var(--text-muted)]">
                          {b.booking_id}
                        </p>
                      </div>
                    </div>
                    <StatusBadge status={b.status} />
                  </div>

                  <p className="mt-3 line-clamp-2 text-xs text-[var(--text-muted)]">
                    {b.property_address}
                  </p>
                </div>

                <div className="mt-4 flex items-end justify-between gap-2 border-t border-[var(--border-color)] pt-3.5">
                  <div className="text-xs">
                    <p className="font-semibold text-[var(--text-primary)]">{b.customer_name}</p>
                    <p className="text-[11px] text-[var(--text-muted)]">{b.phone}</p>
                  </div>
                  <Link
                    href={`/admin/bookings/${encodeURIComponent(b.booking_id)}`}
                    aria-label={`Open ${b.booking_id}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors group-hover:border-[#7a5ae0] group-hover:bg-[#7a5ae0] group-hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border-color)] text-xs text-[var(--text-muted)]">
                <th className="pb-3 pr-4">Booking ID</th>
                <th className="pb-3 pr-4">Service</th>
                <th className="pb-3 pr-4">Customer</th>
                <th className="pb-3 pr-4">Phone</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 pr-4">Created</th>
                <th className="pb-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)]">
              {filtered.map((b) => (
                <tr key={b.booking_id} className="hover:bg-[var(--bg-subtle)]/40">
                  <td className="py-3 pr-4 font-mono text-xs font-bold text-[#7a5ae0] dark:text-violet-300">
                    {b.booking_id}
                  </td>
                  <td className="py-3 pr-4 font-medium text-[var(--text-primary)]">
                    {b.service_name}
                  </td>
                  <td className="py-3 pr-4 text-xs text-[var(--text-primary)]">
                    {b.customer_name}
                  </td>
                  <td className="py-3 pr-4 text-xs text-[var(--text-muted)]">{b.phone}</td>
                  <td className="py-3 pr-4">
                    <StatusBadge status={b.status} />
                  </td>
                  <td className="py-3 pr-4 text-xs text-[var(--text-muted)]">
                    {new Date(b.created_at).toLocaleDateString(locale === "bn" ? "bn-BD" : "en-US")}
                  </td>
                  <td className="py-3 text-right">
                    <Link
                      href={`/admin/bookings/${encodeURIComponent(b.booking_id)}`}
                      className="text-xs font-semibold text-[#7a5ae0] hover:underline dark:text-violet-300"
                    >
                      {t.common.viewDetails}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-3 text-xs">
          <span className="text-[var(--text-muted)]">
            Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
          </span>
          <div className="flex gap-2">
            {pagination.page > 1 && (
              <Link
                href={buildUrl({ page: pagination.page - 1 })}
                className="rounded-lg border border-[var(--border-color)] px-3 py-1.5 font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
              >
                Previous
              </Link>
            )}
            {pagination.page < pagination.totalPages && (
              <Link
                href={buildUrl({ page: pagination.page + 1 })}
                className="rounded-lg border border-[var(--border-color)] px-3 py-1.5 font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
              >
                Next
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function AdminBookingsClient({
  bookings,
  pagination,
}: {
  bookings: AdminBookingView[];
  pagination?: { page: number; totalPages: number; total: number };
}) {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm">Loading bookings...</div>}>
      <AdminBookingsInner bookings={bookings} pagination={pagination} />
    </Suspense>
  );
}
