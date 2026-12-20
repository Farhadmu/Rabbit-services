"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CalendarCheck, Check, Clock3, Eye, Phone, Share2 } from "lucide-react";
import { RABBIT_LOGO_ICON } from "@/lib/brand-logo";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import type { ServiceItem } from "@/types/booking";
import { useContentOverrides } from "@/lib/content-overrides";
import { useEffect } from "react";

function getServiceImageFallback(service: ServiceItem): string {
  if (service.categoryId === "property-maintenance-support") {
    return "/images/service-interior-renovation.jpg";
  }
  if (service.categoryId === "new-construction-installation") {
    return "/images/solutions-commercial.jpg";
  }
  if (
    service.slug.includes("electrical") ||
    service.slug.includes("plumbing") ||
    service.slug.includes("sanitary") ||
    service.slug.includes("water")
  ) {
    return "/images/service-electrical-plumbing.jpg";
  }
  return "/images/hero-ac-service.jpg";
}

export function ServiceCard({ service, area }: { service: ServiceItem; area?: string }) {
  const { t, pick } = useI18n();
  const [copied, setCopied] = useState(false);
  const fallbackSrc = getServiceImageFallback(service);
  const overrides = useContentOverrides();
  const ov = overrides.services?.[service.slug];
  const title = { bn: ov?.titleBn || service.title.bn, en: ov?.titleEn || service.title.en };
  const desc = { bn: ov?.descBn || service.shortDescription.bn, en: ov?.descEn || service.shortDescription.en };
  const [imgSrc, setImgSrc] = useState(service.image || fallbackSrc);
  useEffect(() => { if (ov?.image) setImgSrc(ov.image); }, [ov?.image]);

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}/services/${service.slug}`
        : `/services/${service.slug}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: pick(service.title), url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      // Ignore user cancel
    }
  };

  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#7a5ae0]/45 hover:shadow-xl">
      <div>
        {/* Edge-to-edge flush image */}
        <div className="relative h-52 w-full overflow-hidden bg-[var(--bg-subtle)] sm:h-56">
          <Image
            src={imgSrc}
            alt={pick(title)}
            fill
            sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => {
              if (imgSrc !== fallbackSrc) setImgSrc(fallbackSrc);
            }}
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />

          {/* Rabbit brand badge */}
          <span className="absolute bottom-2.5 left-2.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/92 shadow-md ring-1 ring-black/5 backdrop-blur-sm">
            <Image src={RABBIT_LOGO_ICON} alt="" width={256} height={173} className="h-6 w-6 object-contain" />
          </span>

          {/* Top-right floating circular icons (44x44px hit area on Share; Eye hidden on mobile) */}
          <div className="relative z-10 flex flex-col items-end gap-1.5 p-2">
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share service"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm backdrop-blur-xs transition-transform hover:scale-105 hover:text-[#7a5ae0] dark:bg-[#121215]/90 dark:text-slate-200">
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                )}
              </span>
            </button>

            <Link
              href={`/services/${service.slug}`}
              aria-label={t.common.viewDetails}
              className="hidden h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm backdrop-blur-xs transition-transform hover:scale-105 hover:text-[#7a5ae0] sm:inline-flex dark:bg-[#121215]/90 dark:text-slate-200"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Title + Short Price Line (Stretched link makes entire card clickable) */}
        <div className="px-4 pt-4 sm:px-5">
          <h3 className="font-display text-lg sm:text-base font-bold leading-snug text-[var(--text-primary)] group-hover:text-[#7a5ae0] dark:group-hover:text-violet-300">
            <Link
              href={`/services/${service.slug}`}
              className="after:absolute after:inset-0 focus:outline-none"
            >
              {pick(title)}
            </Link>
          </h3>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-muted)]">
            {pick(desc)}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[var(--text-muted)]">
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="relative z-10 inline-flex items-center gap-1.5 font-semibold text-[#7a5ae0] hover:underline dark:text-violet-300"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {t.common.priceOnRequest}
            </a>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7a5ae0]/10 px-3 py-1 text-[12px] font-semibold tracking-wide text-[#7557d9] ring-1 ring-[#7a5ae0]/20 dark:bg-violet-400/10 dark:text-violet-200">
              <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
              {pick(service.demoDuration)}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Buttons (z-10 sits above stretched card link) */}
      <div className="relative z-10 mt-4 flex items-center gap-2.5 px-4 pb-4 sm:px-5 sm:pb-5">
        <Link
          href={`/services/${service.slug}`}
          className="rabbit-btn-outline min-h-[44px] !rounded-xl !px-3.5 !py-2.5 text-sm sm:text-xs"
        >
          <ArrowRight className="rabbit-btn-icon h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          <span>{t.common.viewDetails}</span>
        </Link>
        <Link
          href={`/booking?service=${service.slug}${area ? `&area=${encodeURIComponent(area)}` : ""}`}
          className="rabbit-btn min-h-[44px] flex-1 !rounded-xl !px-3.5 !py-2.5 text-sm sm:text-xs"
        >
          <CalendarCheck className="rabbit-btn-icon h-4 w-4 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          <span>{t.nav.bookNow}</span>
        </Link>
      </div>
    </article>
  );
}
