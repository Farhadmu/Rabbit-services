"use client";

import Image from "next/image";
import { RABBIT_LOGO_FULL_WHITE } from "@/lib/brand-logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Clock, Mail, MapPin, Phone } from "lucide-react";
import { SERVICE_CATEGORIES, SERVICES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import { PaymentMethods } from "@/components/ui/PaymentMethods";
import { useContentOverrides } from "@/lib/content-overrides";

export function Footer() {
  const pathname = usePathname();
  const { locale, t, pick } = useI18n();
  const overrides = useContentOverrides();
  const featuredServices = SERVICES.slice(0, 2);
  const hideMobileStickyBar = pathname === "/booking" || pathname === "/track-booking";
  const showMobileBar = !hideMobileStickyBar;


  return (
    <>
      <footer className="relative overflow-hidden border-t border-[var(--border-color)] bg-[#090D1C] text-slate-200">
        {/* Background Photo + High-Contrast Dark Overlay */}
        <Image
          src="/images/categories/cat-construction.svg"
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none object-cover object-center opacity-35"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#090D1C]/80 via-[#0B1024]/86 to-[#070A16]/92"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-24 sm:px-6 md:pb-12 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand + Social Icons */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="flex items-center">
                  <Image
                    src={RABBIT_LOGO_FULL_WHITE}
                    alt="Rabbit Service"
                    width={720}
                    height={218}
                    className="object-contain" style={{ width: 160, height: "auto" }}
                  />
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                {pick({
                  bn: "বাসা, অফিস ও নতুন নির্মিত প্রপার্টির মেরামত, রক্ষণাবেক্ষণ, ইন্সটলেশন ও সম্পূর্ণ প্রপার্টি সলিউশন।",
                  en: "Complete home maintenance, repairs, installations, and property solutions for residential, commercial, and new construction properties.",
                })}
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={SITE_CONFIG.contact.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rabbit Service Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm transition-transform hover:scale-105"
                >
                  <Image src="/images/brands/facebook.svg" alt="" width={24} height={24} className="h-6 w-6" />
                </a>
                <a
                  href={SITE_CONFIG.contact.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rabbit Service Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm transition-transform hover:scale-105"
                >
                  <Image src="/images/brands/instagram.svg" alt="" width={24} height={24} className="h-6 w-6" />
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-display mb-3 text-sm font-semibold text-white">
                {t.footer.servicesHeading}
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {SERVICE_CATEGORIES.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/services?category=${cat.id}`}
                      className="transition-colors hover:text-violet-300"
                    >
                      {pick(cat.title)}
                    </Link>
                  </li>
                ))}
                {featuredServices.map((srv) => (
                  <li key={srv.slug}>
                    <Link
                      href={`/services/${srv.slug}`}
                      className="transition-colors hover:text-violet-300"
                    >
                      {pick(srv.title)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-display mb-3 text-sm font-semibold text-white">
                {t.footer.quickLinksHeading}
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>
                  <Link href="/services" className="transition-colors hover:text-violet-300">
                    {t.nav.services}
                  </Link>
                </li>
                <li>
                  <Link href="/team" className="transition-colors hover:text-violet-300">
                    {t.nav.team}
                  </Link>
                </li>
                <li>
                  <Link href="/track-booking" className="transition-colors hover:text-violet-300">
                    {t.nav.trackBooking}
                  </Link>
                </li>
                <li>
                  <Link href="/about#guarantee" className="transition-colors hover:text-violet-300">
                    {t.footer.guaranteeTermsLink}
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="transition-colors hover:text-violet-300">
                    {t.nav.about}
                  </Link>
                </li>
                <li>
                  <Link href="/technician/apply" className="transition-colors hover:text-violet-300">
                    {pick({ bn: "Become a Technician", en: "Become a Technician" })}
                  </Link>
                </li>
                <li>
                  <Link href="/technician" className="transition-colors hover:text-violet-300">
                    {pick({ bn: "টেকনিশিয়ান পোর্টাল", en: "Technician Portal" })}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-display mb-3 text-sm font-semibold text-white">
                {t.footer.contactHeading}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                  <a href={SITE_CONFIG.contact.phoneHref} className="hover:text-violet-300">
                    {overrides.contact?.phoneDisplay || SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                  <a href={`mailto:${overrides.contact?.email || SITE_CONFIG.contact.email}`} className="hover:text-violet-300">
                    {overrides.contact?.email || SITE_CONFIG.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                  <span>
                    {locale === "bn"
                      ? overrides.contact?.addressBn || SITE_CONFIG.contact.address.bn
                      : SITE_CONFIG.contact.address.en}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                  <span>{pick(SITE_CONFIG.contact.hours)}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex justify-center border-t border-white/10 pt-6">
            <PaymentMethods dark />
          </div>
          <div className="mt-6 text-center text-xs text-slate-400">
            <p>{t.footer.copyright}</p>
          </div>
        </div>
      </footer>


      {/* Mobile Sticky Bottom 2-Button Bar: Call | Book (hidden on /booking & /track-booking) */}
      {!hideMobileStickyBar && (
        <div
          className={`fixed right-0 bottom-0 left-0 z-40 border-t border-[var(--border-color)] bg-[var(--bg-surface)]/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md transition-all duration-300 ease-out motion-reduce:transition-none md:hidden ${
            showMobileBar
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-full opacity-0"
          }`}
        >
          <div className="mx-auto flex max-w-md items-center gap-2.5">
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="rabbit-btn-outline min-h-[48px] flex-1 whitespace-nowrap !rounded-xl !px-3 !py-2.5 text-sm"
            >
              <Phone className="rabbit-btn-icon h-4 w-4 shrink-0 text-[#7a5ae0] dark:text-violet-400" aria-hidden="true" />
              <span>{pick({ bn: "কল করুন", en: "Call Now" })}</span>
            </a>
            <Link
              href="/booking"
              className="rabbit-btn min-h-[48px] flex-[1.2] whitespace-nowrap !rounded-xl !px-3 !py-2.5 text-sm"
            >
              <CalendarCheck className="rabbit-btn-icon h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.nav.bookNow}</span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
