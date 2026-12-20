"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Search, UserRound } from "lucide-react";
import { TEAM_MEMBERS } from "@/config/services";
import { useI18n } from "@/lib/i18n/context";

export default function TeamPage() {
  const { t, pick } = useI18n();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TEAM_MEMBERS;
    return TEAM_MEMBERS.filter(
      (m) =>
        m.id.toLowerCase().includes(q) ||
        m.name.bn.toLowerCase().includes(q) ||
        m.name.en.toLowerCase().includes(q) ||
        m.areas.bn.toLowerCase().includes(q) ||
        m.areas.en.toLowerCase().includes(q) ||
        m.skills.some((s) => s.bn.toLowerCase().includes(q) || s.en.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-6">
        <p className="text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
          {t.nav.team}
        </p>
        <h1 className="font-display mt-1 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          {pick({
            bn: "আপনার আস্থা, আমাদের দায়িত্ব",
            en: "Your Trust, Our Responsibility",
          })}
        </h1>
      </div>

      {/* Search */}
      <div className="relative mb-8 max-w-md">
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={pick({
            bn: "নাম, এলাকা বা দক্ষতা দিয়ে খুঁজুন...",
            en: "Search by name, area, or skill...",
          })}
          className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] py-3 pr-4 pl-10 text-sm text-[var(--text-primary)]"
        />
      </div>

      {/* Team Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((member, idx) => (
          <motion.article
            key={member.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#7a5ae0]/40 hover:shadow-xl"
          >
            <div>
              {/* Avatar + Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <Image
                    src={`/images/team/${member.id}.svg`}
                    alt={pick(member.name)}
                    width={64}
                    height={64}
                    className="h-16 w-16 shrink-0 rounded-2xl object-cover shadow-md"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] font-bold text-[#7a5ae0] dark:text-violet-300">
                        {member.id}
                      </span>
                    </div>
                    <h2 className="font-display mt-1 text-lg font-bold text-[var(--text-primary)]">
                      {pick(member.name)}
                    </h2>
                    <p className="text-xs font-medium text-[var(--text-muted)]">
                      {pick(member.role)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {member.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[#7a5ae0] dark:text-violet-300"
                  >
                    {pick(skill)}
                  </span>
                ))}
              </div>

              {/* Meta */}
              <div className="mt-4 space-y-1.5 border-t border-[var(--border-color)] pt-4 text-xs text-[var(--text-muted)]">
                <p>
                  <strong className="text-[var(--text-primary)]">
                    {pick({ bn: "অভিজ্ঞতা:", en: "Experience:" })}
                  </strong>{" "}
                  {member.experienceYears} {pick({ bn: "বছর", en: "years" })}
                </p>
                <p className="flex items-start gap-1.5">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7a5ae0]" aria-hidden="true" />
                  <span>{pick(member.areas)}</span>
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              <Link
                href={`/team/${member.id}`}
                className="rabbit-btn-outline flex-1 !rounded-xl !px-3 !py-2.5 text-xs"
              >
                <UserRound className="rabbit-btn-icon h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{pick({ bn: "প্রোফাইল দেখুন", en: "View Profile" })}</span>
              </Link>
              <Link
                href="/booking"
                className="rabbit-btn flex-1 !rounded-xl !px-3 !py-2.5 text-xs"
              >
                <span>{t.nav.bookNow}</span>
                <ArrowRight className="rabbit-btn-icon h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
