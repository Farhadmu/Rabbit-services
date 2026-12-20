# Launch Checklist — Rabbit Service

Live: https://rabbit-delta-three.vercel.app/ · Repo: samibiswas/Rabbit
সর্বশেষ update: 18 Dec 2026 (production files cleanup)

## ✅ Done

- [x] Demo mode off: `SITE_CONFIG.isDemo = false`, `contact.isDemo = false`
- [x] Technician login থেকে demo account auto-fill/credential সরানো;
      production-এ demo technician seed বন্ধ (real account ছাড়া login হবে না)
- [x] আসল contact: call +880 18 0585 0980, WhatsApp +880 18 0585 0981,
      Facebook/Instagram `rabbitservice.bd`
- [x] আসল address: House-11, Road-16, Block-C, Mirpur, Dhaka-1216
- [x] 5-day service guarantee wording (FAQ/About-এ; labour free, parts/travel extra)
- [x] Official Rabbit logo (light/dark), brand images, category/service images
- [x] 3 category, service catalogue, CC Camera + Water Purifier সহ
- [x] Public price নেই — "মূল্য জানতে কল করুন" / "মূল্য আলোচনা সাপেক্ষে"
      (demo price শুধু code data-তে, customer দেখে না)
- [x] আসল 9-member team; technicians-এর personal number public page **এবং
      code bundle** থেকে সরানো (office number-ই সব জায়গায়)
- [x] মানিকগঞ্জ coverage list-এ first/default
- [x] Booking: property type → category → service, payment badges display-only
- [x] Fallback site URL ঠিক করা (`rabbit-delta-three.vercel.app`)
- [x] `.env.example` complete production template (Bangla commentসহ)
- [x] `.gitignore`-এ সব env file বাদ (শুধু `.env.example` যায়), `.env.local` commit হয় না
- [x] README update (live link, features, production env section)

## ⏳ Pending — সামির সিদ্ধান্ত/secret লাগবে

### Production env (Vercel → Settings → Environment Variables, তারপর Redeploy)
- [ ] `AUTH_SECRET` — `openssl rand -base64 32` দিয়ে বানাতে হবে
- [ ] `AUTH_TRUST_HOST=true`
- [ ] `ADMIN_ALLOWED_EMAILS` — সামির ঠিক করা admin email
- [ ] `ADMIN_PASSWORD_HASH` — password secure ভাবে নিয়ে
      `node scripts/hash-password.mjs` দিয়ে hash; **password chat-এ নয়**।
      এগুলো না বসালে /admin/login-এ "Server error"/setup notice আসবে
- [ ] `GOOGLE_SHEETS_SPREADSHEET_ID` + `GOOGLE_SERVICE_ACCOUNT_EMAIL` +
      `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` — Sheet-এ `Bookings` +
      `BookingTimeline` tab, service account-কে Editor share করতে হবে।
      না বসালে production booking save হবে না
- [ ] `TRACKING_SECRET_PEPPER` — random secret; live-এর পর বদলানো যাবে না
- [ ] `NEXT_PUBLIC_SITE_URL=https://rabbit-delta-three.vercel.app`
      (নিজের domain কিনলে update)
- [ ] `NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY` —
      Cloudflare Turnstile; না বসালে production booking submit বন্ধ (fail-closed)
- [ ] (Optional) `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` —
      distributed rate limiting; না বসালে in-memory চলবে

### Business data confirm
- [ ] Support email: site-এ `info@rabbitservice.bd` আছে — সত্যিই চালু কিনা
      confirm, না হলে আসল email দিতে হবে (invent করা হয়নি)
- [ ] পুরো coverage area confirm (এখন মানিকগঞ্জ + ঢাকার তালিকাভুক্ত এলাকা)
- [ ] Fardin Ahsan-এর সঠিক mobile number (আগেরটা ১ digit কম ছিল)
- [ ] ৯ technician-এর আসল portal account (email/phone + password) তৈরি
- [ ] Admin content editor-এর edit সবার জন্য persist করতে database/storage
      (এখন browser/demo save)
- [ ] নিজের domain (চাইলে) + Vercel-এ connect
- [ ] GitHub repo public/private সিদ্ধান্ত — personal number পুরনো commit
      history-তে আছে, private করাই নিরাপদ; public রাখলে clean history লাগবে
- [ ] Original repo owner-এর commercial-use permission confirm

## Launch test (env বসানোর পর)
- [ ] Homepage 200, mobile + desktop ঠিকঠাক
- [ ] /admin/login-এ আসল email/password দিয়ে login
- [ ] Test booking → Google Sheet `Bookings` tab-এ row
- [ ] /track-booking-এ Booking ID + mobile দিয়ে status
- [ ] Admin-এ booking status update
