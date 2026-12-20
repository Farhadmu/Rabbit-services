"use client";

import Image from "next/image";
import { RABBIT_LOGO_FULL, RABBIT_LOGO_FULL_WHITE } from "@/lib/brand-logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  CalendarCheck,
  Home,
  Info,
  Phone,
  SearchCheck,
  Users,
  Wrench,
} from "lucide-react";
import { RabbitButtonLink } from "@/components/ui/RabbitButton";
import { AppearanceToggle, LanguageToggle } from "@/components/ui/Toggles";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";

export function Header() {
  const pathname = usePathname();
  const { t, pick } = useI18n();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems = [
    { href: "/", label: t.nav.home, icon: Home },
    { href: "/services", label: t.nav.services, icon: Wrench },
    { href: "/team", label: t.nav.team, icon: Users },
    { href: "/about", label: t.nav.about, icon: Info },
    { href: "/track-booking", label: t.nav.trackBooking, icon: SearchCheck },
    { href: "/contact", label: t.nav.contact, icon: Phone },
  ];

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // Escape key & background scroll lock
  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-color)] bg-[var(--bg-surface)]/90 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-2"
          >
            <span className="flex items-center">
              <Image
                src={RABBIT_LOGO_FULL}
                alt="Rabbit Service"
                width={1065}
                height={311}
                className="h-auto w-[138px] object-contain dark:hidden sm:w-[152px]"
                priority
              />
              <Image
                src={RABBIT_LOGO_FULL_WHITE}
                alt="Rabbit Service"
                width={720}
                height={213}
                className="hidden h-auto w-[138px] object-contain dark:block sm:w-[152px]"
                priority
              />
            </span>
          </Link>

          {/* Clean Desktop Navigation (no icons on labels per spec) */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#7a5ae0] text-white shadow-xs dark:bg-violet-600"
                      : "text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] hover:text-[#7a5ae0] dark:hover:text-violet-300"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Utilities: Mobile keeps only LanguageToggle + Hamburger; Desktop has both toggles + Book CTA */}
          <div className="flex items-center gap-2.5">
            <LanguageToggle />
            <div className="hidden lg:block">
              <AppearanceToggle />
            </div>

            <div className="hidden xl:block">
              <RabbitButtonLink href="/technician/apply" icon={Wrench} variant="outline" className="!py-2 !px-4 !text-xs">
                {pick({ bn: "টেকনিশিয়ান হিসেবে যুক্ত হোন", en: "Become a Technician" })}
              </RabbitButtonLink>
            </div>
            <div className="hidden sm:block">
              <RabbitButtonLink href="/booking" icon={CalendarCheck} className="!py-2 !px-4 !text-xs">
                {t.nav.bookNow}
              </RabbitButtonLink>
            </div>

            {/* Custom Staggered Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-label={drawerOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs transition-colors hover:bg-[var(--bg-subtle)] lg:hidden"
            >
              <span className="flex w-5 flex-col items-end gap-[5px]" aria-hidden="true">
                <span
                  className={`h-[2px] rounded-full bg-current transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    drawerOpen ? "w-5 translate-y-[7px] rotate-45" : "w-5"
                  }`}
                />
                <span
                  className={`h-[2px] rounded-full bg-[#7a5ae0] transition-all duration-300 dark:bg-violet-400 ${
                    drawerOpen ? "w-0 opacity-0" : "w-3.5 opacity-100"
                  }`}
                />
                <span
                  className={`h-[2px] rounded-full bg-current transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    drawerOpen ? "w-5 -translate-y-[7px] -rotate-45" : "w-4"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Right-Side Drawer with Slow, Smooth Slide Animation */}
      <div
        className={`fixed inset-0 z-50 overflow-hidden lg:hidden ${
          drawerOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!drawerOpen}
      >
        {/* Smooth Backdrop */}
        <div
          className={`fixed inset-0 bg-black/55 backdrop-blur-xs transition-opacity duration-500 ease-out ${
            drawerOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />

        {/* Smooth Sliding Right Panel */}
        <aside
          className={`fixed top-0 right-0 bottom-0 flex w-80 max-w-[85vw] flex-col border-l border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
            <div className="flex items-center">
              <Image
                src={RABBIT_LOGO_FULL}
                alt="Rabbit Service"
                width={1065}
                height={311}
                className="h-auto w-[152px] object-contain dark:hidden"
              />
              <Image
                src={RABBIT_LOGO_FULL_WHITE}
                alt="Rabbit Service"
                width={720}
                height={213}
                className="hidden h-auto w-[152px] object-contain dark:block"
              />
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label={t.nav.closeMenu}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-color)] text-[var(--text-primary)] transition-transform duration-300 hover:rotate-90"
            >
              <span className="relative h-4 w-4" aria-hidden="true">
                <span className="absolute top-1/2 left-0 h-0.5 w-4 -translate-y-1/2 rotate-45 rounded-full bg-current" />
                <span className="absolute top-1/2 left-0 h-0.5 w-4 -translate-y-1/2 -rotate-45 rounded-full bg-current" />
              </span>
            </button>
          </div>

          <nav className="mt-4 flex-1 space-y-1.5 overflow-y-auto" aria-label="Mobile Navigation">
            {navItems.map((item, idx) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{ transitionDelay: drawerOpen ? `${idx * 35}ms` : "0ms" }}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition-all duration-300 ${
                    drawerOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
                  } ${
                    active
                      ? "bg-[#7a5ae0] text-white shadow-sm dark:bg-violet-600"
                      : "text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 space-y-3 border-t border-[var(--border-color)] pt-4">
            <div className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3.5 py-2.5">
              <span className="text-xs font-semibold text-[var(--text-primary)]">
                Theme
              </span>
              <AppearanceToggle />
            </div>
            <RabbitButtonLink href="/technician/apply" icon={Wrench} variant="outline" className="w-full">
              {pick({ bn: "টেকনিশিয়ান হিসেবে যুক্ত হোন", en: "Become a Technician" })}
            </RabbitButtonLink>
            <RabbitButtonLink href="/booking" icon={CalendarCheck} className="w-full">
              {t.nav.bookNow}
            </RabbitButtonLink>
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="rabbit-btn-outline w-full text-sm"
            >
              <Phone className="rabbit-btn-icon h-4 w-4 text-[#7a5ae0] dark:text-violet-400" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
