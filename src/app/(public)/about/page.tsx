"use client";

import Image from "next/image";
import { CheckCircle2, Eye, HeartHandshake, Target } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";

export default function AboutPage() {
  const { pick } = useI18n();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
      {/* Intro Hero */}
      <section className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-[var(--border-color)] bg-linear-to-br from-[var(--bg-subtle)] to-[var(--bg-surface)] p-6 sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
            আমাদের সম্পর্কে | ABOUT US
          </p>
          <h1 className="font-display mt-2 text-2xl font-bold text-[var(--text-primary)] sm:text-4xl">
            RABBIT SERVICE — Home Maintenance &amp; Property Solutions
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {pick({
              bn: "Rabbit Service একটি আধুনিক ও পেশাদার হোম মেইনটেন্যান্স ও প্রপার্টি সলিউশনস প্রতিষ্ঠান। আমরা আবাসিক, বাণিজ্যিক এবং নতুন নির্মিত ভবনের জন্য বিভিন্ন ধরনের প্রয়োজনীয় সেবা প্রদান করি। নতুন ভবনের কাজ থেকে শুরু করে মেরামত ও নিয়মিত রক্ষণাবেক্ষণ, প্রতিটি ক্ষেত্রে দক্ষতা, যত্ন ও দায়িত্বশীলতার সঙ্গে সেবা দেওয়াই আমাদের লক্ষ্য। আমরা গ্রাহকের প্রয়োজনকে গুরুত্ব দিয়ে মানসম্মত ও নির্ভরযোগ্য সেবা নিশ্চিত করতে প্রতিশ্রুতিবদ্ধ।",
              en: "Rabbit Service is a modern and professional home maintenance and property solutions company. We provide a range of essential services for residential, commercial and newly constructed buildings. From new building work to repairs and regular maintenance, our goal is to serve with skill, care and responsibility in every area. We are committed to ensuring quality and reliable service by giving importance to our customers' needs.",
            })}
          </p>
          <p className="mt-3 text-sm font-bold text-[#7a5ae0] dark:text-violet-300">
            One Call. Complete Property Solutions.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl border border-[var(--border-color)] shadow-md lg:col-span-5">
          <Image
            src="/images/categories/about-team.svg"
            alt="Rabbit Service branded team working in a home"
            width={800}
            height={500}
            className="h-60 w-full object-cover object-center sm:h-72"
          />
        </div>
      </section>

      {/* Mission, Vision, Commitment */}
      <section className="mt-6 grid grid-cols-1 gap-3 sm:mt-10 sm:gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 sm:p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[#7a5ae0] dark:text-violet-300">
            <Target className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-4 text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
            OUR MISSION • OUR PURPOSE
          </p>
          <h2 className="font-display mt-1 text-xl font-bold text-[var(--text-primary)]">
            {pick({ bn: "আমাদের লক্ষ্য", en: "Our Mission" })}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
            {pick({
              bn: "আমরা চাই, প্রতিটি গ্রাহক যেন সহজেই তাদের বাসা, অফিস ও প্রপার্টির প্রয়োজনীয় সব ধরনের সেবা একটি প্রতিষ্ঠানের মাধ্যমেই পেতে পারেন। দক্ষ ও অভিজ্ঞ টেকনিশিয়ানের মাধ্যমে নতুন স্থাপনার কাজ থেকে শুরু করে মেরামত, সংস্কার ও নিয়মিত রক্ষণাবেক্ষণ পর্যন্ত নির্ভরযোগ্য সেবা পৌঁছে দেওয়াই আমাদের লক্ষ্য।",
              en: "We want every customer to easily get all the services their home, office and property need from a single company. Our goal is to deliver reliable service through skilled and experienced technicians, from new installation work to repairs, renovation and regular maintenance.",
            })}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 sm:p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[#7a5ae0] dark:text-violet-300">
            <Eye className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-4 text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
            OUR VISION • OUR FUTURE
          </p>
          <h2 className="font-display mt-1 text-xl font-bold text-[var(--text-primary)]">
            {pick({ bn: "আমাদের দৃষ্টিভঙ্গি", en: "Our Vision" })}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
            {pick({
              bn: "আবাসিক, বাণিজ্যিক ও নির্মাণ খাতে সেবার পরিধি সম্প্রসারণের মাধ্যমে বাংলাদেশে একটি সুপরিচিত ও বিশ্বস্ত হোম মেইনটেন্যান্স এবং প্রপার্টি সলিউশনস প্রতিষ্ঠান হিসেবে নিজেদের প্রতিষ্ঠিত করতে কাজ করে যাচ্ছে Rabbit Service।",
              en: "By expanding the scope of our services across the residential, commercial and construction sectors, Rabbit Service is working to establish itself as a well-known and trusted home maintenance and property solutions company in Bangladesh.",
            })}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 sm:p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[#7a5ae0] dark:text-violet-300">
            <HeartHandshake className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-4 text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
            OUR COMMITMENT • OUR PROMISE
          </p>
          <h2 className="font-display mt-1 text-xl font-bold text-[var(--text-primary)]">
            {pick({ bn: "আমাদের অঙ্গীকার", en: "Our Commitment" })}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
            {pick({
              bn: "আমরা মানসম্মত কাজ, স্বচ্ছ যোগাযোগ, সময়মতো সেবা এবং গ্রাহক সন্তুষ্টিতে প্রতিশ্রুতিবদ্ধ। প্রতিটি প্রকল্প সমান দায়িত্ব ও যত্ন নিয়ে সম্পন্ন করাই আমাদের অঙ্গীকার।",
              en: "We are committed to quality work, transparent communication, timely service and customer satisfaction. Completing every project with equal responsibility and care is our promise.",
            })}
          </p>
        </div>
      </section>

      {/* 5-Day Free Service Guarantee */}
      <section
        id="guarantee"
        className="mt-12 rounded-3xl bg-[#232838] p-6 text-white sm:p-10"
      >
        <div>
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              {pick(SITE_CONFIG.guarantee.title)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {pick(SITE_CONFIG.guarantee.summary)}
            </p>
            <ul className="mt-6 grid gap-x-8 gap-y-3 text-sm text-slate-200 sm:grid-cols-2">
              {SITE_CONFIG.guarantee.terms.map((term, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                  <span>{pick(term)}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>
    </div>
  );
}
