"use client";

import { Moon, Sun } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import { useTheme } from "@/lib/theme/context";

/**
 * Appearance Mode pill toggle inspired by Image 2:
 * Dual-slot pill with Sun & Moon icons and smooth sliding circular thumb.
 */
export function AppearanceToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="relative inline-flex h-10 w-[76px] shrink-0 items-center justify-between rounded-full border border-[var(--border-color)] bg-slate-100 p-1 shadow-inner transition-colors duration-300 dark:border-[#27272d] dark:bg-[#121215]"
    >
      {/* Sliding active thumb */}
      <span
        aria-hidden="true"
        className={`absolute top-1 left-1 h-8 w-8 rounded-full bg-white shadow-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-[#222228] ${
          isDark ? "translate-x-9" : "translate-x-0"
        }`}
      />
      <span className="relative z-10 flex h-8 w-8 items-center justify-center">
        <Sun
          className={`h-4 w-4 transition-colors duration-300 ${
            !isDark ? "text-amber-500" : "text-slate-500"
          }`}
          aria-hidden="true"
        />
      </span>
      <span className="relative z-10 flex h-8 w-8 items-center justify-center">
        <Moon
          className={`h-4 w-4 transition-colors duration-300 ${
            isDark ? "text-amber-400" : "text-slate-400"
          }`}
          aria-hidden="true"
        />
      </span>
    </button>
  );
}

/**
 * Clear two-label segmented control ("বাং | EN") with both labels always visible.
 */
export function LanguageToggle() {
  const { locale, toggleLocale } = useI18n();
  const isEn = locale === "en";

  return (
    <button
      type="button"
      onClick={toggleLocale}
      role="switch"
      aria-checked={isEn}
      aria-label={isEn ? "Switch language to Bangla" : "Switch language to English"}
      className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-full border border-[var(--border-color)] bg-[var(--bg-page)] p-1 shadow-xs"
    >
      <span
        className={`rounded-full px-2.5 py-1 text-xs font-bold transition-colors ${
          !isEn
            ? "bg-[#7a5ae0] text-white shadow-xs"
            : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        }`}
      >
        বাং
      </span>
      <span
        className={`rounded-full px-2.5 py-1 text-xs font-bold transition-colors ${
          isEn
            ? "bg-[#7a5ae0] text-white shadow-xs"
            : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        }`}
      >
        EN
      </span>
    </button>
  );
}
