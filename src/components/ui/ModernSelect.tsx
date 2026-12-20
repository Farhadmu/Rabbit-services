"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Search, X, type LucideIcon } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

export function ModernSelect({
  value,
  onChange,
  options,
  placeholder,
  icon: Icon,
  ariaLabel,
  searchPlaceholder = "Search...",
}: {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder: string;
  icon: LucideIcon;
  ariaLabel: string;
  searchPlaceholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((opt) => opt.label.toLowerCase().includes(q));
  }, [options, query]);

  useEffect(() => {
    const onOutside = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Lock body scroll when bottom sheet is open on mobile (< 640px)
  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
    if (!isMobile) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const listMarkup = (
    <>
      {/* Live Search (text-base prevents iOS auto-zoom) */}
      <div className="border-b border-[var(--border-color)] p-2.5 sm:p-2">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full rounded-xl bg-slate-100 py-2.5 pr-3 pl-9 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none sm:py-2 sm:text-sm dark:bg-[#1a1a20] dark:text-slate-100"
          />
        </div>
      </div>

      <ul role="listbox" className="max-h-[48vh] overflow-y-auto p-2 sm:max-h-60 sm:p-1.5">
        <li>
          <button
            type="button"
            role="option"
            aria-selected={value === ""}
            onClick={() => {
              onChange("");
              setOpen(false);
            }}
            className={`flex min-h-[48px] w-full items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors ${
              value === ""
                ? "bg-[#7a5ae0]/10 font-semibold text-[#7a5ae0] dark:text-violet-300"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#1a1a20]"
            }`}
          >
            <span>{placeholder}</span>
            {value === "" && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
          </button>
        </li>

        {filteredOptions.map((opt) => {
          const isSelected = opt.value === value;
          return (
            <li key={opt.value}>
              <button
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`flex min-h-[48px] w-full items-center justify-between gap-2 rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                  isSelected
                    ? "bg-[#7a5ae0] font-semibold text-white"
                    : "text-slate-800 hover:bg-[#f3f0fa] hover:text-[#7a5ae0] dark:text-slate-200 dark:hover:bg-[#1a1a20] dark:hover:text-violet-300"
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
              </button>
            </li>
          );
        })}

        {filteredOptions.length === 0 && (
          <li className="px-4 py-6 text-center text-sm text-slate-400">No matching options</li>
        )}
      </ul>
    </>
  );

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border bg-white px-4 py-2.5 text-left text-base font-medium transition-all sm:text-sm dark:bg-[#121215] ${
          open
            ? "border-[#7a5ae0] ring-2 ring-[#7a5ae0]/25"
            : "border-white/20 hover:border-[#7a5ae0]/50 dark:border-[#27272d]"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <Icon className="h-4 w-4 shrink-0 text-[#7a5ae0] dark:text-violet-400" aria-hidden="true" />
          <span
            className={`truncate ${
              selected ? "text-slate-900 dark:text-slate-100" : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {selected ? selected.label : placeholder}
          </span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-300 dark:text-slate-400 ${
            open ? "rotate-180 text-[#7a5ae0]" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Mobile Backdrop (< 640px) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs sm:hidden"
              aria-hidden="true"
            />

            {/* Mobile Bottom Sheet (< 640px) */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 bottom-0 z-50 flex max-h-[70vh] flex-col rounded-t-3xl border-t border-[var(--border-color)] bg-white pb-[env(safe-area-inset-bottom)] shadow-2xl sm:hidden dark:bg-[#121215]"
            >
              <div className="mx-auto mt-2.5 h-1.5 w-12 shrink-0 rounded-full bg-slate-300 dark:bg-slate-700" />
              <div className="flex items-center justify-between border-b border-[var(--border-color)] px-4 py-3">
                <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                  {placeholder}
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {listMarkup}
            </motion.div>

            {/* Desktop / Tablet Dropdown (>= 640px) */}
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="absolute right-0 left-0 z-50 mt-2 hidden overflow-hidden rounded-2xl border border-[var(--border-color)] bg-white shadow-2xl sm:block dark:bg-[#121215]"
            >
              {listMarkup}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
