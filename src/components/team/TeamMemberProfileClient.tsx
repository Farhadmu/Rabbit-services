"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Briefcase,
  Calendar,
  CalendarCheck,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  Phone,
} from "lucide-react";
import type { TEAM_MEMBERS } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";

type TeamMember = (typeof TEAM_MEMBERS)[number];

export function TeamMemberProfileClient({ member }: { member: TeamMember }) {
  const { pick } = useI18n();
  const [copied, setCopied] = useState(false);

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(member.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/team"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7a5ae0] hover:underline dark:text-violet-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{pick({ bn: "সকল টেকনিশিয়ান", en: "All Technicians" })}</span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mt-5 overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-lg"
      >
        {/* Modern Profile Banner */}
        <div className="bg-[#232838] bg-linear-to-r from-[#232838] via-[#2E2A4A] to-[#3D3570] px-6 py-8 text-white sm:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Image
                src={`/images/team/${member.id}.svg`}
                alt={pick(member.name)}
                width={80}
                height={80}
                className="h-20 w-20 shrink-0 rounded-2xl object-cover ring-2 ring-white/40"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-white/15 px-2.5 py-0.5 font-mono text-xs font-bold">
                    {member.id}
                  </span>
                </div>
                <h1 className="font-display mt-1.5 text-2xl font-bold sm:text-3xl">
                  {pick(member.name)}
                </h1>
                <p className="text-xs font-medium text-violet-200">{pick(member.role)}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyId}
              className="rabbit-btn-outline !rounded-xl !border-white/20 !bg-white/10 !px-4 !py-2.5 !text-xs !text-white hover:!bg-white/20"
            >
              {copied ? (
                <Check className="rabbit-btn-icon h-4 w-4 text-emerald-300" aria-hidden="true" />
              ) : (
                <Copy className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {copied
                  ? pick({ bn: "কপি হয়েছে", en: "Copied" })
                  : `${pick({ bn: "আইডি কপি", en: "Copy ID" })} (${member.id})`}
              </span>
            </button>
          </div>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-200">
            {pick(member.bio)}
          </p>
        </div>

        {/* Body */}
        <div className="space-y-6 p-6 sm:p-8">
          {/* 3 Bento Metrics */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-4">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <Briefcase className="h-4 w-4 text-[#7a5ae0]" aria-hidden="true" />
                <span>{pick({ bn: "অভিজ্ঞতা", en: "Experience" })}</span>
              </div>
              <p className="font-display mt-1.5 text-xl font-bold text-[var(--text-primary)]">
                {member.experienceYears} {pick({ bn: "বছর", en: "Years" })}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-4">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <Calendar className="h-4 w-4 text-[#7a5ae0]" aria-hidden="true" />
                <span>{pick({ bn: "সেবা এলাকা", en: "Service Area" })}</span>
              </div>
              <p className="font-display mt-1.5 text-xl font-bold text-[var(--text-primary)]">
                {pick(member.areas)}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-4">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <CheckCircle2 className="h-4 w-4 text-[#7a5ae0]" aria-hidden="true" />
                <span>{pick({ bn: "যোগাযোগ (অফিস)", en: "Contact (Office)" })}</span>
              </div>
              <a href={SITE_CONFIG.contact.phoneHref} className="font-display mt-1.5 block text-xl font-bold text-[var(--text-primary)] hover:text-[#7a5ae0]">
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
              <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                {pick({ bn: "টেকনিশিয়ান সম্পর্কে জানতে অফিসে কল করুন", en: "Call the office to reach this technician" })}
              </p>
            </div>
          </div>

          {/* Skills & Service Areas */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-5">
              <h2 className="font-display text-sm font-bold text-[var(--text-primary)]">
                {pick({ bn: "দক্ষতাসমূহ (Skills)", en: "Skills" })}
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {member.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 text-xs font-semibold text-[#7a5ae0] dark:text-violet-300"
                  >
                    {pick(skill)}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-5">
              <h2 className="font-display text-sm font-bold text-[var(--text-primary)]">
                {pick({ bn: "সেবা এলাকা", en: "Service Areas" })}
              </h2>
              <p className="mt-3 flex items-start gap-2 text-sm text-[var(--text-muted)]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7a5ae0]" aria-hidden="true" />
                <span>{pick(member.areas)}</span>
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 border-t border-[var(--border-color)] pt-5">
            <Link href="/booking" className="rabbit-btn text-sm">
              <CalendarCheck className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
              <span>{pick({ bn: "এই টেকনিশিয়ান বুক করুন", en: "Book This Technician" })}</span>
            </Link>
            <a href={SITE_CONFIG.contact.phoneHref} className="rabbit-btn-outline text-sm">
              <Phone className="rabbit-btn-icon h-4 w-4 text-[#7a5ae0]" aria-hidden="true" />
              <span>
                {pick({ bn: "অফিস ভেরিফিকেশন কল", en: "Office Verification Call" })} (
                {SITE_CONFIG.contact.phoneDisplay})
              </span>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
