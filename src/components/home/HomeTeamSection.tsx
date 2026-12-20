"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, Phone, UserRound } from "lucide-react";
import { TEAM_MEMBERS } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import { toBnDigits } from "@/lib/numerals";
import { useContentOverrides } from "@/lib/content-overrides";

export function HomeTeamSection() {
  const { locale, pick } = useI18n();
  const fmtNum = (val: string | number) => (locale === "bn" ? toBnDigits(val) : String(val));
  const overrides = useContentOverrides();
  const featured = TEAM_MEMBERS.slice(0, 4);

  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollPct, setScrollPct] = useState(25);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) return;
    const pct = Math.min(100, Math.max(25, 25 + (el.scrollLeft / max) * 75));
    setScrollPct(pct);
  };

  return (
    <section className="bg-[var(--bg-subtle)]/55 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
              {pick({ bn: "আমাদের দক্ষ টিম", en: "Our Skilled Team" })}
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              {pick({ bn: "আপনার আস্থা, আমাদের দায়িত্ব", en: "Your Trust, Our Responsibility" })}
            </h2>
          </div>

          <Link
            href="/team"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#7a5ae0] hover:underline dark:text-violet-300"
          >
            <span>{pick({ bn: "পুরো টিম দেখুন", en: "View Full Team" })}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile: horizontal snap carousel; sm+: grid */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-4"
        >
          {featured.map((member) => {
            const ovMember = overrides.team?.[member.id];
            const memberName =
              locale === "bn"
                ? ovMember?.nameBn || member.name.bn
                : ovMember?.nameEn || member.name.en;
            return (
            <article
              key={member.id}
              className="flex w-[82vw] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-auto"
            >
              <div>
                {/* Dark Navy Top Header */}
                <div className="flex items-center gap-3 bg-[#232838] px-4 py-3.5 text-white sm:py-4">
                  <Image
                    src={ovMember?.image || `/images/team/${member.id}.svg`}
                    alt={memberName}
                    width={48}
                    height={48}
                    className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-white/70 sm:h-12 sm:w-12"
                  />
                  <div className="min-w-0">
                    <span className="block font-mono text-xs font-semibold text-violet-300">
                      {member.id}
                    </span>
                    <h3 className="font-display truncate text-sm font-bold">
                      {memberName}
                    </h3>
                  </div>
                </div>

                {/* Skills + Meta */}
                <div className="p-3.5 sm:p-4">
                  <div className="flex flex-wrap gap-1.5">
                    {member.skills.slice(0, 3).map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs font-medium text-[#7a5ae0] dark:text-violet-300"
                      >
                        {pick(skill)}
                      </span>
                    ))}
                  </div>

                  <p className="mt-2.5 truncate text-xs text-[var(--text-muted)]">
                    {fmtNum(member.experienceYears)} {pick({ bn: "বছর", en: "yrs" })} •{" "}
                    {pick(member.areas)}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 px-3.5 pb-3.5 sm:px-4 sm:pb-4">
                <Link
                  href={`/team/${member.id}`}
                  className="rabbit-btn-outline min-h-[44px] flex-1 !rounded-full !px-3 !py-2 text-sm sm:text-xs"
                >
                  <UserRound className="rabbit-btn-icon h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                  <span>{pick({ bn: "প্রোফাইল", en: "Profile" })}</span>
                </Link>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="rabbit-btn min-h-[44px] flex-1 !rounded-full !px-3 !py-2 text-sm sm:text-xs"
                >
                  <Phone className="rabbit-btn-icon h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                  <span>{pick({ bn: "যাচাই কল", en: "Verify Call" })}</span>
                </a>
              </div>
            </article>
            );
          })}
        </div>

        {/* Slim mobile carousel progress bar */}
        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[var(--border-color)] sm:hidden">
          <div
            className="h-full rounded-full bg-[#7a5ae0] transition-all duration-200"
            style={{ width: `${scrollPct}%` }}
          />
        </div>
      </div>
    </section>
  );
}
