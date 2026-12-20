"use client";

import Link from "next/link";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";

export function SectionCta({ hideBooking = false }: { hideBooking?: boolean }) {
  const { t } = useI18n();

  return (
    <div className="mx-auto mt-6 max-w-7xl px-4 sm:hidden">
      <div className="flex items-center gap-2.5">
        {!hideBooking && (
          <Link
            href="/booking"
            className="rabbit-btn min-h-[44px] flex-1 !rounded-xl !px-4 !py-2.5 text-sm"
          >
            <CalendarCheck className="rabbit-btn-icon h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.bookNow}</span>
          </Link>
        )}
        <a
          href={SITE_CONFIG.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`rabbit-btn-outline min-h-[44px] !rounded-xl !px-4 !py-2.5 text-sm ${hideBooking ? "flex-1" : ""}`}
        >
          <MessageCircle className="rabbit-btn-icon h-4 w-4 text-emerald-600" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
