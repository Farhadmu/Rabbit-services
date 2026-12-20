"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Hand, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import { useContentOverrides } from "@/lib/content-overrides";

export function CoverageMapSection() {
  const { locale, t, pick } = useI18n();
  const overrides = useContentOverrides();
  const areas = overrides.contact?.areasBn
    ? overrides.contact.areasBn.split(",").map((s) => s.trim()).filter(Boolean).map((bn) => ({ bn, en: bn }))
    : SITE_CONFIG.contact.coverageAreas;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [mapActive, setMapActive] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const selectedArea = areas[selectedIndex] || areas[0];

  const mapQuery = encodeURIComponent(`${selectedArea.en}, Bangladesh`);
  const mapUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  // Re-lock map overlay when section scrolls out of view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0] && !entries[0].isIntersecting) {
          setMapActive(false);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 shadow-xs sm:gap-8 sm:p-8 lg:grid-cols-12">
        {/* Left: Animated Google Map Card */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-2.5 shadow-sm">
            <div className="relative h-44 w-full overflow-hidden rounded-xl bg-slate-200 sm:h-64 dark:bg-slate-800">
              <AnimatePresence mode="wait">
                <motion.iframe
                  key={selectedArea.en}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  title={`Map of ${selectedArea.en}, Dhaka`}
                  src={mapUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </AnimatePresence>

              {/* Mobile tap-to-activate overlay so vertical scroll is never trapped */}
              {!mapActive && (
                <button
                  type="button"
                  onClick={() => setMapActive(true)}
                  className="absolute inset-0 z-10 flex items-center justify-center bg-black/15 sm:hidden"
                  aria-label={pick({
                    bn: "ম্যাপ ব্যবহার করতে ট্যাপ করুন",
                    en: "Tap to use map",
                  })}
                >
                  <span className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#232838]/90 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-xs">
                    <Hand className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                    <span>
                      {pick({
                        bn: "ম্যাপ ব্যবহার করতে ট্যাপ করুন",
                        en: "Tap to use map",
                      })}
                    </span>
                  </span>
                </button>
              )}
            </div>

            <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[var(--bg-surface)] px-4 py-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 font-bold text-[var(--text-primary)]">
                <MapPin className="h-4 w-4 text-[#7a5ae0]" aria-hidden="true" />
                {pick(selectedArea)}
              </span>
              <span className="font-semibold text-[#7a5ae0] dark:text-violet-300">
                {pick({ bn: "সেবা সচল", en: "Service Active" })}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Interactive Area Pills + Dynamic Book CTA */}
        <div className="lg:col-span-7">
          <p className="text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
            {SITE_CONFIG.isDemo
              ? t.home.coverageEyebrow
              : pick({ bn: "সেবা এলাকা", en: "Service Area" })}
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            {t.home.coverageTitle}
          </h2>

          {/* Mobile: single horizontal scrollable row; sm+: wrapped pills */}
          <div className="no-scrollbar mt-4 flex snap-x snap-proximity gap-2 overflow-x-auto pb-1 sm:mt-5 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {areas.map((area, i) => {
              const active = i === selectedIndex;
              return (
                <button
                  key={area.en}
                  type="button"
                  onClick={() => setSelectedIndex(i)}
                  className={`min-h-[40px] shrink-0 snap-start rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 sm:text-xs ${
                    active
                      ? "border-[#7a5ae0] bg-[#7a5ae0] text-white shadow-sm"
                      : "border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:border-[#7a5ae0]/50 hover:bg-[var(--bg-subtle)]"
                  }`}
                >
                  {pick(area)}
                </button>
              );
            })}
          </div>

          <div className="mt-5 sm:mt-7">
            <Link
              href={`/booking?area=${encodeURIComponent(selectedArea.en)}`}
              className="rabbit-btn min-h-[44px] w-full text-sm sm:w-auto"
            >
              <span>
                {locale === "bn"
                  ? `${selectedArea.bn} এলাকায় বুক করুন`
                  : `Book in ${selectedArea.en}`}
              </span>
              <ArrowRight className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
