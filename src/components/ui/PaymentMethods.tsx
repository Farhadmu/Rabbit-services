"use client";

import Image from "next/image";
import { Banknote } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

/**
 * Payment methods we accept — display only, no online payment is taken here.
 * Official brand logos on clean white badges so customers recognise each
 * method at a glance.
 */
const LOGOS = [
  { src: "/images/brands/bkash.svg", label: "bKash", width: 64 },
  { src: "/images/brands/nagad.svg", label: "Nagad", width: 58 },
  { src: "/images/brands/rocket.svg", label: "Rocket", width: 52 },
  { src: "/images/brands/visa.svg", label: "Visa", width: 44 },
  { src: "/images/brands/mastercard.svg", label: "Mastercard", width: 40 },
] as const;

export function PaymentMethods({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  const { pick } = useI18n();

  const badge =
    "inline-flex h-10 items-center gap-1.5 rounded-xl bg-white px-3 shadow-sm ring-1 ring-black/5";

  return (
    <div>
      <p className={`text-xs font-bold tracking-wide ${dark ? "text-slate-300" : "text-slate-500"}`}>
        {pick({ bn: "পেমেন্ট মাধ্যম — কাজ শেষে পেমেন্ট করুন", en: "Payment methods — pay after the work" })}
      </p>
      <div className={`flex flex-wrap items-center gap-2 ${compact ? "mt-2" : "mt-3"}`}>
        <span className={badge} title="Cash on Delivery">
          <Banknote className="h-5 w-5 text-emerald-600" aria-hidden="true" />
          <span className="text-[13px] font-extrabold text-emerald-700">
            {pick({ bn: "নগদ টাকা", en: "Cash" })}
          </span>
        </span>
        {LOGOS.map((logo) => (
          <span key={logo.label} className={badge} title={logo.label}>
            <Image
              src={logo.src}
              alt={logo.label}
              width={logo.width}
              height={28}
              className="h-7 w-auto object-contain"
              style={{ maxWidth: logo.width }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
