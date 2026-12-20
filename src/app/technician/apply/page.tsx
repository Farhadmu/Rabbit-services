"use client";

import Image from "next/image";
import { RABBIT_LOGO_ICON } from "@/lib/brand-logo";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, Lock, Mail, Phone, User, Wrench } from "lucide-react";
import { SERVICES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";

export default function TechnicianApplyPage() {
  const router = useRouter();
  const { locale, pick } = useI18n();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [experienceYears, setExperienceYears] = useState("2");
  const [bio, setBio] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>(["ac-servicing-repair"]);
  const [selectedAreas, setSelectedAreas] = useState<string[]>(["Rampura"]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleItem = (list: string[], setList: (next: string[]) => void, value: string) => {
    setList(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (selectedSkills.length === 0) {
      setError(
        locale === "bn"
          ? "কমপক্ষে ১টি কাজের দক্ষতা নির্বাচন করুন।"
          : "Please select at least 1 service skill."
      );
      return;
    }
    if (selectedAreas.length === 0) {
      setError(
        locale === "bn"
          ? "কমপক্ষে ১টি সার্ভিস এলাকা নির্বাচন করুন।"
          : "Please select at least 1 service area."
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/technician/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          password,
          skills: selectedSkills,
          areas: selectedAreas,
          experienceYears: Number(experienceYears) || 0,
          bio,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Unable to submit application.");
        return;
      }

      router.push("/technician");
      router.refresh();
    } catch {
      setError(
        locale === "bn"
          ? "আবেদন জমা দিতে সমস্যা হয়েছে। পরে আবার চেষ্টা করুন।"
          : "Unable to submit application right now."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF3E8] px-4 py-10 dark:bg-[#0a0a0c]">
      <div className="mx-auto max-w-3xl">
        <div className="mb-5 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[#7a5ae0]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{pick({ bn: "হোমে ফিরে যান", en: "Back to Home" })}</span>
          </Link>
          <Link
            href="/technician/login"
            className="text-xs font-semibold text-[#7a5ae0] hover:underline dark:text-violet-300"
          >
            {pick({ bn: "আগেই অ্যাকাউন্ট আছে? লগইন করুন", en: "Already registered? Sign In" })}
          </Link>
        </div>

        <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-xl sm:p-9">
          <div className="flex items-center gap-3">
            <Image
              src={RABBIT_LOGO_ICON}
              alt="Rabbit Service"
              width={42}
              height={42}
              className="h-10 w-10 object-contain"
            />
            <div>
              <span className="text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
                {pick({ bn: "টেকনিশিয়ান পার্টনার", en: "Technician Onboarding" })}
              </span>
              <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                {pick({ bn: "Become a Technician", en: "Become a Technician" })}
              </h1>
            </div>
          </div>

          <p className="mt-2 text-sm text-[var(--text-muted)]">
            {pick({
              bn: "আপনার তথ্য ও দক্ষতা জমা দিন। আবেদন সম্পন্ন হলেই আপনি টেকনিশিয়ান পোর্টালে প্রবেশ করে কাজ ও শিডিউল ম্যানেজ করতে পারবেন।",
              en: "Submit your details and skills. Once registered, you can immediately access the Technician Portal to manage jobs and availability.",
            })}
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]">
                  {pick({ bn: "পুরো নাম *", en: "Full Name *" })}
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={pick({ bn: "যেমন: মোঃ আরিফ হোসেন", en: "e.g. Md. Arif Hossain" })}
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]">
                  {pick({ bn: "মোবাইল নম্বর *", en: "Phone Number *" })}
                </label>
                <div className="relative">
                  <Phone className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="017XX-XXXXXX"
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]">
                  {pick({ bn: "ইমেইল *", en: "Email Address *" })}
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]">
                  {pick({ bn: "পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর) *", en: "Password (min 6 chars) *" })}
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••"
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]">
                  {pick({ bn: "অভিজ্ঞতা (বছর)", en: "Experience (Years)" })}
                </label>
                <input
                  type="number"
                  min={0}
                  max={50}
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]">
                  {pick({ bn: "সংক্ষিপ্ত পরিচিতি", en: "Short Bio / Specialization" })}
                </label>
                <input
                  type="text"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder={pick({
                    bn: "আপনার কাজের অভিজ্ঞতা ও বিশেষ দক্ষতা লিখুন",
                    en: "Describe your core experience and specialties",
                  })}
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
                />
              </div>
            </div>

            {/* Skills */}
            <div>
              <p className="mb-2 text-xs font-bold text-[var(--text-primary)]">
                {pick({ bn: "আপনার কাজের দক্ষতা নির্বাচন করুন *", en: "Select Your Service Skills *" })}
              </p>
              <div className="flex flex-wrap gap-2">
                {SERVICES.map((s) => {
                  const active = selectedSkills.includes(s.slug);
                  return (
                    <button
                      key={s.slug}
                      type="button"
                      onClick={() => toggleItem(selectedSkills, setSelectedSkills, s.slug)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "border-[#7a5ae0] bg-[#7a5ae0] text-white"
                          : "border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-muted)] hover:border-[#7a5ae0]/50"
                      }`}
                    >
                      {active && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
                      <span>{pick(s.chipLabel ?? s.title)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Coverage Areas */}
            <div>
              <p className="mb-2 text-xs font-bold text-[var(--text-primary)]">
                {pick({ bn: "কোন এলাকায় কাজ করতে পারবেন? *", en: "Preferred Coverage Areas *" })}
              </p>
              <div className="flex flex-wrap gap-2">
                {SITE_CONFIG.contact.coverageAreas.map((area) => {
                  const active = selectedAreas.includes(area.en);
                  return (
                    <button
                      key={area.en}
                      type="button"
                      onClick={() => toggleItem(selectedAreas, setSelectedAreas, area.en)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "border-[#7a5ae0] bg-[#7a5ae0] text-white"
                          : "border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-muted)] hover:border-[#7a5ae0]/50"
                      }`}
                    >
                      {active && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
                      <span>{pick(area)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="rabbit-btn w-full justify-center py-3 text-sm disabled:opacity-60"
            >
              <Wrench className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
              <span>
                {loading
                  ? pick({ bn: "জমা হচ্ছে...", en: "Submitting..." })
                  : pick({
                      bn: "আবেদন জমা দিন ও পোর্টালে প্রবেশ করুন",
                      en: "Submit Application & Open Portal",
                    })}
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
