"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { MapPin, Search, Wrench } from "lucide-react";
import { ModernSelect } from "@/components/ui/ModernSelect";
import { SERVICES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";

export function QuickFilterBar() {
  const router = useRouter();
  const { pick } = useI18n();
  const [serviceSlug, setServiceSlug] = useState("");
  const [area, setArea] = useState("");

  const serviceOptions = SERVICES.map((s) => ({
    value: s.slug,
    label: pick(s.title),
  }));

  const areaOptions = SITE_CONFIG.contact.coverageAreas.map((a) => ({
    value: a.en,
    label: pick(a),
  }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (serviceSlug) params.set("service", serviceSlug);
    if (area) params.set("area", area);
    const qs = params.toString();

    if (serviceSlug) {
      router.push(`/booking?${qs}`);
    } else {
      router.push(qs ? `/services?${qs}` : "/services");
    }
  };

  return (
    <section className="relative z-30 mx-auto mt-6 max-w-6xl px-4 sm:-mt-8 sm:px-6 lg:px-8">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-2.5 rounded-2xl border border-[#7a5ae0]/35 bg-[#232838] bg-linear-to-r from-[#232838] via-[#2E2A4A] to-[#3D3570] p-3.5 shadow-2xl sm:gap-3 sm:p-5 lg:flex-row lg:items-center"
      >
        <div className="shrink-0 pr-2 text-white">
          <p className="text-xs font-semibold tracking-wider text-violet-300 uppercase">
            {pick({ bn: "দ্রুত বুকিং", en: "Quick Booking" })}
          </p>
          <p className="font-display text-base font-bold sm:text-lg">
            {pick({ bn: "আপনার প্রয়োজনীয় সার্ভিস খুঁজুন", en: "Find the service you need" })}
          </p>
        </div>

        <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
          <ModernSelect
            value={serviceSlug}
            onChange={setServiceSlug}
            options={serviceOptions}
            placeholder={pick({ bn: "সার্ভিস নির্বাচন করুন", en: "Select a service" })}
            searchPlaceholder={pick({ bn: "সার্ভিস খুঁজুন...", en: "Search services..." })}
            icon={Wrench}
            ariaLabel={pick({ bn: "সার্ভিস বেছে নিন", en: "Choose a service" })}
          />

          <ModernSelect
            value={area}
            onChange={setArea}
            options={areaOptions}
            placeholder={pick({ bn: "এলাকা নির্বাচন করুন", en: "Select an area" })}
            searchPlaceholder={pick({ bn: "এলাকা খুঁজুন...", en: "Search areas..." })}
            icon={MapPin}
            ariaLabel={pick({ bn: "এলাকা বেছে নিন", en: "Choose an area" })}
          />
        </div>

        <button
          type="submit"
          className="rabbit-btn min-h-[48px] shrink-0 !rounded-xl !px-6 !py-3 text-sm"
        >
          <span>
            {serviceSlug
              ? pick({ bn: "বুক করুন", en: "Book Now" })
              : pick({ bn: "সার্ভিস খুঁজুন", en: "Find Service" })}
          </span>
          <Search className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}
