"use client";

import Image from "next/image";
import { RABBIT_LOGO_ICON } from "@/lib/brand-logo";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  MapPin,
  Phone,
  PlayCircle,
  Save,
  UserRound,
  Wrench,
} from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { AppearanceToggle, LanguageToggle } from "@/components/ui/Toggles";
import { SERVICES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import { toBnDigits } from "@/lib/numerals";
import type { AdminBookingView, BookingStatus } from "@/types/booking";
import type { PublicTechnicianProfile, TechnicianAvailability } from "@/types/technician";

interface TechnicianJob extends AdminBookingView {
  assignedTechnicianId: string | null;
}

type PortalTab = "overview" | "jobs" | "schedule" | "profile";
type JobFilter = "mine" | "available" | "completed";

const ALL_DAYS = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"] as const;

export function TechnicianPortalClient({
  initialTechnician,
}: {
  initialTechnician: PublicTechnicianProfile;
}) {
  const router = useRouter();
  const { locale, pick } = useI18n();
  const fmtNum = (val: string | number) => (locale === "bn" ? toBnDigits(val) : String(val));

  const [tech, setTech] = useState<PublicTechnicianProfile>(initialTechnician);
  const [activeTab, setActiveTab] = useState<PortalTab>("overview");
  const [jobFilter, setJobFilter] = useState<JobFilter>("mine");
  const [jobs, setJobs] = useState<TechnicianJob[]>([]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [actionBusyId, setActionBusyId] = useState<string | null>(null);
  const [jobNotes, setJobNotes] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<string | null>(null);

  // Editable form states for Schedule & Profile
  const [name, setName] = useState(initialTechnician.name);
  const [phone, setPhone] = useState(initialTechnician.phone);
  const [experienceYears, setExperienceYears] = useState(
    String(initialTechnician.experienceYears)
  );
  const [bio, setBio] = useState(initialTechnician.bio);
  const [skills, setSkills] = useState<string[]>(initialTechnician.skills);
  const [areas, setAreas] = useState<string[]>(initialTechnician.areas);
  const [workingDays, setWorkingDays] = useState<string[]>(initialTechnician.workingDays);
  const [workingHours, setWorkingHours] = useState(initialTechnician.workingHours);
  const [savingProfile, setSavingProfile] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const loadJobs = useCallback(async () => {
    if (tech.status !== "active") {
      setJobs([]);
      setJobsLoading(false);
      return;
    }
    setJobsLoading(true);
    try {
      const res = await fetch("/api/technician/jobs");
      if (res.ok) {
        const data = (await res.json()) as { jobs: TechnicianJob[] };
        setJobs(data.jobs || []);
      }
    } finally {
      setJobsLoading(false);
    }
  }, [tech.status]);

  useEffect(() => {
    void loadJobs();
  }, [loadJobs]);

  const handleAvailabilityChange = async (availability: TechnicianAvailability) => {
    const previous = tech.availability;
    setTech((prev) => ({ ...prev, availability }));
    try {
      const res = await fetch("/api/technician/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ availability }),
      });
      if (res.ok) {
        const data = (await res.json()) as { technician: PublicTechnicianProfile };
        setTech(data.technician);
        showToast(
          pick({ bn: "উপস্থিতি স্ট্যাটাস আপডেট হয়েছে", en: "Availability updated" })
        );
      } else {
        setTech((prev) => ({ ...prev, availability: previous }));
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        showToast(err.error || pick({ bn: "স্ট্যাটাস আপডেট করা যায়নি", en: "Unable to update availability" }));
      }
    } catch {
      setTech((prev) => ({ ...prev, availability: previous }));
      showToast(pick({ bn: "নেটওয়ার্ক সমস্যা হয়েছে", en: "Network error" }));
    }
  };

  const handleJobAction = async (
    bookingId: string,
    payload: { claim?: boolean; status?: BookingStatus }
  ) => {
    setActionBusyId(bookingId);
    try {
      const res = await fetch(`/api/technician/jobs/${encodeURIComponent(bookingId)}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          note: jobNotes[bookingId] || undefined,
        }),
      });
      if (res.ok) {
        await loadJobs();
        showToast(pick({ bn: "কাজের স্ট্যাটাস আপডেট হয়েছে", en: "Job updated" }));
      } else {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        showToast(err.error || "Unable to update job");
      }
    } catch {
      showToast(pick({ bn: "নেটওয়ার্ক সমস্যা হয়েছে", en: "Network error" }));
    } finally {
      setActionBusyId(null);
    }
  };

  const handleSaveProfileOrSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (skills.length === 0) {
      showToast(pick({ bn: "কমপক্ষে ১টি দক্ষতা নির্বাচন করুন", en: "Select at least 1 skill" }));
      return;
    }
    if (areas.length === 0) {
      showToast(pick({ bn: "কমপক্ষে ১টি এলাকা নির্বাচন করুন", en: "Select at least 1 service area" }));
      return;
    }
    setSavingProfile(true);
    try {
      const res = await fetch("/api/technician/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          experienceYears: Number(experienceYears) || 0,
          bio,
          skills,
          areas,
          workingDays,
          workingHours,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { technician: PublicTechnicianProfile };
        setTech(data.technician);
        showToast(pick({ bn: "তথ্য সংরক্ষণ করা হয়েছে", en: "Changes saved" }));
      } else {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        showToast(err.error || pick({ bn: "তথ্য সেভ করা যায়নি", en: "Failed to save changes" }));
      }
    } catch {
      showToast(pick({ bn: "নেটওয়ার্ক সমস্যা হয়েছে", en: "Network error" }));
    } finally {
      setSavingProfile(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/technician/logout", { method: "POST" });
    router.push("/technician/login");
    router.refresh();
  };

  const toggleArr = (arr: string[], setArr: (v: string[]) => void, item: string) => {
    setArr(arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item]);
  };

  const myJobs = jobs.filter(
    (j) => j.assignedTechnicianId === tech.id && j.status !== "Completed" && j.status !== "Cancelled"
  );
  const availableJobs = jobs.filter(
    (j) => !j.assignedTechnicianId && j.status !== "Completed" && j.status !== "Cancelled"
  );
  const completedJobs = jobs.filter(
    (j) => j.assignedTechnicianId === tech.id && j.status === "Completed"
  );

  const visibleJobs =
    jobFilter === "mine" ? myJobs : jobFilter === "available" ? availableJobs : completedJobs;

  const navItems: Array<{ id: PortalTab; label: string; icon: typeof LayoutDashboard }> = [
    { id: "overview", label: pick({ bn: "ওভারভিউ", en: "Overview" }), icon: LayoutDashboard },
    { id: "jobs", label: pick({ bn: "কাজের তালিকা", en: "Jobs & Queue" }), icon: Briefcase },
    { id: "schedule", label: pick({ bn: "শিডিউল ও এলাকা", en: "Schedule & Areas" }), icon: Calendar },
    { id: "profile", label: pick({ bn: "প্রোফাইল ও দক্ষতা", en: "Profile & Skills" }), icon: UserRound },
  ];

  return (
    <div className="min-h-screen bg-[#EEF0FA] p-2 sm:p-4 dark:bg-[#070709]">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1440px] flex-col overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-page)] shadow-xl lg:flex-row">
        {/* Sidebar */}
        <aside className="flex shrink-0 flex-col justify-between border-b border-[var(--border-color)] bg-[var(--bg-surface)] p-4 lg:w-64 lg:border-r lg:border-b-0 lg:p-5">
          <div>
            <Link href="/technician" className="flex items-center gap-2.5 rounded-2xl bg-gradient-to-br from-[#7a5ae0] to-[#5f3fd1] px-3.5 py-3 shadow-md shadow-[#7a5ae0]/25">
              <Image
                src={RABBIT_LOGO_ICON}
                alt="Rabbit Service"
                width={36}
                height={36}
                className="h-9 w-9 object-contain"
              />
              <div className="leading-tight">
                <span className="font-display block text-base font-bold text-white">
                  Rabbit Service
                </span>
                <span className="block text-[10px] font-semibold tracking-[0.18em] text-violet-200 uppercase">
                  TECH PORTAL
                </span>
              </div>
            </Link>

            <nav className="mt-5 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors lg:w-full ${
                      active
                        ? "bg-[#7a5ae0] text-white shadow-xs"
                        : "text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-4 hidden space-y-2 border-t border-[var(--border-color)] pt-4 lg:block">
            <Link
              href="/"
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>{pick({ bn: "মূল ওয়েবসাইট", en: "Public Website" })}</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>{pick({ bn: "লগআউট", en: "Sign Out" })}</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex flex-1 flex-col">
          {/* Top Header */}
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-color)] bg-[var(--bg-surface)] px-5 py-3.5 sm:px-7">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {tech.name}
                </h1>
                <span className="rounded-full bg-[#7a5ae0]/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#7a5ae0] dark:bg-violet-500/20 dark:text-violet-300">
                  {tech.id}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    tech.status === "active"
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                      : "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                  }`}
                >
                  {tech.status === "active"
                    ? pick({ bn: "ভেরিফাইড", en: "Verified" })
                    : pick({ bn: "রিভিউ চলমান", en: "Pending Review" })}
                </span>
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                {tech.email} • {tech.phone}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <LanguageToggle />
              <AppearanceToggle />
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-color)] px-3 py-1.5 text-xs font-semibold text-rose-600 lg:hidden dark:text-rose-400"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{pick({ bn: "লগআউট", en: "Logout" })}</span>
              </button>
            </div>
          </header>

          {toast && (
            <div className="mx-5 mt-4 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-900 sm:mx-7 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
              {toast}
            </div>
          )}

          {tech.status !== "active" && (
            <div className="mx-5 mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900 sm:mx-7 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
              <strong>
                {pick({ bn: "অ্যাকাউন্ট ভেরিফিকেশন চলমান:", en: "Account Pending Verification:" })}
              </strong>{" "}
              {pick({
                bn: "অ্যাডমিন আপনার প্রোফাইল অনুমোদন করলে আপনি নতুন কাজের তালিকা ও গ্রহণ করার সুবিধা পাবেন। এর মধ্যে আপনার প্রোফাইল ও এলাকা আপডেট করে রাখতে পারেন।",
                en: "Once an admin verifies and activates your account, customer service requests and job actions will appear here. Meanwhile you can update your schedule and profile.",
              })}
            </div>
          )}

          {/* Body */}
          <main className="flex-1 p-5 sm:p-7">
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Greeting hero */}
                <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#7a5ae0] via-[#6a44d6] to-[#4a2f9e] p-6 text-white shadow-lg shadow-[#7a5ae0]/25 sm:p-7">
                  <p className="text-xs font-semibold tracking-wide text-violet-200 uppercase">
                    {pick({ bn: "টেকনিশিয়ান ড্যাশবোর্ড", en: "Technician Dashboard" })}
                  </p>
                  <h2 className="font-display mt-1.5 text-2xl font-bold">
                    {pick({ bn: `আসসালামু আলাইকুম, ${tech.name}`, en: `Welcome, ${tech.name}` })}
                  </h2>
                  <p className="mt-1.5 max-w-xl text-sm text-violet-100">
                    {pick({
                      bn: "আজকের কাজ, নতুন রিকোয়েস্ট আর আপনার অবস্থা — সব এক জায়গায়। কাজের জন্য প্রস্তুত থাকলে Available করে রাখুন।",
                      en: "Today's jobs, new requests and your status — all in one place. Stay Available when you are ready for work.",
                    })}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-white/15 px-3 py-1.5 ring-1 ring-white/25">
                      {pick({ bn: "চলমান কাজ", en: "Active jobs" })}: {fmtNum(myJobs.length)}
                    </span>
                    <span className="rounded-full bg-white/15 px-3 py-1.5 ring-1 ring-white/25">
                      {pick({ bn: "নতুন রিকোয়েস্ট", en: "New requests" })}: {fmtNum(availableJobs.length)}
                    </span>
                    <span className="rounded-full bg-[#ffb25e] px-3 py-1.5 text-[#4a2a00]">
                      {tech.availability === "available"
                        ? pick({ bn: "● Available (প্রস্তুত)", en: "● Available" })
                        : tech.availability === "busy"
                          ? pick({ bn: "● Busy (ব্যস্ত)", en: "● Busy" })
                          : pick({ bn: "● Offline (অফলাইন)", en: "● Offline" })}
                    </span>
                  </div>
                </div>
                {/* Availability Control */}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5">
                  <div>
                    <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {pick({ bn: "বর্তমান কাজের অবস্থা (Availability)", en: "Current Availability Status" })}
                    </h2>
                    <p className="text-xs text-[var(--text-muted)]">
                      {pick({
                        bn: "কাজের জন্য প্রস্তুত থাকলে 'Available' নির্বাচন করুন।",
                        en: "Set to Available when you are ready to accept new service requests.",
                      })}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: "available", label: { bn: "Available (প্রস্তুত)", en: "Available" }, color: "bg-emerald-600 text-white" },
                        { id: "busy", label: { bn: "Busy (ব্যস্ত)", en: "Busy" }, color: "bg-amber-600 text-white" },
                        { id: "offline", label: { bn: "Offline (অফলাইন)", en: "Offline" }, color: "bg-slate-600 text-white" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleAvailabilityChange(opt.id)}
                        className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                          tech.availability === opt.id
                            ? opt.color
                            : "border border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-muted)]"
                        }`}
                      >
                        {pick(opt.label)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* KPIs */}
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {[
                    {
                      label: { bn: "আমার চলমান কাজ", en: "My Active Jobs" },
                      val: fmtNum(myJobs.length),
                      icon: Wrench,
                    },
                    {
                      label: { bn: "নতুন ওপেন রিকোয়েস্ট", en: "Available Requests" },
                      val: fmtNum(availableJobs.length),
                      icon: Briefcase,
                    },
                    {
                      label: { bn: "সম্পন্ন কাজ", en: "Completed Jobs" },
                      val: fmtNum(completedJobs.length),
                      icon: CheckCircle2,
                    },
                    {
                      label: { bn: "কাজের এলাকা", en: "Service Areas" },
                      val: fmtNum(tech.areas.length),
                      icon: MapPin,
                    },
                  ].map((kpi, i) => {
                    const Icon = kpi.icon;
                    return (
                      <div
                        key={i}
                        className="relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 shadow-xs transition hover:shadow-md sm:p-5"
                      >
                        <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7a5ae0] to-[#ffb25e]" aria-hidden="true" />
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-[var(--text-muted)]">
                            {pick(kpi.label)}
                          </span>
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#7a5ae0]/12 text-[#7a5ae0] dark:bg-violet-500/20 dark:text-violet-300">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </div>
                        <p className="font-display mt-2 text-2xl font-bold text-[var(--text-primary)]">
                          {kpi.val}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Recent Queue Preview */}
                <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {pick({ bn: "সাম্প্রতিক ওপেন ও নির্ধারিত কাজ", en: "Recent & Active Jobs" })}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab("jobs")}
                      className="text-xs font-semibold text-[#7a5ae0] hover:underline dark:text-violet-300"
                    >
                      {pick({ bn: "সব কাজ দেখুন →", en: "View All Jobs →" })}
                    </button>
                  </div>

                  {jobsLoading ? (
                    <p className="text-xs text-[var(--text-muted)]">
                      {pick({ bn: "লোড হচ্ছে...", en: "Loading jobs..." })}
                    </p>
                  ) : [...myJobs, ...availableJobs].length === 0 ? (
                    <p className="text-xs text-[var(--text-muted)]">
                      {pick({
                        bn: "এই মুহূর্তে কোনো নতুন বা চলমান কাজ নেই।",
                        en: "No active or available jobs right now.",
                      })}
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {[...myJobs, ...availableJobs].slice(0, 4).map((job) => (
                        <div
                          key={job.booking_id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-3.5"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-bold text-[#7a5ae0] dark:text-violet-300">
                                {job.booking_id}
                              </span>
                              <StatusBadge status={job.status} />
                            </div>
                            <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                              {job.service_name}
                            </p>
                            <p className="text-xs text-[var(--text-muted)]">
                              {job.property_address} • {job.preferred_schedule}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setJobFilter(job.assignedTechnicianId === tech.id ? "mine" : "available");
                              setActiveTab("jobs");
                            }}
                            className="rabbit-btn-outline !rounded-xl !px-3.5 !py-2 text-xs"
                          >
                            {pick({ bn: "বিস্তারিত", en: "Manage" })}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "jobs" && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      { id: "mine", label: { bn: `আমার কাজ (${fmtNum(myJobs.length)})`, en: `My Jobs (${myJobs.length})` } },
                      { id: "available", label: { bn: `ওপেন রিকোয়েস্ট (${fmtNum(availableJobs.length)})`, en: `Available Queue (${availableJobs.length})` } },
                      { id: "completed", label: { bn: `সম্পন্ন (${fmtNum(completedJobs.length)})`, en: `Completed (${completedJobs.length})` } },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setJobFilter(f.id)}
                      className={`${
                        jobFilter === f.id ? "rabbit-btn" : "rabbit-btn-outline"
                      } !rounded-full !px-4 !py-2 text-xs`}
                    >
                      {pick(f.label)}
                    </button>
                  ))}
                </div>

                {jobsLoading ? (
                  <p className="text-sm text-[var(--text-muted)]">Loading...</p>
                ) : visibleJobs.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[var(--border-color)] bg-[var(--bg-surface)] p-10 text-center text-sm text-[var(--text-muted)]">
                    {pick({ bn: "এই তালিকায় কোনো কাজ নেই।", en: "No jobs in this list." })}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    {visibleJobs.map((job) => {
                      const isMine = job.assignedTechnicianId === tech.id;
                      const busy = actionBusyId === job.booking_id;
                      return (
                        <div
                          key={job.booking_id}
                          className="flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs"
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-mono text-xs font-bold text-[#7a5ae0] dark:text-violet-300">
                                {job.booking_id}
                              </span>
                              <StatusBadge status={job.status} />
                            </div>
                            <h3 className="font-display mt-2 text-base font-bold text-[var(--text-primary)]">
                              {job.service_name}
                            </h3>
                            <p className="mt-1 text-xs text-[var(--text-muted)]">
                              {job.issue_description}
                            </p>

                            <div className="mt-3 space-y-1.5 border-t border-[var(--border-color)] pt-3 text-xs text-[var(--text-muted)]">
                              <p className="flex items-center gap-1.5">
                                <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
                                <span className="font-semibold text-[var(--text-primary)]">
                                  {job.customer_name}
                                </span>
                                <span>•</span>
                                <a
                                  href={`tel:${job.phone}`}
                                  className="inline-flex items-center gap-1 text-[#7a5ae0] hover:underline dark:text-violet-300"
                                >
                                  <Phone className="h-3 w-3" aria-hidden="true" />
                                  {job.phone}
                                </a>
                              </p>
                              <p className="flex items-center gap-1.5">
                                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>{job.property_address}</span>
                              </p>
                              <p className="flex items-center gap-1.5">
                                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>{job.preferred_schedule}</span>
                              </p>
                            </div>
                          </div>

                          {job.status !== "Completed" && job.status !== "Cancelled" && (
                            <div className="mt-4 space-y-2.5 border-t border-[var(--border-color)] pt-3">
                              <input
                                type="text"
                                value={jobNotes[job.booking_id] || ""}
                                onChange={(e) =>
                                  setJobNotes((prev) => ({
                                    ...prev,
                                    [job.booking_id]: e.target.value,
                                  }))
                                }
                                placeholder={pick({
                                  bn: "গ্রাহকের জন্য আপডেট নোট (ঐচ্ছিক)",
                                  en: "Optional update note for customer",
                                })}
                                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-2 text-xs text-[var(--text-primary)]"
                              />
                              <div className="flex flex-wrap gap-2">
                                {!isMine && (
                                  <button
                                    type="button"
                                    disabled={busy}
                                    onClick={() =>
                                      handleJobAction(job.booking_id, {
                                        claim: true,
                                        status:
                                          job.status === "Pending" || job.status === "Reviewed"
                                            ? "Approved"
                                            : undefined,
                                      })
                                    }
                                    className="rabbit-btn flex-1 !rounded-xl !py-2 text-xs disabled:opacity-60"
                                  >
                                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>{pick({ bn: "কাজটি গ্রহণ করুন", en: "Accept Job" })}</span>
                                  </button>
                                )}

                                {isMine && job.status === "Approved" && (
                                  <button
                                    type="button"
                                    disabled={busy}
                                    onClick={() =>
                                      handleJobAction(job.booking_id, { status: "In Progress" })
                                    }
                                    className="rabbit-btn flex-1 !rounded-xl !py-2 text-xs disabled:opacity-60"
                                  >
                                    <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>{pick({ bn: "কাজ শুরু করুন", en: "Start Work" })}</span>
                                  </button>
                                )}

                                {isMine && job.status === "In Progress" && (
                                  <button
                                    type="button"
                                    disabled={busy}
                                    onClick={() =>
                                      handleJobAction(job.booking_id, { status: "Completed" })
                                    }
                                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
                                  >
                                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>{pick({ bn: "সম্পন্ন হিসেবে চিহ্নিত করুন", en: "Mark Completed" })}</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {activeTab === "schedule" && (
              <form
                onSubmit={handleSaveProfileOrSchedule}
                className="max-w-3xl space-y-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6"
              >
                <div>
                  <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {pick({ bn: "সাপ্তাহিক শিডিউল ও কাজের এলাকা", en: "Weekly Schedule & Coverage Areas" })}
                  </h2>
                  <p className="text-xs text-[var(--text-muted)]">
                    {pick({
                      bn: "আপনি যে দিনগুলোতে এবং যে এলাকায় কাজ করতে পারবেন তা নির্ধারণ করুন।",
                      en: "Manage your active working days, hours, and service areas.",
                    })}
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold text-[var(--text-primary)]">
                    {pick({ bn: "কর্মদিবস", en: "Working Days" })}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {ALL_DAYS.map((day) => {
                      const active = workingDays.includes(day);
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => toggleArr(workingDays, setWorkingDays, day)}
                          className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                            active
                              ? "border-[#7a5ae0] bg-[#7a5ae0] text-white"
                              : "border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-muted)]"
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]">
                    {pick({ bn: "কাজের সময়", en: "Working Hours" })}
                  </label>
                  <input
                    type="text"
                    value={workingHours}
                    onChange={(e) => setWorkingHours(e.target.value)}
                    className="w-full max-w-sm rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
                  />
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold text-[var(--text-primary)]">
                    {pick({ bn: "সার্ভিস এলাকা", en: "Service Coverage Areas" })}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SITE_CONFIG.contact.coverageAreas.map((area) => {
                      const active = areas.includes(area.en);
                      return (
                        <button
                          key={area.en}
                          type="button"
                          onClick={() => toggleArr(areas, setAreas, area.en)}
                          className={`rounded-full border px-3 py-1.5 text-xs font-medium ${
                            active
                              ? "border-[#7a5ae0] bg-[#7a5ae0] text-white"
                              : "border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-muted)]"
                          }`}
                        >
                          {pick(area)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={savingProfile}
                  className="rabbit-btn !rounded-xl !px-5 !py-2.5 text-xs disabled:opacity-60"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {savingProfile
                      ? pick({ bn: "সংরক্ষণ হচ্ছে...", en: "Saving..." })
                      : pick({ bn: "শিডিউল সেভ করুন", en: "Save Schedule" })}
                  </span>
                </button>
              </form>
            )}

            {activeTab === "profile" && (
              <form
                onSubmit={handleSaveProfileOrSchedule}
                className="max-w-3xl space-y-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6"
              >
                <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {pick({ bn: "প্রোফাইল ও দক্ষতা আপডেট করুন", en: "Profile & Skills" })}
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]">
                      {pick({ bn: "নাম", en: "Full Name" })}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]">
                      {pick({ bn: "ফোন নম্বর", en: "Phone" })}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
                    />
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
                      {pick({ bn: "পরিচিতি / বায়ো", en: "Bio" })}
                    </label>
                    <input
                      type="text"
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
                    />
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold text-[var(--text-primary)]">
                    {pick({ bn: "সার্ভিস দক্ষতা", en: "Service Skills" })}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SERVICES.map((s) => {
                      const active = skills.includes(s.slug);
                      return (
                        <button
                          key={s.slug}
                          type="button"
                          onClick={() => toggleArr(skills, setSkills, s.slug)}
                          className={`rounded-full border px-3 py-1.5 text-xs font-medium ${
                            active
                              ? "border-[#7a5ae0] bg-[#7a5ae0] text-white"
                              : "border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-muted)]"
                          }`}
                        >
                          {pick(s.chipLabel ?? s.title)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={savingProfile}
                  className="rabbit-btn !rounded-xl !px-5 !py-2.5 text-xs disabled:opacity-60"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {savingProfile
                      ? pick({ bn: "সংরক্ষণ হচ্ছে...", en: "Saving..." })
                      : pick({ bn: "প্রোফাইল সেভ করুন", en: "Save Profile" })}
                  </span>
                </button>
              </form>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
