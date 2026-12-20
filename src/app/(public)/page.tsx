"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  ClipboardCheck,
  Phone,
  SearchCheck,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { CoverageMapSection } from "@/components/home/CoverageMapSection";
import HeroCarBackground from "@/components/home/HeroCarBackground";
import { HomeTeamSection } from "@/components/home/HomeTeamSection";
import { QuickCategoryStrip } from "@/components/home/QuickCategoryStrip";
import { QuickFilterBar } from "@/components/home/QuickFilterBar";
import { ServiceCard } from "@/components/services/ServiceCard";
import { FaqAccordion, type FaqItem } from "@/components/ui/FaqAccordion";
import { RabbitButtonLink } from "@/components/ui/RabbitButton";
import { SectionCta } from "@/components/ui/SectionCta";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { SERVICE_CATEGORIES, SERVICES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import { toBnDigits } from "@/lib/numerals";
import { useContentOverrides } from "@/lib/content-overrides";

export default function HomePage() {
  const { locale, t, pick } = useI18n();
  const fmtNum = (val: string | number) => (locale === "bn" ? toBnDigits(val) : String(val));
  const overrides = useContentOverrides();
  const popularServices = SERVICES.filter((s) => s.popular).slice(0, 6);
  const popularTrackRef = useRef<HTMLDivElement>(null);
  const scrollPopular = (dir: number) => popularTrackRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });

  const faqs: FaqItem[] = [
    {
      q: { bn: "Rabbit Service কী কী ধরনের সেবা প্রদান করে?", en: "What types of services does Rabbit Service provide?" },
      a: {
        bn: "Rabbit Service-এর সেবাসমূহ তিনটি প্রধান বিভাগে বিন্যস্ত:\n০১. মেরামত ও টেকনিক্যাল সার্ভিস: এসি, ফ্রিজ, ইলেকট্রিক্যাল ও প্লাম্বিংসহ বিভিন্ন কারিগরি মেরামত ও ফিটিংস স্থাপন।\n০২. ক্লিনিং, শিফটিং ও মেইনটেন্যান্স: বাসা ও অফিস পরিচ্ছন্নতা, স্থানান্তর এবং নিয়মিত রক্ষণাবেক্ষণ।\n০৩. নির্মাণ, রেনোভেশন ও ইন্টেরিয়র: নতুন নির্মাণ, সংস্কার, আধুনিকায়ন ও ইন্টেরিয়র ডিজাইন।\nবাসা থেকে অফিস, আপনার প্রপার্টির প্রতিটি প্রয়োজনের জন্য এক ঠিকানায় পূর্ণাঙ্গ ও নির্ভরযোগ্য সেবা—Rabbit Service।",
        en: "Rabbit Service services are organised into three main categories:\n01. Repair & Technical Services.\n02. Cleaning, Shifting & Maintenance.\n03. Construction, Renovation & Interior.\nFrom home to office, complete and reliable service for every property need at one address — Rabbit Service.",
      },
    },
    {
      q: { bn: "৫ দিনের সার্ভিস গ্যারান্টি কীভাবে কার্যকর হয়?", en: "How does the 5-day service guarantee work?" },
      a: {
        bn: "সার্ভিস সম্পন্ন হওয়ার পর ৫ দিনের মধ্যে একই সমস্যা পুনরায় দেখা দিলে, দুর্ঘটনা, ভুল ব্যবহার বা বাহ্যিক ক্ষতির কারণে না হলে Rabbit Service বিনামূল্যে পুনরায় টেকনিশিয়ান সেবা প্রদান করবে। এ ক্ষেত্রে টেকনিশিয়ানের শ্রমমূল্য সম্পূর্ণ বিনামূল্যে থাকবে। তবে প্রয়োজনীয় যন্ত্রাংশের মূল্য ও যাতায়াত খরচ গ্রাহককে বহন করতে হবে।",
        en: "If the same problem recurs within 5 days of service completion, and it is not due to an accident, misuse or external damage, Rabbit Service will provide technician service again free of labour charge. Parts and transport costs remain the customer's responsibility.",
      },
    },
    {
      q: { bn: "বুকিং সম্পন্ন হওয়ার পর কাজের অগ্রগতি কীভাবে জানব?", en: "How will I know the progress after booking?" },
      a: {
        bn: "বুকিং নিশ্চিত হওয়ার পর আপনাকে একটি ইউনিক বুকিং আইডি দেওয়া হবে। ওয়েবসাইটের ‘বুকিং ট্র্যাক’ অপশনে বুকিং আইডি ও নিবন্ধিত মোবাইল নম্বর ব্যবহার করে সহজেই সার্ভিসের বর্তমান অবস্থা ও কাজের অগ্রগতি জানতে পারবেন।",
        en: "After booking confirmation you will receive a unique booking ID. Using the booking ID and registered mobile number in the Track Booking option, you can easily check the current status and progress of your service.",
      },
    },
    {
      q: { bn: "নতুন নির্মাণ বা বাণিজ্যিক প্রকল্পের কাজ কি Rabbit Service করে?", en: "Does Rabbit Service handle new construction or commercial projects?" },
      a: {
        bn: "হ্যাঁ, Rabbit Service নতুন বাড়ি, অফিস ও বাণিজ্যিক প্রতিষ্ঠানের নির্মাণ, ইলেকট্রিক্যাল, প্লাম্বিং, পেন্টিং, থাই অ্যালুমিনিয়াম, গ্লাস ও ইন্টেরিয়র ফিনিশিংসহ বিভিন্ন ধরনের কাজের সেবা প্রদান করে।",
        en: "Yes, Rabbit Service provides construction, electrical, plumbing, painting, Thai aluminium, glass and interior finishing services for new homes, offices and commercial establishments.",
      },
    },
    {
      q: { bn: "কাজের খরচ কীভাবে নির্ধারণ করা হয়?", en: "How is the cost of work determined?" },
      a: {
        bn: "কাজের ধরন, পরিধি ও প্রয়োজনীয় যন্ত্রাংশের ওপর ভিত্তি করে চূড়ান্ত খরচ নির্ধারণ করা হয়। কাজ শুরুর আগেই আমাদের টেকনিক্যাল টিম সম্ভাব্য খরচ সম্পর্কে একটি পরিষ্কার ও সুস্পষ্ট ধারণা প্রদান করে।",
        en: "The final cost is determined based on the type and scope of work and the required parts. Before work begins, our technical team provides a clear idea of the probable cost.",
      },
    },
  ];

  const howItWorks = [
    {
      step: "01",
      icon: CalendarCheck,
      title: { bn: "অনলাইন বুকিং", en: "Online Booking" },
      desc: {
        bn: "প্রয়োজনীয় সেবা ও ঠিকানা জানিয়ে অনুরোধ পাঠান।",
        en: "Send your request with the service you need and your address.",
      },
    },
    {
      step: "02",
      icon: ClipboardCheck,
      title: { bn: "বুকিং নিশ্চিতকরণ", en: "Booking Confirmation" },
      desc: {
        bn: "তথ্য পর্যালোচনা করে বুকিং আইডি প্রদান করা হয়।",
        en: "We review your details and provide a booking ID.",
      },
    },
    {
      step: "03",
      icon: Wrench,
      title: { bn: "দক্ষ কারিগরের সেবা", en: "Skilled Technician Service" },
      desc: {
        bn: "অভিজ্ঞ টেকনিশিয়ান যত্নের সাথে কাজ সম্পন্ন করেন।",
        en: "An experienced technician completes the work with care.",
      },
    },
    {
      step: "04",
      icon: ShieldCheck,
      title: { bn: "৫ দিনের সার্ভিস নিশ্চয়তা", en: "5-Day Service Assurance" },
      desc: {
        bn: "একই সমস্যায় লেবার চার্জ ফ্রি (শর্ত প্রযোজ্য)।",
        en: "Protected by our 5-day labour-only follow-up guarantee.",
      },
    },
  ];

  return (
    <div>
      {/* 1. Hero Banner with Integrated Animated Background Scene */}
      <section id="home-hero" className="hcb-hero pt-3 pb-10 sm:py-24">
        <HeroCarBackground />

        <div className="hcb-content mx-auto mt-1 max-w-7xl px-4 sm:px-6 lg:mt-0 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="font-display text-[1.85rem] leading-[1.22] font-extrabold text-[#15181e] sm:text-6xl sm:leading-[1.12]">
              {overrides.hero?.headingBn && locale === "bn" ? overrides.hero.headingBn : overrides.hero?.headingEn && locale === "en" ? overrides.hero.headingEn : t.home.heroTitle}
            </h1>

            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#5a6470] sm:mt-4 sm:line-clamp-none sm:text-lg">
              {t.home.heroSubtitle}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
              <RabbitButtonLink href="/booking" icon={CalendarCheck}>
                {t.home.heroCtaPrimary}
              </RabbitButtonLink>
              <RabbitButtonLink
                href={SITE_CONFIG.contact.phoneHref}
                icon={Phone}
                variant="outline"
                className="!border-[#d8d2e6] !bg-white/70 !text-[#2e2a4a] backdrop-blur-xs hover:!bg-white"
              >
                {pick({ bn: "কল করুন", en: "Call Us" })}
              </RabbitButtonLink>
            </div>

            <Link
              href="/about#guarantee"
              className="mt-5 flex max-w-lg items-center gap-3 rounded-2xl border border-[#7a5ae0]/25 bg-white/80 p-3.5 shadow-sm backdrop-blur-xs transition hover:border-[#7a5ae0]/50 hover:shadow-md sm:mt-6 sm:p-4"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#7a5ae0] text-white">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </span>
              <span>
                <span className="font-display block text-base font-extrabold text-[#232838] sm:text-lg">
                  {pick({ bn: "৫ দিনের ফ্রি সার্ভিস গ্যারান্টি", en: "5-Day Free Service Guarantee" })}
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-[#5a6470] sm:text-sm">
                  {pick({
                    bn: "৫ দিনের মধ্যে একই সমস্যা ফিরলে টেকনিশিয়ানের লেবার চার্জ সম্পূর্ণ ফ্রি (শর্ত প্রযোজ্য)।",
                    en: "If the same problem returns within 5 days, technician labour is completely free (terms apply).",
                  })}
                </span>
              </span>
            </Link>

            <div className="mt-10 hidden max-w-lg grid-cols-3 gap-6 border-t border-[#e3ddd2] pt-6 sm:grid">
              <div>
                <p className="font-display text-2xl font-bold text-[#7a5ae0]">
                  {fmtNum(SERVICES.length)}
                </p>
                <p className="text-xs text-[#5a6470]">
                  {pick({ bn: "বিশেষায়িত সার্ভিস", en: "Core Services" })}
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#7a5ae0]">
                  {locale === "bn" ? "৫ দিন" : "5 Days"}
                </p>
                <p className="text-xs text-[#5a6470]">
                  {pick({ bn: "ফ্রি সার্ভিস গ্যারান্টি", en: "Service Guarantee" })}
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#7a5ae0]">
                  {fmtNum("3")}
                </p>
                <p className="text-xs text-[#5a6470]">
                  {pick({ bn: "প্রপার্টি সেগমেন্ট", en: "Property Segments" })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Filter Bar directly below Hero */}
      <QuickFilterBar />

      {/* 3. Quick Category Icon Strip directly below Filter Bar */}
      <QuickCategoryStrip />


      {/* 5. Popular Services Showcase (Full-card clickable layout matching reference) */}
      <section className="bg-[var(--bg-subtle)]/50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
                {t.home.popularEyebrow}
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {t.home.popularTitle}
              </h2>
            </div>
            <RabbitButtonLink href="/services" icon={ArrowRight} variant="outline" className="!py-2 !text-xs">
              {t.home.viewAllServices}
            </RabbitButtonLink>
          </div>

          <div className="mb-3 flex items-center justify-between sm:hidden">
            <span className="text-xs font-semibold text-[var(--text-muted)]">
              {pick({ bn: "পাশে স্ক্রল করে আরও সার্ভিস দেখুন", en: "Scroll sideways for more services" })}
            </span>
            <span className="flex items-center gap-1.5">
              <button type="button" aria-label={pick({ bn: "আগের সার্ভিস", en: "Previous services" })} onClick={() => scrollPopular(-1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[#7a5ae0] shadow-xs active:scale-95">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button type="button" aria-label={pick({ bn: "আরও সার্ভিস দেখুন", en: "More services" })} onClick={() => scrollPopular(1)} className="flex h-9 items-center gap-1 rounded-full bg-[#7a5ae0] px-3 text-xs font-bold text-white shadow-xs active:scale-95">
                {pick({ bn: "আরও দেখুন", en: "More" })}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </span>
          </div>
          <div ref={popularTrackRef} className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
            {popularServices.map((service) => (
              <div key={service.slug} className="w-[82vw] shrink-0 snap-center sm:w-auto">
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Core Categories (No Property Type tab, clean cards with title, description & CTA) */}
      <section className="bg-[var(--bg-warm)] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
              {t.home.categoriesEyebrow}
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              {t.home.categoriesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
            {SERVICE_CATEGORIES.map((cat, i) => {
              const catOv = overrides.categories?.[cat.id];
              const catTitle =
                locale === "bn"
                  ? catOv?.titleBn || cat.title.bn
                  : catOv?.titleEn || cat.title.en;
              const catDesc =
                locale === "bn"
                  ? catOv?.descBn || cat.description.bn
                  : catOv?.descEn || cat.description.en;
              return (
              <Link
                key={cat.id}
                href={`/services?category=${cat.id}`}
                className={`${i===2?"col-span-2 justify-self-center w-[calc(50%-6px)] md:col-span-1 md:w-auto":""} group flex h-full flex-col overflow-hidden rounded-2xl md:rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#7a5ae0]/40 hover:shadow-lg`}
              >
                {cat.image && (
                  <div className="relative h-24 w-full overflow-hidden sm:h-52">
                    <Image src={catOv?.image || cat.image} alt={catTitle} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover object-center" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-3 pb-0 md:p-6 md:pb-0">
                  <div className="flex items-center justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl md:h-12 md:w-12 md:rounded-2xl bg-[var(--bg-subtle)] text-[#7a5ae0] dark:text-violet-300">
                      <ServiceIcon name={cat.iconName} className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-[#232838] px-3 py-1 text-xs font-semibold text-white">
                      {fmtNum(cat.code)}
                    </span>
                  </div>
                  <h3 className="font-display mt-2 min-h-10 text-sm font-bold leading-snug md:mt-4 md:min-h-14 md:text-xl text-[var(--text-primary)]">
                    {catTitle}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--text-muted)] md:mt-2 md:line-clamp-3 md:min-h-[4.5rem] md:text-sm">
                    {catDesc}
                  </p>
                </div>

                <div className="mt-3 px-3 pb-3 md:mt-6 md:px-6 md:pb-6">
                  <span className="flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#7a5ae0] px-3 py-2.5 text-xs font-bold text-white transition-colors group-hover:bg-[#6a4bd0] md:rounded-xl md:px-5 md:py-3 md:text-sm">
                    {pick({
                      bn: "বিস্তারিত জানুন",
                      en: "View Details",
                    })}
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </span>
                </div>
              </Link>
              );
            })}
          </div>
        </div>
        <SectionCta />
      </section>

      {/* 8. How It Works (Compact 2x2 on mobile) */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-6 text-center sm:mb-8">
          <p className="text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
            {t.servicesPage.workProcessTitle}
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            {pick({
              bn: "৪টি সহজ ধাপে নির্ভরযোগ্য সেবা",
              en: "Reliable Service in 4 Simple Steps",
            })}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {howItWorks.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3.5 shadow-xs sm:rounded-3xl sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7a5ae0]/10 text-[#7a5ae0] sm:h-11 sm:w-11 sm:rounded-2xl dark:text-violet-300">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>
                  <span className="font-display text-base font-bold text-[#7a5ae0]/40 sm:text-xl dark:text-violet-400/40">
                    {fmtNum(item.step)}
                  </span>
                </div>
                <h3 className="font-display mt-2.5 text-sm font-bold text-[var(--text-primary)] sm:mt-4 sm:text-base">
                  {pick(item.title)}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[var(--text-muted)] sm:mt-1.5 sm:line-clamp-none sm:text-xs">
                  {pick(item.desc)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. Home Team Section */}
      <HomeTeamSection />
      <SectionCta hideBooking />

      {/* 10. 5-Day Guarantee Spotlight */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[#232838] text-white lg:grid-cols-12">
          <div className="p-7 sm:p-10 lg:col-span-7">
            <p className="text-xs font-bold tracking-wider text-violet-300 uppercase">
              {t.home.guaranteeHeading}
            </p>
            <h2 className="font-display mt-2 text-2xl font-extrabold sm:text-3xl">
              {pick(SITE_CONFIG.guarantee.title)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {pick({
                bn: "Rabbit Service—আবাসিক ও বাণিজ্যিক প্রপার্টির মেরামত, রক্ষণাবেক্ষণ, সংস্কার ও নতুন নির্মাণে একটি পূর্ণাঙ্গ প্রপার্টি সলিউশন। দক্ষ টেকনিশিয়ান ও অভিজ্ঞ কর্মীদের মাধ্যমে আমরা নিশ্চিত করি মানসম্মত কাজ, দ্রুত সেবা ও নির্ভরযোগ্য সমাধান।",
                en: "Rabbit Service is a complete property solution for residential and commercial repair, maintenance, renovation and new construction. Through skilled technicians and experienced staff, we ensure quality work, fast service and reliable solutions.",
              })}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {pick(SITE_CONFIG.guarantee.summary)}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {SITE_CONFIG.guarantee.terms.map((term, i) => (
                <li key={i} className="flex gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                  <span>{pick(term)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <RabbitButtonLink href="/about#guarantee" icon={ShieldCheck}>
                {t.common.learnMore}
              </RabbitButtonLink>
              <RabbitButtonLink href="/track-booking" icon={SearchCheck} variant="outline">
                {t.nav.trackBooking}
              </RabbitButtonLink>
            </div>
          </div>

          <div className="h-64 lg:col-span-5 lg:h-full">
            <Image
              src="/images/categories/guarantee-team.svg"
              alt="Rabbit Service team working inside a building"
              width={800}
              height={600}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 11. Interactive Coverage Area + Map Section */}
      <CoverageMapSection />

      {/* 12. Animated FAQ Section */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
            {t.home.faqEyebrow}
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            {t.home.faqTitle}
          </h2>
        </div>

        <FaqAccordion items={faqs} />
      </section>

      {/* 13. Bottom Conversion CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#232838] bg-linear-to-r from-[#232838] via-[#2E2A4A] to-[#232838] px-6 py-12 text-center text-white sm:px-12">
          <p className="text-xs font-semibold tracking-wider text-violet-300 uppercase">
            One Call. Complete Property Solutions.
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">
            {t.home.bottomCtaTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
            {t.home.bottomCtaSubtitle}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <RabbitButtonLink href="/booking" icon={CalendarCheck}>
              {pick({ bn: "সেবা বুক করুন", en: "Book a Service" })}
            </RabbitButtonLink>
            <a href={SITE_CONFIG.contact.phoneHref} className="rabbit-btn-outline text-sm">
              <Phone className="rabbit-btn-icon h-4 w-4 text-[#7a5ae0]" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
