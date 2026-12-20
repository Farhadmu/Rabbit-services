"use client";

import Image from "next/image";
import { RABBIT_LOGO_ICON } from "@/lib/brand-logo";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  LayoutDashboard,
  ListChecks,
  Loader2,
  LogOut,
  Menu,
  PenSquare,
  Search,
  UserRound,
  Wrench,
  X,
} from "lucide-react";
import { AppearanceToggle, LanguageToggle } from "@/components/ui/Toggles";
import { useI18n } from "@/lib/i18n/context";

function AdminSidebarNav({
  navItems,
  pathname,
}: {
  navItems: Array<{
    href: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    exact: boolean;
  }>;
  pathname: string;
}) {
  const searchParams = useSearchParams();
  const currentStatus = searchParams.get("status");

  return (
    <nav className="mt-8 space-y-1" aria-label="Admin Sidebar Navigation">
      {navItems.map((item) => {
        const Icon = item.icon;
        const [basePath, queryStr] = item.href.split("?");
        const itemStatus = queryStr ? new URLSearchParams(queryStr).get("status") : null;
        const active = item.exact
          ? pathname === basePath && !currentStatus
          : pathname.startsWith(basePath) && itemStatus !== null && currentStatus === itemStatus;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
              active
                ? "bg-[#7a5ae0] font-semibold text-white shadow-sm shadow-[#7a5ae0]/30"
                : "text-[var(--text-muted)] hover:bg-[var(--bg-page)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function AdminShell({
  adminEmail,
  children,
}: {
  adminEmail: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { t, pick } = useI18n();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState("");

  const navItems = [
    {
      href: "/admin",
      label: t.admin.dashboardTitle,
      icon: LayoutDashboard,
      exact: true,
    },
    {
      href: "/admin/bookings",
      label: t.admin.bookingsTitle,
      icon: ListChecks,
      exact: true,
    },
    {
      href: "/admin/bookings?status=Pending",
      label: pick({ bn: "অপেক্ষমান তালিকা", en: "Pending Queue" }),
      icon: Clock,
      exact: false,
    },
    {
      href: "/admin/bookings?status=In+Progress",
      label: pick({ bn: "চলমান কাজ", en: "In Progress" }),
      icon: Loader2,
      exact: false,
    },
    {
      href: "/admin/content",
      label: pick({ bn: "ওয়েবসাইট কনটেন্ট", en: "Website Content" }),
      icon: PenSquare,
      exact: true,
    },
    {
      href: "/admin/bookings?status=Completed",
      label: pick({ bn: "সম্পন্ন কাজ", en: "Completed" }),
      icon: CheckCircle2,
      exact: false,
    },
    {
      href: "/admin/technicians",
      label: pick({ bn: "টেকনিশিয়ান", en: "Technicians" }),
      icon: Wrench,
      exact: true,
    },
  ];

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quickSearch.trim();
    router.push(q ? `/admin/bookings?q=${encodeURIComponent(q)}` : "/admin/bookings");
  };

  return (
    <div className="min-h-screen bg-[#EEF0FA] p-2 sm:p-4 dark:bg-[#070709]">
      {/* Outer Pillio-inspired App Frame */}
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1440px] overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-page)] shadow-xl">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-[var(--border-color)] bg-[var(--bg-surface)] p-5 lg:flex">
          <div>
            {/* Brand */}
            <Link href="/admin" className="flex items-center gap-2.5 rounded-2xl bg-gradient-to-br from-[#7a5ae0] to-[#5f3fd1] px-3.5 py-3 shadow-md shadow-[#7a5ae0]/25">
              <Image
                src={RABBIT_LOGO_ICON}
                alt="Rabbit Service"
                width={36}
                height={36}
                className="h-9 w-9 object-contain"
              />
              <div className="leading-tight">
                <span className="font-display block text-base font-bold text-white">
                  Rabbit Service
                </span>
                <span className="block text-[10px] font-semibold tracking-[0.18em] text-violet-200 uppercase">
                  ADMIN PORTAL
                </span>
              </div>
            </Link>

            {/* Primary Nav */}
            <Suspense fallback={<div className="mt-8 h-48" />}>
              <AdminSidebarNav navItems={navItems} pathname={pathname} />
            </Suspense>
          </div>

          {/* Bottom Links */}
          <div className="space-y-1 border-t border-[var(--border-color)] pt-4">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-page)] hover:text-[var(--text-primary)]"
            >
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{pick({ bn: "পাবলিক ওয়েবসাইট", en: "Public Website" })}</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                import("next-auth/react").then(({ signOut }) =>
                  signOut({ callbackUrl: "/admin/login" })
                );
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30"
            >
              <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.admin.signOut}</span>
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top Bar */}
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-3.5 sm:px-6">
            <div className="flex flex-1 items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open admin menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-color)] text-[var(--text-primary)] lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>

              {/* Global Search */}
              <form onSubmit={handleQuickSearch} className="relative w-full max-w-md">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={quickSearch}
                  onChange={(e) => setQuickSearch(e.target.value)}
                  placeholder={t.admin.searchPlaceholder}
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] py-2 pr-14 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />
                <span className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--text-muted)] sm:inline">
                  Enter
                </span>
              </form>
            </div>

            <div className="flex items-center gap-2.5">
              <LanguageToggle />
              <div className="hidden sm:block">
                <AppearanceToggle />
              </div>

              {/* Admin Profile Chip */}
              <div className="hidden items-center gap-2.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-page)] py-1 pr-3.5 pl-1.5 md:flex">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#7a5ae0] text-white">
                  <UserRound className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-[var(--text-primary)]">Rabbit Admin</p>
                  <p className="text-[10px] text-[var(--text-muted)]">{adminEmail}</p>
                </div>
              </div>
            </div>
          </header>

          {/* Page Body */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="fixed top-0 bottom-0 left-0 flex w-72 flex-col justify-between bg-[var(--bg-surface)] p-5 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
                <span className="font-display text-base font-bold text-[var(--text-primary)]">
                  Rabbit Admin
                </span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-color)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <nav className="mt-4 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-3 border-t border-[var(--border-color)] pt-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--text-muted)]">Theme</span>
                <AppearanceToggle />
              </div>
              <button
                type="button"
                onClick={() => {
                  import("next-auth/react").then(({ signOut }) =>
                    signOut({ callbackUrl: "/admin/login" })
                  );
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-300 py-2.5 text-xs font-semibold text-rose-600"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>{t.admin.signOut}</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
