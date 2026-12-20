"use client";

import Image from "next/image";
import Link from "next/link";
import {
  CalendarCheck,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { RabbitButtonLink } from "@/components/ui/RabbitButton";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import { PaymentMethods } from "@/components/ui/PaymentMethods";

export default function ContactPage() {
  const { t, pick } = useI18n();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
      <div className="mb-6 sm:mb-10">
        <p className="text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
          {t.nav.contact}
        </p>
        <h1 className="font-display mt-1 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          {t.booking.directContactTitle}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
          {pick({
            bn: "যেকোনো হোম মেইনটেন্যান্স, রিপেয়ার বা প্রপার্টি সলিউশনের জন্য সরাসরি কল করুন, হোয়াটসঅ্যাপে যোগাযোগ করুন অথবা অনলাইনে বুকিং দিন।",
            en: "Reach out directly by phone, WhatsApp, or email—or submit an online service booking in 3 quick steps.",
          })}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Contact Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
          <a
            href={SITE_CONFIG.contact.phoneHref}
            className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 flex items-center gap-3 shadow-xs transition-all hover:border-[#7a5ae0]/50 hover:shadow-md"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[#7a5ae0] dark:text-violet-300">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </div>
            <div><p className="text-xs font-semibold text-[var(--text-muted)]">
              {t.nav.callForService}
            </p>
            <p className="font-display mt-1 text-xl font-bold text-[var(--text-primary)]">
              {SITE_CONFIG.contact.phoneDisplay}
            </p></div>
          </a>

          <a
            href={SITE_CONFIG.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 flex items-center gap-3 shadow-xs transition-all hover:border-emerald-500/50 hover:shadow-md"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div><p className="text-xs font-semibold text-[var(--text-muted)]">WhatsApp</p>
            <p className="font-display mt-1 text-xl font-bold text-[var(--text-primary)]">
              {SITE_CONFIG.contact.whatsappDisplay}
            </p></div>
          </a>

          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 flex items-center gap-3 shadow-xs transition-all hover:border-[#7a5ae0]/50 hover:shadow-md"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[#7a5ae0] dark:text-violet-300">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <div><p className="text-xs font-semibold text-[var(--text-muted)]">Email</p>
            <p className="font-display mt-1 text-lg font-bold text-[var(--text-primary)]">
              {SITE_CONFIG.contact.email}
            </p></div>
          </a>

          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 flex items-center gap-3 shadow-xs">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[#7a5ae0] dark:text-violet-300">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div><p className="text-xs font-semibold text-[var(--text-muted)]">
              {pick({ bn: "সেবার সময়", en: "Service Hours" })}
            </p>
            <p className="font-display mt-1 text-base font-bold text-[var(--text-primary)]">
              {pick(SITE_CONFIG.contact.hours)}
            </p></div>
          </div>

          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 shadow-xs sm:col-span-2">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#7a5ae0]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-[var(--text-muted)]">
                  {pick({ bn: "অফিস ঠিকানা", en: "Office Address" })}
                </p>
                <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                  {pick(SITE_CONFIG.contact.address)}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border-color)] pt-4">
              <a href={SITE_CONFIG.contact.facebookHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0866FF] shadow-sm ring-1 ring-black/10">
                <Image src="/images/brands/facebook.svg" alt="" width={18} height={18} className="h-[18px] w-[18px]" />
                Facebook
              </a>
              <a href={SITE_CONFIG.contact.instagramHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#D300C5] shadow-sm ring-1 ring-black/10">
                <Image src="/images/brands/instagram.svg" alt="" width={18} height={18} className="h-[18px] w-[18px]" />
                Instagram
              </a>
            </div>
            <div className="mt-4 border-t border-[var(--border-color)] pt-4">
              <p className="mb-2 text-xs font-semibold text-[var(--text-muted)]">
                {t.home.coverageEyebrow}
              </p>
              <div className="flex flex-wrap gap-2">
                {SITE_CONFIG.contact.coverageAreas.map((area, i) => (
                  <span
                    key={i}
                    className="rounded-full border border-[var(--border-color)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {pick(area)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right CTA Card */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-7">
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
              {t.booking.title}
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">{t.booking.subtitle}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <RabbitButtonLink href="/booking" icon={CalendarCheck}>
                {t.nav.bookNow}
              </RabbitButtonLink>
              <Link href="/track-booking" className="rabbit-btn-outline text-sm">
                {t.nav.trackBooking}
              </Link>
            </div>
            <div className="mt-6 border-t border-[var(--border-color)] pt-5">
              <PaymentMethods />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
