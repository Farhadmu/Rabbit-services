"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ImagePlus, RotateCcw, Save } from "lucide-react";
import { SERVICE_CATEGORIES, SERVICES, TEAM_MEMBERS } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { loadOverrides, saveOverrides, type ContentOverrides } from "@/lib/content-overrides";

const input =
  "w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)]";
const label = "block text-xs font-semibold text-[var(--text-muted)] mb-1";

function ImageField({ value, onChange }: { value?: string; onChange: (v: string) => void }) {
  return (
    <div>
      <span className={label}>ছবি (URL অথবা upload)</span>
      <div className="flex gap-2">
        <input
          className={input}
          value={value?.startsWith("data:") ? "" : value || ""}
          placeholder="https://… অথবা /images/…"
          onChange={(e) => onChange(e.target.value)}
        />
        <label className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-[var(--border-color)] px-3 text-xs font-semibold">
          <ImagePlus className="h-4 w-4" aria-hidden="true" /> Upload
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              if (f.size > 700_000) {
                alert("ছবি 700KB-এর মধ্যে রাখুন (browser storage সীমা)");
                return;
              }
              const r = new FileReader();
              r.onload = () => onChange(String(r.result));
              r.readAsDataURL(f);
            }}
          />
        </label>
      </div>
      {value ? (
        <Image
          src={value}
          alt=""
          width={128}
          height={80}
          unoptimized
          className="mt-2 h-20 w-32 rounded-lg object-cover"
        />
      ) : null}
    </div>
  );
}

export function AdminContentClient() {
  const [o, setO] = useState<ContentOverrides>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setO(loadOverrides());
  }, []);

  const set = (fn: (d: ContentOverrides) => void) =>
    setO((prev) => {
      const d = structuredClone(prev);
      fn(d);
      return d;
    });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">ওয়েবসাইট কনটেন্ট</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          এখান থেকে ছবি, নাম, বর্ণনা, যোগাযোগ আর এলাকা বদলালে site-এ সঙ্গে সঙ্গে দেখা যাবে।{" "}
          <strong>সতর্কতা (demo):</strong> এখন save হচ্ছে এই browser-এই, সব visitor-এর জন্য স্থায়ী করতে database/storage যোগ করতে হবে।
        </p>
      </div>

      <section className="space-y-4 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5">
        <h2 className="font-display text-lg font-bold">যোগাযোগ ও Hero</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <span className={label}>ফোন</span>
            <input
              className={input}
              value={o.contact?.phoneDisplay ?? SITE_CONFIG.contact.phoneDisplay}
              onChange={(e) => set((d) => { (d.contact ??= {}).phoneDisplay = e.target.value; })}
            />
          </div>
          <div>
            <span className={label}>WhatsApp</span>
            <input
              className={input}
              value={o.contact?.whatsappDisplay ?? SITE_CONFIG.contact.whatsappDisplay}
              onChange={(e) => set((d) => { (d.contact ??= {}).whatsappDisplay = e.target.value; })}
            />
          </div>
          <div>
            <span className={label}>Email</span>
            <input
              className={input}
              value={o.contact?.email ?? SITE_CONFIG.contact.email}
              onChange={(e) => set((d) => { (d.contact ??= {}).email = e.target.value; })}
            />
          </div>
          <div>
            <span className={label}>ঠিকানা</span>
            <input
              className={input}
              value={o.contact?.addressBn ?? SITE_CONFIG.contact.address.bn}
              onChange={(e) => set((d) => { (d.contact ??= {}).addressBn = e.target.value; })}
            />
          </div>
          <div className="sm:col-span-2">
            <span className={label}>সেবা এলাকা (কমা দিয়ে আলাদা করুন)</span>
            <input
              className={input}
              value={o.contact?.areasBn ?? SITE_CONFIG.contact.coverageAreas.map((a) => a.bn).join(", ")}
              onChange={(e) => set((d) => { (d.contact ??= {}).areasBn = e.target.value; })}
            />
          </div>
          <div>
            <span className={label}>Hero heading (বাংলা)</span>
            <input
              className={input}
              value={o.hero?.headingBn ?? SITE_CONFIG.heading.bn}
              onChange={(e) => set((d) => { (d.hero ??= {}).headingBn = e.target.value; })}
            />
          </div>
          <div>
            <span className={label}>Hero heading (English)</span>
            <input
              className={input}
              value={o.hero?.headingEn ?? SITE_CONFIG.heading.en}
              onChange={(e) => set((d) => { (d.hero ??= {}).headingEn = e.target.value; })}
            />
          </div>
        </div>
      </section>

      <section className="space-y-5 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5">
        <h2 className="font-display text-lg font-bold">Category</h2>
        {SERVICE_CATEGORIES.map((c) => (
          <div key={c.id} className="grid gap-3 border-t border-[var(--border-color)] pt-4 sm:grid-cols-2">
            <div>
              <span className={label}>নাম (বাংলা)</span>
              <input
                className={input}
                value={o.categories?.[c.id]?.titleBn ?? c.title.bn}
                onChange={(e) => set((d) => { ((d.categories ??= {})[c.id] ??= {}).titleBn = e.target.value; })}
              />
            </div>
            <div>
              <span className={label}>Name (English)</span>
              <input
                className={input}
                value={o.categories?.[c.id]?.titleEn ?? c.title.en}
                onChange={(e) => set((d) => { ((d.categories ??= {})[c.id] ??= {}).titleEn = e.target.value; })}
              />
            </div>
            <div>
              <span className={label}>বর্ণনা (বাংলা)</span>
              <input
                className={input}
                value={o.categories?.[c.id]?.descBn ?? c.description.bn}
                onChange={(e) => set((d) => { ((d.categories ??= {})[c.id] ??= {}).descBn = e.target.value; })}
              />
            </div>
            <div>
              <span className={label}>Description (English)</span>
              <input
                className={input}
                value={o.categories?.[c.id]?.descEn ?? c.description.en}
                onChange={(e) => set((d) => { ((d.categories ??= {})[c.id] ??= {}).descEn = e.target.value; })}
              />
            </div>
            <div className="sm:col-span-2">
              <ImageField
                value={o.categories?.[c.id]?.image ?? c.image}
                onChange={(v) => set((d) => { ((d.categories ??= {})[c.id] ??= {}).image = v; })}
              />
            </div>
          </div>
        ))}
      </section>

      <section className="space-y-5 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5">
        <h2 className="font-display text-lg font-bold">Service ({SERVICES.length}টি)</h2>
        {SERVICES.map((s) => (
          <div key={s.slug} className="grid gap-3 border-t border-[var(--border-color)] pt-4 sm:grid-cols-2">
            <div>
              <span className={label}>নাম (বাংলা)</span>
              <input
                className={input}
                value={o.services?.[s.slug]?.titleBn ?? s.title.bn}
                onChange={(e) => set((d) => { ((d.services ??= {})[s.slug] ??= {}).titleBn = e.target.value; })}
              />
            </div>
            <div>
              <span className={label}>Name (English)</span>
              <input
                className={input}
                value={o.services?.[s.slug]?.titleEn ?? s.title.en}
                onChange={(e) => set((d) => { ((d.services ??= {})[s.slug] ??= {}).titleEn = e.target.value; })}
              />
            </div>
            <div>
              <span className={label}>বর্ণনা (বাংলা)</span>
              <input
                className={input}
                value={o.services?.[s.slug]?.descBn ?? s.shortDescription.bn}
                onChange={(e) => set((d) => { ((d.services ??= {})[s.slug] ??= {}).descBn = e.target.value; })}
              />
            </div>
            <div>
              <span className={label}>Description (English)</span>
              <input
                className={input}
                value={o.services?.[s.slug]?.descEn ?? s.shortDescription.en}
                onChange={(e) => set((d) => { ((d.services ??= {})[s.slug] ??= {}).descEn = e.target.value; })}
              />
            </div>
            <div className="sm:col-span-2">
              <ImageField
                value={o.services?.[s.slug]?.image ?? s.image}
                onChange={(v) => set((d) => { ((d.services ??= {})[s.slug] ??= {}).image = v; })}
              />
            </div>
          </div>
        ))}
      </section>

      <section className="space-y-5 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5">
        <h2 className="font-display text-lg font-bold">Team Member</h2>
        {TEAM_MEMBERS.map((m) => (
          <div key={m.id} className="grid gap-3 border-t border-[var(--border-color)] pt-4 sm:grid-cols-2">
            <div>
              <span className={label}>নাম ({m.id}) — বাংলা</span>
              <input
                className={input}
                value={o.team?.[m.id]?.nameBn ?? m.name.bn}
                onChange={(e) => set((d) => { ((d.team ??= {})[m.id] ??= {}).nameBn = e.target.value; })}
              />
            </div>
            <div>
              <span className={label}>Name ({m.id}) — English</span>
              <input
                className={input}
                value={o.team?.[m.id]?.nameEn ?? m.name.en}
                onChange={(e) => set((d) => { ((d.team ??= {})[m.id] ??= {}).nameEn = e.target.value; })}
              />
            </div>
            <div className="sm:col-span-2">
              <ImageField
                value={o.team?.[m.id]?.image ?? `/images/team/${m.id}.svg`}
                onChange={(v) => set((d) => { ((d.team ??= {})[m.id] ??= {}).image = v; })}
              />
            </div>
          </div>
        ))}
      </section>

      <div className="sticky bottom-4 flex gap-3">
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl bg-[#7a5ae0] px-5 py-3 text-sm font-bold text-white shadow-lg"
          onClick={() => {
            try {
              saveOverrides(o);
              setSaved(true);
              setTimeout(() => setSaved(false), 2500);
            } catch {
              alert("Save হয়নি, ছবি বেশি বড় হতে পারে");
            }
          }}
        >
          <Save className="h-4 w-4" aria-hidden="true" /> {saved ? "Save হয়েছে ✓" : "Save করুন"}
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-bold"
          onClick={() => {
            saveOverrides({});
            setO({});
            location.reload();
          }}
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> আগের অবস্থায় ফেরত
        </button>
      </div>
    </div>
  );
}
