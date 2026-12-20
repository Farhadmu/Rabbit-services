# Rabbit Service — আপনার প্রপার্টি, আমাদের সম্পূর্ণ দায়িত্ব

**একটি কলেই, সম্পত্তির সকল সমাধান। One Call. Complete Property Solutions.**

🌐 Live: https://rabbit-delta-three.vercel.app/
📦 Repository: https://github.com/samibiswas/Rabbit

Rabbit Service-এর bilingual (বাংলা / English) web platform — home maintenance, cleaning, shifting, renovation ও property solutions-এর জন্য। Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript** and **Tailwind CSS v4**, deployed on **Vercel**.

---

## Key Features

- **Bilingual UI (বাংলা / English) + light/dark theme**
  - Premium typography: **Anek Bangla** (Bangla headlines), **Plus Jakarta Sans** (English), **Hind Siliguri** (body) — proper Bengali conjuncts, no broken glyphs.
  - Animated hero: branded service van arrives, technician steps down and walks to the house.
- **Service catalogue — 3 categories**
  1. মেরামত ও টেকনিক্যাল সার্ভিস
  2. ক্লিনিং, শিফটিং ও মেইনটেন্যান্স
  3. নতুন নির্মাণ, রেনোভেশন ও ইন্টেরিয়র
  - Searchable/filterable `/services`, individual service pages, real 9-member technician team (`/team`), About, Contact.
  - মানিকগঞ্জ first/default coverage; prices shown as “মূল্য জানতে কল করুন” (no public price list).
  - Payment badges (display only): Cash, bKash, Nagad, Rocket, Card.
- **Online booking & tracking**
  - Guided booking starting with property type (আবাসিক / কমার্শিয়াল / নতুন নির্মাণ), category/service filtering by type.
  - Booking ID + mobile number দিয়ে protected `/track-booking` status timeline.
  - 5-day service guarantee terms in FAQ (same problem recurs → labour free; parts/travel extra).
- **Admin & technician portals**
  - Protected `/admin` dashboard: bookings, status workflow, and a website content editor.
  - Technician portal for the field team.
  - Admin setup is environment-based (no default password in code).

## Tech Stack

- **Framework:** Next.js 15.5 (App Router) · React 19 · TypeScript (strict)
- **UI & Motion:** Tailwind CSS v4 · Framer Motion · Lucide Icons
- **Auth & Security:** Auth.js (NextAuth v5) · scrypt password hashing · Zod validation · rate limiting · HMAC-protected tracking
- **Data:** Google Sheets adapter (server-only) with local fallback in development
- **Quality:** Vitest · ESLint · `tsc --noEmit`

## Getting Started

```bash
npm install
cp .env.example .env.local   # fill in your own values — never commit .env.local
npm run dev
```

Open http://localhost:3000

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Production server |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm run test` | Vitest unit tests |

---

© Rabbit Service. All rights reserved.

## Production Environment

সব environment variable-এর template ও ব্যাখ্যা: [`.env.example`](.env.example) ·
Launch-এর বাকি কাজ: [`LAUNCH_CHECKLIST.md`](LAUNCH_CHECKLIST.md)

Required in production: `AUTH_SECRET`, `ADMIN_ALLOWED_EMAILS`,
`ADMIN_PASSWORD_HASH`, `GOOGLE_SHEETS_SPREADSHEET_ID`,
`GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY`,
`TRACKING_SECRET_PEPPER`, `NEXT_PUBLIC_SITE_URL`.
Recommended: Cloudflare Turnstile keys. Optional: Upstash Redis.
কোনো আসল secret কখনো repo-তে commit করা যাবে না — Vercel Environment
Variables-এ বসাতে হবে।
