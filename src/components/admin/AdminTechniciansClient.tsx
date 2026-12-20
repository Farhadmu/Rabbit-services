"use client";

import { useState } from "react";
import { Ban, CheckCircle2, Clock, MapPin, Phone, Wrench } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import type { PublicTechnicianProfile, TechnicianAccountStatus } from "@/types/technician";

export function AdminTechniciansClient({
  initialTechnicians,
}: {
  initialTechnicians: PublicTechnicianProfile[];
}) {
  const { pick } = useI18n();
  const [technicians, setTechnicians] = useState<PublicTechnicianProfile[]>(initialTechnicians);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const handleStatusChange = async (id: string, status: TechnicianAccountStatus) => {
    setBusyId(id);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/technicians/${encodeURIComponent(id)}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = (await res.json()) as { technician?: PublicTechnicianProfile; error?: string };
      if (!res.ok || !data.technician) {
        setFeedback({ type: "err", text: data.error || "Failed to update technician status." });
        return;
      }
      setTechnicians((prev) => prev.map((t) => (t.id === id ? data.technician! : t)));
      setFeedback({
        type: "ok",
        text: pick({
          bn: `${data.technician.name} (${id}) স্ট্যাটাস "${status}" করা হয়েছে।`,
          en: `Updated ${data.technician.name} (${id}) to "${status}".`,
        }),
      });
    } catch {
      setFeedback({ type: "err", text: "Network error while updating technician." });
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
          {pick({ bn: "টেকনিশিয়ান ব্যবস্থাপনা", en: "Technician Management" })}
        </h1>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          {pick({
            bn: "নতুন আবেদন যাচাই করে Active করুন—Active না হওয়া পর্যন্ত টেকনিশিয়ান কোনো কাজের তালিকা দেখতে পারবেন না।",
            en: "Verify and activate technician applications. Pending or suspended technicians cannot access customer jobs.",
          })}
        </p>
      </div>

      {feedback && (
        <div
          role="status"
          className={`rounded-xl px-4 py-3 text-xs font-semibold ${
            feedback.type === "ok"
              ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
              : "bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {technicians.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[var(--border-color)] bg-[var(--bg-surface)] p-12 text-center text-sm text-[var(--text-muted)]">
          {pick({ bn: "এখনো কোনো টেকনিশিয়ান আবেদন করেনি।", en: "No technician accounts yet." })}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {technicians.map((tech) => {
            const busy = busyId === tech.id;
            return (
              <article
                key={tech.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-xs font-bold text-[#7a5ae0] dark:text-violet-300">
                        {tech.id}
                      </span>
                      <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        {tech.name}
                      </h2>
                      <p className="text-xs text-[var(--text-muted)]">
                        {tech.email} •{" "}
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3 w-3" aria-hidden="true" />
                          {tech.phone}
                        </span>
                      </p>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                        tech.status === "active"
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : tech.status === "suspended"
                            ? "bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
                            : "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                      }`}
                    >
                      {tech.status === "active" ? (
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : tech.status === "suspended" ? (
                        <Ban className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{tech.status}</span>
                    </span>
                  </div>

                  {tech.bio && (
                    <p className="mt-2.5 text-xs text-[var(--text-muted)]">{tech.bio}</p>
                  )}

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tech.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[#7a5ae0] dark:text-violet-300"
                      >
                        <Wrench className="h-3 w-3" aria-hidden="true" />
                        {skill}
                      </span>
                    ))}
                  </div>

                  <p className="mt-3 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#7a5ae0]" aria-hidden="true" />
                    <span>
                      {tech.areas.join(", ")} • {tech.experienceYears} yrs exp
                    </span>
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border-color)] pt-3.5">
                  {tech.status !== "active" && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handleStatusChange(tech.id, "active")}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{pick({ bn: "অনুমোদন করুন (Activate)", en: "Approve & Activate" })}</span>
                    </button>
                  )}
                  {tech.status !== "suspended" && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handleStatusChange(tech.id, "suspended")}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-rose-300 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-60 dark:border-rose-800 dark:text-rose-400 dark:hover:bg-rose-950/30"
                    >
                      <Ban className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{pick({ bn: "স্থগিত করুন (Suspend)", en: "Suspend" })}</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
