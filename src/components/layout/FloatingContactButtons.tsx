"use client";

import Image from "next/image";
import { SITE_CONFIG } from "@/config/site";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7 fill-current" aria-hidden="true">
      <path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4.6 28l6.6-1.3c1.5.8 3.1 1.2 4.8 1.2 6.6 0 12-5.3 12-11.9S22.6 3 16 3Zm5.9 16.9c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.5-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1.1-1.4-1.1-2.7s.7-1.9.9-2.2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.1.3.7 1.2 1.6 1.9 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.3 1.3Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <Image src="/images/brands/facebook.svg" alt="" width={34} height={34} style={{ width: 34, height: 34 }} />
  );
}

function CallIcon() {
  // Official-style filled handset glyph
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

const buttons = [
  {
    label: "WhatsApp",
    href: SITE_CONFIG.contact.whatsappHref,
    bg: "#25d366",
    icon: <WhatsAppIcon />,
    external: true,
  },
  {
    label: "Call",
    href: SITE_CONFIG.contact.phoneHref,
    bg: "#f47c3c",
    icon: <CallIcon />,
    external: false,
  },
  {
    label: "Facebook",
    href: SITE_CONFIG.contact.facebookHref,
    bg: "#ffffff",
    icon: <FacebookIcon />,
    external: true,
  },
];

export function FloatingContactButtons() {
  return (
    <div
      style={{ position: "fixed", right: 12, bottom: 104, zIndex: 60, display: "flex", flexDirection: "column", gap: 8 }}
      aria-label="Quick contact"
    >
      {buttons.map((b) => (
        <a
          key={b.label}
          href={b.href}
          {...(b.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          aria-label={b.label}
          title={b.label}
          style={{ width: 48, height: 48, borderRadius: "50%", background: b.bg, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 20px rgba(0,0,0,.25)", border: "2px solid rgba(255,255,255,.9)" }}
        >
          {b.icon}
        </a>
      ))}
    </div>
  );
}
