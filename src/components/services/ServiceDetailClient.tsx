"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BadgeCheck, CheckCircle2, Clock, Phone, ShieldCheck, Wallet } from "lucide-react";
import { ServiceCard } from "@/components/services/ServiceCard";
import { getCategoryById, SERVICES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useContentOverrides } from "@/lib/content-overrides";
import { useI18n } from "@/lib/i18n/context";
import type { ServiceItem } from "@/types/booking";

export function ServiceDetailClient({ service }: { service: ServiceItem }) {
  const { t, pick } = useI18n();
  const overrides = useContentOverrides();
  const ov = overrides.services?.[service.slug];
  const serviceTitle = {
    bn: ov?.titleBn || service.title.bn,
    en: ov?.titleEn || service.title.en,
  };
  const serviceDesc = {
    bn: ov?.descBn || service.shortDescription.bn,
    en: ov?.descEn || service.shortDescription.en,
  };
  const heroImage = ov?.image || service.image || "/images/services/ac-servicing-repair.svg";
  const category = getCategoryById(service.categoryId);
  const related = SERVICES.filter(
    (s) => s.categoryId === service.categoryId && s.slug !== service.slug
  ).slice(0, 3);

  const steps = [
    {
      num: "01",
      title: { bn: "বুকিং সাবমিট", en: "Submit Booking" },
      desc: {
        bn: "অনলাইনে আপনার প্রপার্টি ও সমস্যার তথ্য দিন।",
        en: "Share your property and issue details online.",
      },
    },
    {
      num: "02",
      title: { bn: "পর্যালোচনা ও চূড়ান্তকরণ", en: "Review & Confirmation" },
      desc: {
        bn: "অপারেশন টিম যাচাই করে সময় নির্ধারণ করবে।",
        en: "Our operations team reviews and confirms scheduling.",
      },
    },
    {
      num: "03",
      title: { bn: "সুরক্ষিত কাজ সম্পন্ন", en: "Service Execution" },
      desc: {
        bn: "দক্ষ টেকনিশিয়ানের মাধ্যমে মানসম্মত কাজ সম্পন্ন।",
        en: "Skilled technicians complete the requested work.",
      },
    },
    {
      num: "04",
      title: { bn: "৫ দিনের গ্যারান্টি", en: "5-Day Guarantee" },
      desc: {
        bn: "শর্তসাপেক্ষে ৫ দিনের ফ্রি লেবার ফলো-আপ সুরক্ষা।",
        en: "5-day labour-only follow-up protection (T&Cs apply).",
      },
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[#7a5ae0]">
          {t.nav.home}
        </Link>
        <span>/</span>
        <Link href="/services" className="hover:text-[#7a5ae0]">
          {t.nav.services}
        </Link>
        {category && (
          <>
            <span>/</span>
            <span>{pick(category.title)}</span>
          </>
        )}
        <span>/</span>
        <span className="font-semibold text-[var(--text-primary)]">{pick(serviceTitle)}</span>
      </nav>

      {/* Hero: ছবি + তথ্য */}
      <section className="overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-sm">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-64 sm:min-h-80 lg:min-h-full">
            <Image src={heroImage} alt={pick(serviceTitle)} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover object-center" priority />
            <div className="absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#7557d9] shadow">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {pick(service.demoDuration)}
            </span>
          </div>
          <div className="p-6 sm:p-10">
            {category && (
              <span className="rounded-full bg-[#7a5ae0] px-3 py-1 text-xs font-semibold text-white">
                {pick(category.title)}
              </span>
            )}
            <h1 className="font-display mt-4 text-3xl font-bold leading-tight text-[var(--text-primary)] sm:text-4xl">
              {pick(serviceTitle)}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {pick(serviceDesc)}
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-[var(--bg-subtle)] px-2 py-3">
                <Wallet className="mx-auto h-5 w-5 text-[#7a5ae0]" aria-hidden="true" />
                <p className="mt-1 text-[13px] leading-snug font-bold text-[var(--text-primary)]">{t.common.priceDiscussion}</p>
                <a href={SITE_CONFIG.contact.phoneHref} className="text-[11px] font-semibold text-[#7a5ae0] hover:underline dark:text-violet-300">
                  {t.common.priceOnRequest}
                </a>
              </div>
              <div className="rounded-2xl bg-[var(--bg-subtle)] px-2 py-3">
                <Clock className="mx-auto h-5 w-5 text-[#7a5ae0]" aria-hidden="true" />
                <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">{pick(service.demoDuration)}</p>
                <p className="text-[11px] text-[var(--text-muted)]">{t.common.estimatedTime}</p>
              </div>
              <div className="rounded-2xl bg-[var(--bg-subtle)] px-2 py-3">
                <ShieldCheck className="mx-auto h-5 w-5 text-[#7a5ae0]" aria-hidden="true" />
                <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">{pick({ bn: "৫ দিন", en: "5 days" })}</p>
                <p className="text-[11px] text-[var(--text-muted)]">{pick({ bn: "ফ্রি ফলো-আপ গ্যারান্টি", en: "Free follow-up" })}</p>
              </div>
            </div>
            <ul className="mt-5 space-y-2 text-sm text-[var(--text-muted)]">
              {[
                { bn: "Rabbit Service কর্তৃক যাচাইকৃত technician", en: "Technician verified by Rabbit Service" },
                { bn: "কাজ শুরুর আগে খরচ পরিষ্কার করে জানানো হয়", en: "Clear cost shared before work begins" },
                { bn: "বাসা, অফিস ও নতুন ভবন — সব জায়গায় সেবা", en: "Homes, offices and new buildings covered" },
              ].map((x, i) => (
                <li key={i} className="flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" /> {pick(x)}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={`/booking?service=${service.slug}`} className="rabbit-btn text-sm">
                <span>{t.common.bookThisService}</span>
                <ArrowRight className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={SITE_CONFIG.contact.phoneHref} className="rabbit-btn-outline text-sm">
                <Phone className="rabbit-btn-icon h-4 w-4 text-[#7a5ae0]" aria-hidden="true" />
                <span>{t.common.callNow}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Tasks & Guarantee */}
      <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
            {t.servicesPage.tasksIncluded}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {service.tasks.map((task, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 transition hover:border-[#7a5ae0]/40 hover:shadow-md"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#7a5ae0] dark:text-violet-400" aria-hidden="true" />
                <span className="text-sm font-medium text-[var(--text-primary)]">{pick(task)}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
            <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
              {pick({
                bn: "সেবার পরিধি ও মূল্য নির্ধারণ",
                en: "Service Scope & Pricing Policy",
              })}
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--text-muted)]">
              <li>
                •{" "}
                {pick({
                  bn: "ভিজিট ও সমস্যার ধরন যাচাই করে কাজ শুরুর আগে স্পষ্ট খরচ জানানো হয়।",
                  en: "Clear cost estimate is shared after initial inspection before work begins.",
                })}
              </li>
              <li>
                •{" "}
                {pick({
                  bn: "অতিরিক্ত পার্টস বা মালামাল প্রয়োজন হলে গ্রাহকের অনুমোদন নিয়ে ব্যবহার করা হয়।",
                  en: "Replacement parts or materials are only used with customer approval.",
                })}
              </li>
              <li>
                •{" "}
                {pick({
                  bn: "আবাসিক, কমার্শিয়াল ও প্রজেক্টের পরিধি অনুযায়ী সময় ও মূল্য সমন্বয় হতে পারে।",
                  en: "Duration and pricing adjust according to residential, commercial, or project scale.",
                })}
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-[#232838] p-6 text-white">
            <div className="flex items-center gap-2.5 text-violet-300">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold">
                {pick(SITE_CONFIG.guarantee.title)}
              </h3>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              {pick(SITE_CONFIG.guarantee.summary)}
            </p>
            <ul className="mt-4 space-y-1.5 border-t border-slate-800 pt-3 text-xs text-slate-400">
              {SITE_CONFIG.guarantee.terms.map((term, i) => (
                <li key={i}>• {pick(term)}</li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      {/* Work Process */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
          {t.servicesPage.workProcessTitle}
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-subtle)] text-xs font-bold text-[#7a5ae0] dark:text-violet-300">
                {step.num}
              </span>
              <h3 className="font-display mt-3 text-base font-bold text-[var(--text-primary)]">
                {pick(step.title)}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                {pick(step.desc)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Services */}
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display mb-5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
            {t.servicesPage.relatedServices}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ServiceCard key={item.slug} service={item} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-10">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#7a5ae0] hover:underline dark:text-violet-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.common.backToServices}</span>
        </Link>
      </div>
    </div>
  );
}
