"use client";

import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  Flame,
  HardHat,
  KeyRound,
  Layers,
  Paintbrush,
  Sofa,
  Wind,
  Zap,
} from "lucide-react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { SERVICES } from "@/config/services";
import { useI18n } from "@/lib/i18n/context";

const QUICK_CATEGORIES = [
  {
    icon: Wind,
    label: { bn: "এসি ও ফ্রিজ", en: "AC & Fridge" },
    href: "/services/ac-servicing-repair",
  },
  {
    icon: Zap,
    label: { bn: "ইলেকট্রিক্যাল", en: "Electrical" },
    href: "/services/electrical-servicing",
  },
  {
    icon: Flame,
    label: { bn: "গ্যাস স্টোভ", en: "Gas Stove" },
    href: "/services/gas-stove-servicing",
  },
  {
    icon: KeyRound,
    label: { bn: "লক সার্ভিস", en: "Lock Service" },
    href: "/services/door-lock-repair-unlocking",
  },
  {
    icon: Layers,
    label: { bn: "গ্লাস ওয়ার্ক", en: "Glass Work" },
    href: "/services/glass-installation-repair",
  },
  {
    icon: Droplets,
    label: { bn: "প্লাম্বিং", en: "Plumbing" },
    href: "/services/plumbing-water-line-repair",
  },
  {
    icon: Paintbrush,
    label: { bn: "ওয়াল পেইন্টিং", en: "Wall Painting" },
    href: "/services/new-construction-painting",
  },
  {
    icon: Sofa,
    label: { bn: "ইন্টেরিয়র", en: "Interior" },
    href: "/services/interior-decoration-finishing",
  },
  {
    icon: HardHat,
    label: { bn: "কনস্ট্রাকশন", en: "Construction" },
    href: "/services?category=new-construction-installation",
  },
];

export function QuickCategoryStrip() {
  const { pick } = useI18n();

  return (
    <section className="mx-auto mt-5 max-w-6xl px-4 sm:mt-6 sm:px-6 lg:px-8">
      {/* Mobile (< 640px): Single horizontally scrollable chip row of ALL 21 services */}
      <div className="relative sm:hidden">
        <div className="no-scrollbar flex snap-x snap-proximity items-center gap-2 overflow-x-auto pr-10 pb-1">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/booking?service=${service.slug}`}
              className="inline-flex min-h-[44px] shrink-0 snap-start items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 text-sm font-medium text-[var(--text-primary)] shadow-xs transition-colors active:bg-[var(--bg-subtle)]"
            >
              <ServiceIcon
                name={service.iconName}
                className="h-[18px] w-[18px] shrink-0 text-[#7a5ae0] dark:text-violet-300"
              />
              <span className="whitespace-nowrap">
                {pick(service.chipLabel ?? service.title)}
              </span>
            </Link>
          ))}
          <Link
            href="/services"
            className="inline-flex min-h-[44px] shrink-0 snap-start items-center gap-1.5 rounded-full bg-[#7a5ae0] px-4 text-sm font-semibold text-white shadow-xs"
          >
            <span className="whitespace-nowrap">
              {pick({ bn: "সব সার্ভিস", en: "All services" })}
            </span>
            <ArrowRight className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
          </Link>
        </div>
        {/* Subtle right-edge fade hint */}
        <div
          className="pointer-events-none absolute top-0 right-0 bottom-1 w-10 bg-linear-to-l from-[var(--bg-page)] to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Tablet/Desktop (>= 640px): Existing 9-icon strip */}
      <div className="hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3 shadow-sm sm:grid sm:grid-cols-5 sm:gap-2 lg:grid-cols-9">
        {QUICK_CATEGORIES.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Link
              key={idx}
              href={item.href}
              className="group flex flex-col items-center justify-center gap-2 rounded-xl px-2 py-3 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--bg-subtle)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[#7a5ae0] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#7a5ae0] group-hover:text-white group-hover:shadow-md dark:text-violet-300">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold text-[var(--text-primary)] group-hover:text-[#7a5ae0] dark:group-hover:text-violet-300">
                {pick(item.label)}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
