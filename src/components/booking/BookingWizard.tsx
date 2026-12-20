"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Building2,
  Copy,
  HardHat,
  Home,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  SearchCheck,
  Send,
  Share2,
  ShieldCheck,
} from "lucide-react";
import { TurnstileWidget } from "@/components/booking/TurnstileWidget";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { PaymentMethods } from "@/components/ui/PaymentMethods";
import { getServiceBySlug, SERVICE_CATEGORIES, SERVICES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { toBnDigits } from "@/lib/numerals";
import { isValidBdPhone, normalizeBdPhone, toEnglishDigits } from "@/lib/phone";
import { useI18n } from "@/lib/i18n/context";
import type { PropertyType, ServiceCategoryId } from "@/types/booking";

const DRAFT_STORAGE_KEY = "rabbit_booking_draft_v1";

type ScheduleSlotId = "asap" | "morning" | "afternoon" | "evening" | "night";

const SCHEDULE_SLOTS: Array<{ id: ScheduleSlotId; label: { bn: string; en: string } }> = [
  { id: "asap", label: { bn: "যত দ্রুত সম্ভব", en: "As soon as possible" } },
  { id: "morning", label: { bn: "সকাল ৮–১২", en: "Morning 8–12" } },
  { id: "afternoon", label: { bn: "দুপুর ১২–৪", en: "Afternoon 12–4" } },
  { id: "evening", label: { bn: "বিকেল ৪–৮", en: "Evening 4–8" } },
  { id: "night", label: { bn: "সন্ধ্যা ৮–১০", en: "Night 8–10" } },
];
 
const PROPERTY_OPTIONS: Array<{ id: PropertyType; icon: typeof Home }> = [
  { id: "residential", icon: Home },
  { id: "commercial", icon: Building2 },
  { id: "new-construction", icon: HardHat },
];

// Property type অনুযায়ী category সাজানো: সবচেয়ে প্রাসঙ্গিক category আগে
const CATEGORY_ORDER: Record<PropertyType, ServiceCategoryId[]> = {
  residential: ["home-repair-care", "property-maintenance-support", "new-construction-installation"],
  commercial: ["property-maintenance-support", "home-repair-care", "new-construction-installation"],
  "new-construction": ["new-construction-installation", "home-repair-care", "property-maintenance-support"],
};

function createIdempotencyKey(): string {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatScheduleDate(isoDate: string, locale: "bn" | "en"): string {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return isoDate;
  const dt = new Date(y, m - 1, d);
  try {
    const formatted = new Intl.DateTimeFormat(locale === "bn" ? "bn-BD" : "en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(dt);
    return locale === "bn" ? toBnDigits(formatted) : formatted;
  } catch {
    return isoDate;
  }
}

function resolveInitialArea(rawArea: string): string {
  const trimmed = rawArea.trim();
  if (!trimmed) return "";
  const lower = trimmed.toLowerCase();
  const match = SITE_CONFIG.contact.coverageAreas.find(
    (a) => a.en.toLowerCase() === lower || a.bn.toLowerCase() === lower
  );
  return match ? match.en : "other";
}

interface BookingDraft {
  step?: 1 | 2 | 3;
  propertyType?: PropertyType;
  categoryId?: ServiceCategoryId;
  serviceSlug?: string;
  selectedArea?: string;
  propertyAddress?: string;
  scheduleDate?: string;
  scheduleSlot?: ScheduleSlotId | "";
  issueDescription?: string;
  customerName?: string;
  phone?: string;
  email?: string;
}

export function BookingWizard() {
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get("service") || "";
  const initialAreaParam = searchParams.get("area") || "";
  const preselected = getServiceBySlug(initialSlug);

  const { locale, t, pick } = useI18n();
  const fmtNum = (val: string | number) => (locale === "bn" ? toBnDigits(val) : String(val));

  const wizardRef = useRef<HTMLDivElement>(null);
  const errorAlertRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const addressRef = useRef<HTMLTextAreaElement>(null);
  const scheduleDateRef = useRef<HTMLInputElement>(null);
  const scheduleSlotRef = useRef<HTMLDivElement>(null);
  const issueRef = useRef<HTMLTextAreaElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<1 | 2 | 3>(preselected ? 2 : 1);
  const [propertyType, setPropertyType] = useState<PropertyType>(
    preselected?.categoryId === "new-construction-installation"
      ? "new-construction"
      : "residential"
  );
  const [categoryId, setCategoryId] = useState<ServiceCategoryId>(
    preselected?.categoryId || "home-repair-care"
  );
  const [serviceSlug, setServiceSlug] = useState<string>(
    preselected?.slug || SERVICES[0].slug
  );

  const [selectedArea, setSelectedArea] = useState<string>(() =>
    resolveInitialArea(initialAreaParam)
  );
  const [propertyAddress, setPropertyAddress] = useState<string>(() => {
    const resolved = resolveInitialArea(initialAreaParam);
    return resolved === "other" ? initialAreaParam.trim() : "";
  });
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleSlot, setScheduleSlot] = useState<ScheduleSlotId | "">("");
  const [issueDescription, setIssueDescription] = useState("");

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");

  const [idempotencyKey, setIdempotencyKey] = useState("");
  const [draftLoaded, setDraftLoaded] = useState(false);

  const [summaryOpen, setSummaryOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [createdBooking, setCreatedBooking] = useState<{
    booking_id: string;
    status: string;
    service_name: string;
    composedSchedule: string;
  } | null>(null);

  useEffect(() => {
    setIdempotencyKey((prev) => prev || createIdempotencyKey());
  }, []);

  // Sync URL query params if user navigates while already on /booking
  useEffect(() => {
    if (preselected) {
      setServiceSlug(preselected.slug);
      setCategoryId(preselected.categoryId);
      setPropertyType(
        preselected.categoryId === "new-construction-installation"
          ? "new-construction"
          : "residential"
      );
      setStep(2);
    }
  }, [preselected]);

  useEffect(() => {
    if (initialAreaParam) {
      const resolved = resolveInitialArea(initialAreaParam);
      setSelectedArea(resolved);
      if (resolved === "other") {
        setPropertyAddress(initialAreaParam.trim());
      }
    }
  }, [initialAreaParam]);

  // Restore draft from sessionStorage when ?service= does not override it
  useEffect(() => {
    try {
      if (!preselected) {
        const raw = sessionStorage.getItem(DRAFT_STORAGE_KEY);
        if (raw) {
          const draft = JSON.parse(raw) as BookingDraft;
          if (draft.propertyType) setPropertyType(draft.propertyType);
          if (draft.categoryId) setCategoryId(draft.categoryId);
          if (draft.serviceSlug && getServiceBySlug(draft.serviceSlug)) {
            setServiceSlug(draft.serviceSlug);
          }
          if (!initialAreaParam && draft.selectedArea) setSelectedArea(draft.selectedArea);
          if (!initialAreaParam && draft.propertyAddress) {
            setPropertyAddress(draft.propertyAddress);
          }
          if (draft.scheduleDate) setScheduleDate(draft.scheduleDate);
          if (draft.scheduleSlot) setScheduleSlot(draft.scheduleSlot);
          if (draft.issueDescription) setIssueDescription(draft.issueDescription);
          if (draft.customerName) setCustomerName(draft.customerName);
          if (draft.phone) setPhone(draft.phone);
          if (draft.email) setEmail(draft.email);
          if (draft.step === 1 || draft.step === 2 || draft.step === 3) {
            setStep(draft.step);
          }
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setDraftLoaded(true);
    }
  }, [preselected, initialAreaParam]);

  // Save draft debounced
  useEffect(() => {
    if (!draftLoaded || createdBooking) return;
    const timer = setTimeout(() => {
      try {
        const draft: BookingDraft = {
          step,
          propertyType,
          categoryId,
          serviceSlug,
          selectedArea,
          propertyAddress,
          scheduleDate,
          scheduleSlot,
          issueDescription,
          customerName,
          phone,
          email,
        };
        sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
      } catch {
        // Ignore storage errors
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [
    draftLoaded,
    createdBooking,
    step,
    propertyType,
    categoryId,
    serviceSlug,
    selectedArea,
    propertyAddress,
    scheduleDate,
    scheduleSlot,
    issueDescription,
    customerName,
    phone,
    email,
  ]);

  const scrollWizardIntoView = () => {
    if (typeof window === "undefined" || !wizardRef.current) return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    wizardRef.current.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  };

  const goToStep = (next: 1 | 2 | 3) => {
    setErrorMsg(null);
    setFieldErrors({});
    setStep(next);
    requestAnimationFrame(() => scrollWizardIntoView());
  };

  const clearFieldError = (key: string) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
  };

  const orderedCategories = useMemo(
    () =>
      CATEGORY_ORDER[propertyType]
        .map((id) => SERVICE_CATEGORIES.find((c) => c.id === id))
        .filter((c): c is (typeof SERVICE_CATEGORIES)[number] => Boolean(c)),
    [propertyType]
  );

  const categoryServices = useMemo(
    () =>
      SERVICES.filter(
        (s) => s.categoryId === categoryId && s.propertyTypes.includes(propertyType)
      ),
    [categoryId, propertyType]
  );

  const selectedService = getServiceBySlug(serviceSlug) || categoryServices[0];

  const handleCategoryChange = (nextCat: ServiceCategoryId) => {
    setCategoryId(nextCat);
    const firstInCat = SERVICES.find(
      (s) => s.categoryId === nextCat && s.propertyTypes.includes(propertyType)
    );
    if (firstInCat) setServiceSlug(firstInCat.slug);
  };

  const handlePropertyTypeChange = (nextType: PropertyType) => {
    setPropertyType(nextType);
    // প্রপার্টির ধরন অনুযায়ী সবচেয়ে প্রাসঙ্গিক category ও তার প্রথম service আসবে
    for (const catId of CATEGORY_ORDER[nextType]) {
      const first = SERVICES.find(
        (s) => s.categoryId === catId && s.propertyTypes.includes(nextType)
      );
      if (first) {
        setCategoryId(catId);
        setServiceSlug(first.slug);
        break;
      }
    }
  };

  const areaDisplay = useMemo(() => {
    if (!selectedArea || selectedArea === "other") return "";
    const found = SITE_CONFIG.contact.coverageAreas.find((a) => a.en === selectedArea);
    return found ? pick(found) : selectedArea;
  }, [selectedArea, pick]);

  const composedAddress = useMemo(() => {
    const addr = propertyAddress.trim();
    if (areaDisplay && addr) return `${areaDisplay}, ${addr}`;
    if (areaDisplay) return areaDisplay;
    return addr;
  }, [areaDisplay, propertyAddress]);

  const composedSchedule = useMemo(() => {
    if (!scheduleSlot) return "";
    const slotObj = SCHEDULE_SLOTS.find((s) => s.id === scheduleSlot);
    const slotLabel = slotObj ? pick(slotObj.label) : "";
    if (scheduleSlot === "asap") {
      return scheduleDate
        ? `${formatScheduleDate(scheduleDate, locale)} · ${slotLabel}`
        : slotLabel;
    }
    const datePart = formatScheduleDate(scheduleDate, locale);
    return datePart ? `${datePart} · ${slotLabel}` : slotLabel;
  }, [scheduleSlot, scheduleDate, locale, pick]);

  const focusAndScroll = (el: HTMLElement | null) => {
    if (!el) return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    el.focus({ preventScroll: true });
  };

  const handleNextFromStep1 = () => {
    goToStep(2);
  };

  const handleNextFromStep2 = () => {
    const nextErrors: Record<string, string> = {};
    let firstTarget: HTMLElement | null = null;

    if (!selectedArea) {
      nextErrors.area =
        locale === "bn"
          ? "অনুগ্রহ করে একটি এলাকা নির্বাচন করুন।"
          : "Please select your service area.";
      firstTarget = firstTarget || areaRef.current;
    }

    if (composedAddress.trim().length < 5) {
      nextErrors.address =
        locale === "bn"
          ? "অনুগ্রহ করে বাসা/অফিসের পূর্ণ ঠিকানা লিখুন (কমপক্ষে ৫ অক্ষর)।"
          : "Please enter a complete address (at least 5 characters).";
      firstTarget = firstTarget || addressRef.current;
    }

    if (!scheduleSlot) {
      nextErrors.scheduleSlot =
        locale === "bn"
          ? "অনুগ্রহ করে পছন্দের সময়সূচি বেছে নিন।"
          : "Please select a preferred time slot.";
      firstTarget = firstTarget || scheduleSlotRef.current;
    } else if (scheduleSlot !== "asap" && !scheduleDate) {
      nextErrors.scheduleDate =
        locale === "bn"
          ? "অনুগ্রহ করে পছন্দের তারিখ নির্বাচন করুন।"
          : "Please select a preferred date.";
      firstTarget = firstTarget || scheduleDateRef.current;
    }

    if (issueDescription.trim().length < 5) {
      nextErrors.issue =
        locale === "bn"
          ? "অনুগ্রহ করে সমস্যার সংক্ষিপ্ত বিবরণ দিন (কমপক্ষে ৫ অক্ষর)।"
          : "Please briefly describe the issue (at least 5 characters).";
      firstTarget = firstTarget || issueRef.current;
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      focusAndScroll(firstTarget);
      return;
    }

    goToStep(3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const nextErrors: Record<string, string> = {};
    let firstTarget: HTMLElement | null = null;

    if (customerName.trim().length < 2) {
      nextErrors.name =
        locale === "bn"
          ? "অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।"
          : "Please enter your full name (at least 2 characters).";
      firstTarget = firstTarget || nameRef.current;
    }

    const normalizedPhone = normalizeBdPhone(toEnglishDigits(phone));
    if (!isValidBdPhone(normalizedPhone)) {
      nextErrors.phone =
        locale === "bn"
          ? "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: ০১৭১২৩৪৫৬৭৮)।"
          : "Enter a valid 11-digit Bangladeshi mobile number (01XXXXXXXXX).";
      firstTarget = firstTarget || phoneRef.current;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email =
        locale === "bn"
          ? "সঠিক ইমেইল ঠিকানা দিন অথবা ঘরটি খালি রাখুন।"
          : "Enter a valid email address or leave it blank.";
      firstTarget = firstTarget || emailRef.current;
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      focusAndScroll(firstTarget);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    const activeIdempotencyKey = idempotencyKey || createIdempotencyKey();
    if (!idempotencyKey) setIdempotencyKey(activeIdempotencyKey);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          property_type: propertyType,
          service_slug: selectedService.slug,
          customer_name: customerName.trim(),
          phone: normalizedPhone,
          email: email.trim(),
          property_address: composedAddress,
          preferred_schedule: composedSchedule,
          issue_description: issueDescription.trim(),
          idempotency_key: activeIdempotencyKey,
          source_locale: locale,
          website,
          turnstile_token: turnstileToken,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        if (data?.fieldErrors && typeof data.fieldErrors === "object") {
          const mapped: Record<string, string> = {};
          const fe = data.fieldErrors as Record<string, string[] | undefined>;
          if (fe.customer_name?.[0]) mapped.name = fe.customer_name[0];
          if (fe.phone?.[0]) mapped.phone = fe.phone[0];
          if (fe.email?.[0]) mapped.email = fe.email[0];
          if (fe.property_address?.[0]) mapped.address = fe.property_address[0];
          if (fe.preferred_schedule?.[0]) mapped.scheduleDate = fe.preferred_schedule[0];
          if (fe.issue_description?.[0]) mapped.issue = fe.issue_description[0];
          if (Object.keys(mapped).length > 0) setFieldErrors(mapped);
          const firstFieldMsg = Object.values(mapped)[0];
          if (firstFieldMsg) {
            setErrorMsg(firstFieldMsg);
            requestAnimationFrame(() =>
              errorAlertRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
            );
            return;
          }
        }
        setErrorMsg(data.error || "Booking submission failed. Please try again.");
        requestAnimationFrame(() => errorAlertRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }));
        return;
      }

      try {
        sessionStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {
        // Ignore
      }
      setCreatedBooking({
        ...data,
        composedSchedule,
      });
    } catch {
      setErrorMsg(
        locale === "bn"
          ? "নেটওয়ার্ক সমস্যার কারণে বুকিং জমা দেওয়া যায়নি। আবার চেষ্টা করুন।"
          : "Network error while submitting booking. Please try again."
      );
      requestAnimationFrame(() => errorAlertRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }));
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyBookingId = async () => {
    if (!createdBooking) return;
    try {
      await navigator.clipboard.writeText(createdBooking.booking_id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = createdBooking.booking_id;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    }
  };

  const resetForAnother = () => {
    try {
      sessionStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setCreatedBooking(null);
    setStep(1);
    setSelectedArea("");
    setPropertyAddress("");
    setScheduleDate("");
    setScheduleSlot("");
    setIssueDescription("");
    setFieldErrors({});
    setErrorMsg(null);
    setTurnstileToken("");
    setIdempotencyKey(createIdempotencyKey());
  };

  const stepMeta = [
    { num: 1 as const, label: t.booking.step1 },
    { num: 2 as const, label: t.booking.step2 },
    { num: 3 as const, label: t.booking.step3 },
  ];

  const activeStepLabel = stepMeta.find((s) => s.num === step)?.label || "";
  const todayIso = getTodayIso();

  const whatsappShareUrl = createdBooking
    ? `https://wa.me/?text=${encodeURIComponent(
        locale === "bn"
          ? `র‍্যাবিট সার্ভিস বুকিং নিশ্চিত!\nবুকিং আইডি: ${createdBooking.booking_id}\nসার্ভিস: ${pick(selectedService.title)}\nসময়: ${createdBooking.composedSchedule}`
          : `Rabbit Service Booking Confirmed!\nBooking ID: ${createdBooking.booking_id}\nService: ${pick(selectedService.title)}\nSchedule: ${createdBooking.composedSchedule}`
      )}`
    : "#";

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 pb-28 sm:px-6 md:py-12 md:pb-12 lg:px-8">
      <div className="mb-5 md:mb-8">
        <p className="text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
          {t.booking.eyebrow}
        </p>
        <h1 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-4xl">
          {t.booking.title}
        </h1>
        <p className="mt-1.5 text-xs text-[var(--text-muted)] sm:mt-2 sm:text-sm">
          {t.booking.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Main Interactive Wizard */}
        <div ref={wizardRef} className="scroll-mt-20 lg:col-span-8">
          {createdBooking ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-3xl border border-emerald-300 bg-[var(--bg-surface)] p-6 shadow-lg sm:p-8 dark:border-emerald-800"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
              </div>
              <h2 className="font-display mt-4 text-2xl font-bold text-[var(--text-primary)]">
                {t.booking.successTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {t.booking.successMessage}
              </p>

              <div className="mt-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-5">
                <p className="text-xs font-semibold text-[var(--text-muted)]">
                  {t.booking.bookingIdLabel}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-display text-3xl font-bold tracking-wide text-[#7a5ae0] dark:text-violet-300">
                    {createdBooking.booking_id}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyBookingId}
                    className="rabbit-btn-outline min-h-[40px] !rounded-xl !px-3.5 !py-2 text-xs"
                  >
                    {copiedId ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        <span>{pick({ bn: "কপি হয়েছে", en: "Copied" })}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{pick({ bn: "কপি করুন", en: "Copy" })}</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2.5 text-xs text-[var(--text-muted)]">
                  {pick(selectedService.title)} • {t.statuses.Pending}
                  {createdBooking.composedSchedule ? ` • ${createdBooking.composedSchedule}` : ""}
                </p>
                <p className="mt-2 text-[11px] font-medium text-[var(--text-muted)]">
                  {pick({
                    bn: "টিপস: বুকিং ট্র্যাক করতে এই বুকিং আইডি ও আপনার মোবাইল নম্বর সংরক্ষণ করুন।",
                    en: "Tip: Save this Booking ID and your mobile number to track your booking status.",
                  })}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/track-booking?id=${encodeURIComponent(createdBooking.booking_id)}`}
                  className="rabbit-btn min-h-[48px] text-sm"
                >
                  <SearchCheck className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
                  <span>{t.booking.trackYourBooking}</span>
                </Link>
                <a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rabbit-btn-outline min-h-[48px] text-sm"
                >
                  <Share2 className="rabbit-btn-icon h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>{pick({ bn: "WhatsApp-এ পাঠান", en: "Share on WhatsApp" })}</span>
                </a>
                <button
                  type="button"
                  onClick={resetForAnother}
                  className="rabbit-btn-outline min-h-[48px] text-sm"
                >
                  <CalendarCheck className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
                  <span>{t.booking.bookAnother}</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 shadow-md sm:p-8">
              {/* Progress Bar & Stepper */}
              <div className="mb-5 sm:mb-7">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  {stepMeta.map((s) => (
                    <button
                      key={s.num}
                      type="button"
                      onClick={() => s.num < step && goToStep(s.num)}
                      className={`flex items-center gap-2 text-left transition-opacity ${
                        s.num <= step ? "opacity-100" : "opacity-55"
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-colors ${
                          step === s.num
                            ? "bg-[#7a5ae0] text-white shadow-sm"
                            : step > s.num
                              ? "bg-emerald-600 text-white"
                              : "bg-[var(--bg-subtle)] text-[var(--text-muted)]"
                        }`}
                      >
                        {step > s.num ? "✓" : fmtNum(s.num)}
                      </span>
                      <span className="hidden text-xs font-bold text-[var(--text-primary)] sm:inline">
                        {s.label}
                      </span>
                    </button>
                  ))}
                </div>
                <p className="mb-2 text-xs font-bold text-[#7a5ae0] sm:hidden dark:text-violet-300">
                  {locale === "bn"
                    ? `ধাপ ${fmtNum(step)}/${fmtNum(3)} · ${activeStepLabel}`
                    : `Step ${step} of 3 · ${activeStepLabel}`}
                </p>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-[#7a5ae0] to-violet-400 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: `${(step / 3) * 100}%` }}
                  />
                </div>
              </div>

              {errorMsg && (
                <div
                  ref={errorAlertRef}
                  role="alert"
                  className="mb-5 rounded-2xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200"
                >
                  {errorMsg}
                </div>
              )}

              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4 sm:space-y-6"
                  >
                    {/* ১. Property Type Selector */}
                    <div>
                      <label className="mb-2 block text-sm font-bold text-[var(--text-primary)]">
                        {t.booking.selectPropertyType} *
                      </label>
                      <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                        {PROPERTY_OPTIONS.map((opt) => {
                          const Icon = opt.icon;
                          const active = propertyType === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => handlePropertyTypeChange(opt.id)}
                              aria-pressed={active}
                              className={`flex flex-col items-center gap-1.5 rounded-2xl border px-2 py-3 text-center transition-all sm:flex-row sm:justify-center sm:gap-2 sm:p-3.5 ${
                                active
                                  ? "border-[#7a5ae0] bg-[#7a5ae0] text-white shadow-sm"
                                  : "border-[var(--border-color)] bg-[var(--bg-page)] hover:bg-[var(--bg-subtle)]/50"
                              }`}
                            >
                              <Icon className={`h-5 w-5 shrink-0 ${active ? "text-white" : "text-[#7a5ae0] dark:text-violet-300"}`} aria-hidden="true" />
                              <span className={`text-[11px] font-bold leading-snug sm:text-xs ${active ? "text-white" : "text-[var(--text-primary)]"}`}>
                                {t.propertyTypes[opt.id]}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* ২. Category Selector: property type অনুযায়ী সাজানো */}
                    <div>
                      <label className="mb-2 block text-sm font-bold text-[var(--text-primary)]">
                        {t.booking.selectCategory} *
                      </label>
                      <div className="relative">
                        <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                          {orderedCategories.map((cat) => (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => handleCategoryChange(cat.id)}
                              className={`rounded-2xl border px-2 py-2.5 text-center transition-all sm:p-3.5 sm:text-left ${
                                categoryId === cat.id
                                  ? "border-[#7a5ae0] bg-[#7a5ae0] text-white shadow-sm"
                                  : "border-[var(--border-color)] bg-[var(--bg-page)] hover:bg-[var(--bg-subtle)]/50"
                              }`}
                            >
                              <span className={`block text-[10px] font-bold ${categoryId===cat.id?"text-white/85":"text-[#7a5ae0] dark:text-violet-300"}`}>
                                CAT {fmtNum(cat.code)}
                              </span>
                              <span className={`mt-0.5 block text-[11px] font-bold leading-snug sm:text-xs ${categoryId===cat.id?"text-white":"text-[var(--text-primary)]"}`}>
                                <span className="sm:hidden">{pick(cat.id==="home-repair-care"?{bn:"মেরামত ও টেকনিক্যাল",en:"Repair"}:cat.id==="property-maintenance-support"?{bn:"ক্লিনিং ও মেইনটেন্যান্স",en:"Cleaning"}:{bn:"নির্মাণ ও ইন্টেরিয়র",en:"Construction"})}</span>
                                <span className="hidden sm:inline">{pick(cat.title)}</span>
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Service List (Full page scroll on mobile, inner scroll on md+) */}
                    <div>
                      <label className="mb-2 block text-sm font-bold text-[var(--text-primary)]">
                        {t.booking.selectService} ({fmtNum(categoryServices.length)}) *
                      </label>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:max-h-80 md:overflow-y-auto md:pr-1">
                        {categoryServices.map((srv) => {
                          const active = selectedService.slug === srv.slug;
                          return (
                            <button
                              key={srv.slug}
                              type="button"
                              onClick={() => setServiceSlug(srv.slug)}
                              className={`flex min-h-[56px] items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                                active
                                  ? "border-[#7a5ae0] bg-[#7a5ae0] text-white shadow-sm"
                                  : "border-[var(--border-color)] bg-[var(--bg-page)] hover:bg-[var(--bg-subtle)]/50"
                              }`}
                            >
                              <div className="flex min-w-0 items-start gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-surface)] text-[#7a5ae0] shadow-xs dark:text-violet-300">
                                  <ServiceIcon name={srv.iconName} className="h-4 w-4" />
                                </div>
                                <div className="min-w-0">
                                  <span className={`block text-xs font-bold ${active ? "text-white" : "text-[var(--text-primary)]"}`}>
                                    {pick(srv.title)}
                                  </span>
                                  <span className={`mt-1 block text-[11px] font-semibold ${active ? "text-white/85" : "text-[#7a5ae0] dark:text-violet-300"}`}>
                                    {t.common.priceDiscussion}
                                  </span>
                                </div>
                              </div>
                              {active && (
                                <CheckCircle2
                                  className="h-5 w-5 shrink-0 text-white"
                                  aria-hidden="true"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="hidden justify-end pt-2 md:flex">
                      <button
                        type="button"
                        onClick={handleNextFromStep1}
                        className="rabbit-btn text-sm"
                      >
                        <span>{t.common.nextStep}</span>
                        <ArrowRight className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    {/* Compact Selected Service Card */}
                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#7a5ae0]/25 bg-[var(--bg-subtle)]/70 p-3.5">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7a5ae0] text-white">
                          <ServiceIcon name={selectedService.iconName} className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                            {pick(selectedService.title)}
                          </p>
                          <p className="text-[11px] font-semibold text-[#7a5ae0] dark:text-violet-300">
                            {t.common.priceDiscussion} • {t.common.priceOnRequest}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => goToStep(1)}
                        className="shrink-0 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[#7a5ae0] hover:bg-[var(--bg-subtle)] dark:text-violet-300"
                      >
                        {pick({ bn: "পরিবর্তন", en: "Change" })}
                      </button>
                    </div>

                    {/* Area Quick-Select Chips */}
                    <div ref={areaRef} className="scroll-mt-24">
                      <label className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
                        {pick({ bn: "এলাকা নির্বাচন করুন", en: "Select Area" })} *
                      </label>
                      <div className="no-scrollbar flex snap-x gap-2 overflow-x-auto pb-1">
                        {SITE_CONFIG.contact.coverageAreas.map((area) => {
                          const active = selectedArea === area.en;
                          return (
                            <button
                              key={area.en}
                              type="button"
                              onClick={() => {
                                setSelectedArea(area.en);
                                clearFieldError("area");
                              }}
                              className={`min-h-[40px] shrink-0 snap-start rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                                active
                                  ? "border-[#7a5ae0] bg-[#7a5ae0] text-white"
                                  : "border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                              }`}
                            >
                              {pick(area)}
                            </button>
                          );
                        })}
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedArea("other");
                            clearFieldError("area");
                          }}
                          className={`min-h-[40px] shrink-0 snap-start rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                            selectedArea === "other"
                              ? "border-[#7a5ae0] bg-[#7a5ae0] text-white"
                              : "border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                          }`}
                        >
                          {pick({ bn: "অন্য এলাকা", en: "Other" })}
                        </button>
                      </div>
                      {fieldErrors.area && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                          {fieldErrors.area}
                        </p>
                      )}
                    </div>

                    {/* Address */}
                    <div>
                      <label
                        htmlFor="property-address"
                        className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
                      >
                        {t.booking.propertyAddressLabel} *
                      </label>
                      <textarea
                        ref={addressRef}
                        id="property-address"
                        rows={2}
                        required
                        maxLength={280}
                        autoComplete="street-address"
                        enterKeyHint="next"
                        value={propertyAddress}
                        onChange={(e) => {
                          setPropertyAddress(e.target.value);
                          clearFieldError("address");
                        }}
                        aria-invalid={Boolean(fieldErrors.address)}
                        aria-describedby={fieldErrors.address ? "err-address" : undefined}
                        placeholder={t.booking.propertyAddressPlaceholder}
                        className="min-h-[48px] w-full scroll-mt-24 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-3 text-base text-[var(--text-primary)] focus:border-[#7a5ae0] focus:ring-2 focus:ring-[#7a5ae0]/25 focus:outline-none sm:text-sm"
                      />
                      {fieldErrors.address && (
                        <p
                          id="err-address"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                        >
                          {fieldErrors.address}
                        </p>
                      )}
                    </div>

                    {/* Structured Schedule: Date + Time Slot Chips */}
                    <div className="space-y-3">
                      <label
                        htmlFor="schedule-date"
                        className="block text-sm font-semibold text-[var(--text-primary)]"
                      >
                        {t.booking.preferredScheduleLabel} *
                      </label>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <div className="relative">
                            <Calendar
                              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                              aria-hidden="true"
                            />
                            <input
                              ref={scheduleDateRef}
                              id="schedule-date"
                              type="date"
                              min={todayIso}
                              value={scheduleDate}
                              onChange={(e) => {
                                setScheduleDate(e.target.value);
                                clearFieldError("scheduleDate");
                              }}
                              aria-invalid={Boolean(fieldErrors.scheduleDate)}
                              aria-describedby={
                                fieldErrors.scheduleDate ? "err-schedule-date" : undefined
                              }
                              className="min-h-[48px] w-full scroll-mt-24 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] py-2.5 pr-4 pl-10 text-base text-[var(--text-primary)] focus:border-[#7a5ae0] focus:ring-2 focus:ring-[#7a5ae0]/25 focus:outline-none sm:text-sm"
                            />
                          </div>
                          {fieldErrors.scheduleDate && (
                            <p
                              id="err-schedule-date"
                              role="alert"
                              className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                            >
                              {fieldErrors.scheduleDate}
                            </p>
                          )}
                        </div>
                      </div>

                      <div ref={scheduleSlotRef} className="scroll-mt-24">
                        <div className="flex flex-wrap gap-2">
                          {SCHEDULE_SLOTS.map((slot) => {
                            const active = scheduleSlot === slot.id;
                            return (
                              <button
                                key={slot.id}
                                type="button"
                                onClick={() => {
                                  setScheduleSlot(slot.id);
                                  clearFieldError("scheduleSlot");
                                  if (slot.id === "asap") clearFieldError("scheduleDate");
                                }}
                                className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                                  active
                                    ? "border-[#7a5ae0] bg-[#7a5ae0] text-white"
                                    : "border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                                }`}
                              >
                                {pick(slot.label)}
                              </button>
                            );
                          })}
                        </div>
                        {fieldErrors.scheduleSlot && (
                          <p
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                          >
                            {fieldErrors.scheduleSlot}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Issue Description */}
                    <div>
                      <label
                        htmlFor="issue-description"
                        className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
                      >
                        {t.booking.issueDescriptionLabel} *
                      </label>
                      <textarea
                        ref={issueRef}
                        id="issue-description"
                        rows={4}
                        required
                        maxLength={1000}
                        enterKeyHint="done"
                        value={issueDescription}
                        onChange={(e) => {
                          setIssueDescription(e.target.value);
                          clearFieldError("issue");
                        }}
                        aria-invalid={Boolean(fieldErrors.issue)}
                        aria-describedby={fieldErrors.issue ? "err-issue" : undefined}
                        placeholder={t.booking.issueDescriptionPlaceholder}
                        className="min-h-[48px] w-full scroll-mt-24 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-3 text-base text-[var(--text-primary)] focus:border-[#7a5ae0] focus:ring-2 focus:ring-[#7a5ae0]/25 focus:outline-none sm:text-sm"
                      />
                      {fieldErrors.issue && (
                        <p
                          id="err-issue"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                        >
                          {fieldErrors.issue}
                        </p>
                      )}
                    </div>

                    <div className="hidden items-center justify-between pt-2 md:flex">
                      <button
                        type="button"
                        onClick={() => goToStep(1)}
                        className="rabbit-btn-outline text-sm"
                      >
                        <ArrowLeft className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
                        <span>{t.common.back}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleNextFromStep2}
                        className="rabbit-btn text-sm"
                      >
                        <span>{t.common.nextStep}</span>
                        <ArrowRight className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.form
                    id="booking-form"
                    key="step-3"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    {/* Honeypot field — hidden from real users */}
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="booking-website">Website</label>
                      <input
                        id="booking-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="customer-name"
                          className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
                        >
                          {t.booking.customerNameLabel} *
                        </label>
                        <input
                          ref={nameRef}
                          id="customer-name"
                          type="text"
                          required
                          autoComplete="name"
                          enterKeyHint="next"
                          value={customerName}
                          onChange={(e) => {
                            setCustomerName(e.target.value);
                            clearFieldError("name");
                          }}
                          aria-invalid={Boolean(fieldErrors.name)}
                          aria-describedby={fieldErrors.name ? "err-name" : undefined}
                          placeholder={t.booking.customerNamePlaceholder}
                          className="min-h-[48px] w-full scroll-mt-24 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-3 text-base text-[var(--text-primary)] focus:border-[#7a5ae0] focus:ring-2 focus:ring-[#7a5ae0]/25 focus:outline-none sm:text-sm"
                        />
                        {fieldErrors.name && (
                          <p
                            id="err-name"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                          >
                            {fieldErrors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="customer-phone"
                          className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
                        >
                          {t.booking.phoneLabel} *
                        </label>
                        <input
                          ref={phoneRef}
                          id="customer-phone"
                          type="tel"
                          inputMode="tel"
                          required
                          autoComplete="tel"
                          enterKeyHint="next"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            clearFieldError("phone");
                          }}
                          aria-invalid={Boolean(fieldErrors.phone)}
                          aria-describedby={fieldErrors.phone ? "err-phone" : undefined}
                          placeholder={t.booking.phonePlaceholder}
                          className="min-h-[48px] w-full scroll-mt-24 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-3 text-base text-[var(--text-primary)] focus:border-[#7a5ae0] focus:ring-2 focus:ring-[#7a5ae0]/25 focus:outline-none sm:text-sm"
                        />
                        {fieldErrors.phone && (
                          <p
                            id="err-phone"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                          >
                            {fieldErrors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="customer-email"
                        className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
                      >
                        {t.booking.emailLabel}{" "}
                        <span className="text-xs font-normal text-[var(--text-muted)]">
                          {t.booking.optional}
                        </span>
                      </label>
                      <input
                        ref={emailRef}
                        id="customer-email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        enterKeyHint="done"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          clearFieldError("email");
                        }}
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? "err-email" : undefined}
                        placeholder={t.booking.emailPlaceholder}
                        className="min-h-[48px] w-full scroll-mt-24 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-3 text-base text-[var(--text-primary)] focus:border-[#7a5ae0] focus:ring-2 focus:ring-[#7a5ae0]/25 focus:outline-none sm:text-sm"
                      />
                      {fieldErrors.email && (
                        <p
                          id="err-email"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                        >
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>

                    <TurnstileWidget onToken={setTurnstileToken} />

                    <div className="hidden items-center justify-between pt-2 md:flex">
                      <button
                        type="button"
                        onClick={() => goToStep(2)}
                        className="rabbit-btn-outline text-sm"
                      >
                        <ArrowLeft className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
                        <span>{t.common.back}</span>
                      </button>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="rabbit-btn text-sm disabled:opacity-60"
                      >
                        <span>{submitting ? t.common.submitting : t.common.submitBooking}</span>
                        {submitting ? (
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <Send className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Sticky Live Summary + Direct Contact Sidebar */}
        <aside className="space-y-4 lg:col-span-4 lg:space-y-5">
          {!createdBooking && (
            <div
              className={`rounded-3xl border border-[#7a5ae0]/25 bg-[var(--bg-subtle)] p-4 shadow-xs sm:p-5 ${
                step === 1 ? "hidden md:block" : ""
              }`}
            >
              <button
                type="button"
                onClick={() => setSummaryOpen((prev) => !prev)}
                className="flex w-full items-center justify-between md:pointer-events-none"
                aria-expanded={summaryOpen}
              >
                <span className="text-[11px] font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
                  {pick({ bn: "আপনার বুকিং সারাংশ", en: "Booking Summary" })}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-[#7a5ae0] transition-transform md:hidden dark:text-violet-300 ${
                    summaryOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div className={`${summaryOpen ? "mt-3 block" : "hidden"} md:mt-3 md:block`}>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7a5ae0] text-white">
                    <ServiceIcon name={selectedService.iconName} className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[var(--text-primary)]">
                      {pick(selectedService.title)}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {t.propertyTypes[propertyType]} •{" "}
                      {pick(SERVICE_CATEGORIES.find((cat) => cat.id === selectedService.categoryId)?.title || selectedService.title)}
                    </p>
                  </div>
                </div>
                {(composedAddress || composedSchedule) && (
                  <div className="mt-4 space-y-1.5 border-t border-[var(--border-color)] pt-3 text-xs text-[var(--text-muted)]">
                    {composedAddress && (
                      <p>
                        <strong className="text-[var(--text-primary)]">
                          {pick({ bn: "ঠিকানা:", en: "Address:" })}
                        </strong>{" "}
                        {composedAddress}
                      </p>
                    )}
                    {composedSchedule && (
                      <p>
                        <strong className="text-[var(--text-primary)]">
                          {pick({ bn: "সময়:", en: "Schedule:" })}
                        </strong>{" "}
                        {composedSchedule}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mobile compact direct contact row */}
          <div className="flex items-center gap-2.5 md:hidden">
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="rabbit-btn-outline min-h-[44px] flex-1 !rounded-xl !px-3 !py-2 text-xs"
            >
              <Phone className="h-4 w-4 text-[#7a5ae0]" aria-hidden="true" />
              <span>{pick({ bn: "কল করুন", en: "Call" })}</span>
            </a>
            <a
              href={SITE_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rabbit-btn-outline min-h-[44px] flex-1 !rounded-xl !px-3 !py-2 text-xs"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Desktop full direct contact card */}
          <div className="hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 md:block">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {t.booking.directContactTitle}
            </h2>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#7a5ae0]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[var(--text-muted)]">{t.nav.callForService}</p>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="font-bold text-[var(--text-primary)]"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#7a5ae0]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[var(--text-muted)]">Email</p>
                  <p className="font-semibold text-[var(--text-primary)]">
                    {SITE_CONFIG.contact.email}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7a5ae0]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[var(--text-muted)]">Office</p>
                  <p className="font-medium text-[var(--text-primary)]">
                    {pick(SITE_CONFIG.contact.address)}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#7a5ae0]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[var(--text-muted)]">Hours</p>
                  <p className="font-medium text-[var(--text-primary)]">
                    {pick(SITE_CONFIG.contact.hours)}
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl bg-[#232838] p-4 text-white sm:p-6">
            <div className="flex items-center gap-2 text-violet-300">
              <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              <h3 className="font-display text-sm font-bold sm:text-base">
                {pick(SITE_CONFIG.guarantee.title)}
              </h3>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:mt-2">
              {pick(SITE_CONFIG.guarantee.summary)}
            </p>
          </div>

          <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 sm:p-6">
            <PaymentMethods compact />
          </div>
        </aside>
      </div>

      {/* Mobile-only Sticky Wizard Action Bar */}
      {!createdBooking && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-color)] bg-[var(--bg-surface)]/95 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
          <div className="mx-auto flex max-w-lg items-center gap-2.5">
            {step > 1 && (
              <button
                type="button"
                onClick={() => goToStep((step - 1) as 1 | 2)}
                className="rabbit-btn-outline min-h-[48px] flex-1 whitespace-nowrap !rounded-xl !px-3 !py-2.5 text-sm"
              >
                <ArrowLeft className="rabbit-btn-icon h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.common.back}</span>
              </button>
            )}

            {step === 1 && (
              <button
                type="button"
                onClick={handleNextFromStep1}
                className="rabbit-btn min-h-[48px] w-full whitespace-nowrap !rounded-xl !px-4 !py-2.5 text-sm"
              >
                <span>{t.common.nextStep}</span>
                <ArrowRight className="rabbit-btn-icon h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            )}

            {step === 2 && (
              <button
                type="button"
                onClick={handleNextFromStep2}
                className="rabbit-btn min-h-[48px] flex-[1.5] whitespace-nowrap !rounded-xl !px-4 !py-2.5 text-sm"
              >
                <span>{t.common.nextStep}</span>
                <ArrowRight className="rabbit-btn-icon h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            )}

            {step === 3 && (
              <button
                type="submit"
                form="booking-form"
                disabled={submitting}
                className="rabbit-btn min-h-[48px] flex-[1.6] whitespace-nowrap !rounded-xl !px-4 !py-2.5 text-sm disabled:opacity-60"
              >
                <span>{submitting ? t.common.submitting : t.common.submitBooking}</span>
                {submitting ? (
                  <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="rabbit-btn-icon h-4 w-4 shrink-0" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
