"use client";

import {
  CheckCircle2,
  Clock,
  Eye,
  Loader2,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import type { BookingStatus } from "@/types/booking";

const STATUS_STYLES: Record<BookingStatus, string> = {
  Pending:
    "bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800",
  Reviewed:
    "bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-800",
  Approved:
    "bg-indigo-100 text-indigo-900 border-indigo-300 dark:bg-indigo-950/60 dark:text-indigo-200 dark:border-indigo-800",
  "In Progress":
    "bg-purple-100 text-purple-900 border-purple-300 dark:bg-purple-950/60 dark:text-purple-200 dark:border-purple-800",
  Completed:
    "bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800",
  Cancelled:
    "bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-800",
};

const STATUS_ICONS: Record<BookingStatus, React.ComponentType<{ className?: string }>> = {
  Pending: Clock,
  Reviewed: Eye,
  Approved: ShieldCheck,
  "In Progress": Loader2,
  Completed: CheckCircle2,
  Cancelled: XCircle,
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  const { t } = useI18n();
  const Icon = STATUS_ICONS[status] || Clock;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_STYLES[status]}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{t.statuses[status]}</span>
    </span>
  );
}
