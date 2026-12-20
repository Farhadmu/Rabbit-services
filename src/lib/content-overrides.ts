"use client";
import { useEffect, useState } from "react";

export type ContentOverrides = {
  contact?: { phoneDisplay?: string; whatsappDisplay?: string; email?: string; addressBn?: string; areasBn?: string };
  hero?: { headingBn?: string; headingEn?: string };
  services?: Record<string, { titleBn?: string; titleEn?: string; descBn?: string; descEn?: string; image?: string }>;
  categories?: Record<string, { titleBn?: string; titleEn?: string; descBn?: string; descEn?: string; image?: string }>;
  team?: Record<string, { nameBn?: string; nameEn?: string; image?: string }>;
};
const KEY = "rabbit-content-overrides-v1";
export function loadOverrides(): ContentOverrides {
  try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
}
export function saveOverrides(o: ContentOverrides) {
  localStorage.setItem(KEY, JSON.stringify(o));
  window.dispatchEvent(new Event("rabbit-content-updated"));
}
export function useContentOverrides(): ContentOverrides {
  const [o, setO] = useState<ContentOverrides>({});
  useEffect(() => {
    const update = () => setO(loadOverrides());
    update();
    window.addEventListener("rabbit-content-updated", update);
    window.addEventListener("storage", update);
    return () => { window.removeEventListener("rabbit-content-updated", update); window.removeEventListener("storage", update); };
  }, []);
  return o;
}
