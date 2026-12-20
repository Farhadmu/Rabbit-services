"use client";

import { motion, useReducedMotion } from "framer-motion";
import { RABBIT_LOGO_FULL, RABBIT_LOGO_ICON_WHITE } from "@/lib/brand-logo";
import "./hero-car-background.css";

/**
 * Hero scene: ভাঙা-কমলা বাড়ি, premium কমলা van এসে থামে,
 * Rabbit Service কর্তৃক যাচাইকৃত technician professional toolbox নিয়ে বাড়ির দিকে যায়।
 * বাড়ির দেয়ালে AC থেকে পানি ফোঁটা — সমস্যার ছোট ইঙ্গিত।
 */
type Props = { logoSrc?: string; className?: string };

const TEAL = "#175263";
const PURPLE = "#7a5ae0";

export default function HeroCarBackground({ className = "" }: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={`hcb-root ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 640 420"
        preserveAspectRatio="xMidYMax meet"
        className="hcb-svg"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Rabbit Service technician arriving at a house"
      >
        <defs>
          <linearGradient id="hcb-van" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9a7cf5" />
            <stop offset="55%" stopColor="#7a5ae0" />
            <stop offset="100%" stopColor="#5f3fd1" />
          </linearGradient>
          <linearGradient id="hcb-van-panel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffc38f" />
            <stop offset="100%" stopColor="#ff9e57" />
          </linearGradient>
          <linearGradient id="hcb-roof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f79a5f" />
            <stop offset="100%" stopColor="#ec7c3e" />
          </linearGradient>
          <linearGradient id="hcb-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fbe3cb" />
            <stop offset="100%" stopColor="#f6cfab" />
          </linearGradient>
          <linearGradient id="hcb-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e6f2f7" />
            <stop offset="100%" stopColor="#b9d6e2" />
          </linearGradient>
          <linearGradient id="hcb-uniform" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b6cf0" />
            <stop offset="100%" stopColor="#6a44d6" />
          </linearGradient>
          <linearGradient id="hcb-skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f6c491" />
            <stop offset="100%" stopColor="#eda96f" />
          </linearGradient>
          <radialGradient id="hcb-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7a4a21" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#7a4a21" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ground */}
        <ellipse cx="320" cy="376" rx="300" ry="14" fill="url(#hcb-shadow)" />
        <line x1="24" y1="372" x2="616" y2="372" stroke="#b6a58f" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />

        {/* house */}
        <g>
          <rect x="352" y="196" width="216" height="176" rx="4" fill="url(#hcb-wall)" stroke={TEAL} strokeWidth="7" />
          <path d="M330 202 L460 92 L590 202 Z" fill="url(#hcb-roof)" stroke={TEAL} strokeWidth="7" strokeLinejoin="round" />
          {/* roof tiles + one slipped/broken tile = house needs repair */}
          <path d="M386 166 h148 M410 142 h100" stroke="#d96f33" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
          <path d="M508 150 l26 22 l-14 8 l-24-20 Z" fill="#c95f27" stroke={TEAL} strokeWidth="3.5" strokeLinejoin="round" transform="rotate(9 512 165)" />
          {/* wall cracks + chipped plaster */}
          <path d="M470 214 l-8 16 l10 10 l-12 18 l7 12" fill="none" stroke="#b98a5e" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M462 240 l-16 6 M466 262 l14 8" stroke="#b98a5e" strokeWidth="3" strokeLinecap="round" />
          <path d="M372 214 q14-8 24 2 q-4 12-16 12 q-12-2-8-14" fill="#eebd8f" opacity="0.8" />
          <path d="M540 330 q16-6 24 6 q-6 12-18 10 q-12-4-6-16" fill="#eebd8f" opacity="0.75" />
          {/* window: plain glass, small crack in one corner */}
          <rect x="384" y="232" width="66" height="66" rx="6" fill="url(#hcb-glass)" stroke={TEAL} strokeWidth="6" />
          <path d="M417 232 V298 M384 265 H450" stroke={TEAL} strokeWidth="5" />
          <path d="M450 232 l-14 14 M450 246 l-20 4 M436 246 l-2 16" stroke="#7fa3b5" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* door: tall enough for the technician to walk through */}
          <rect x="492" y="218" width="52" height="154" rx="8" fill={TEAL} />
          <rect x="502" y="232" width="32" height="58" rx="5" fill="#ffffff" opacity="0.14" />
          <circle cx="532" cy="324" r="5" fill="#ffd9a8" />
          {/* AC unit with drip = problem cue */}
          <g>
            <rect x="398" y="308" width="54" height="34" rx="6" fill="#f4f7f9" stroke={TEAL} strokeWidth="4" />
            <path d="M406 318 h38 M406 326 h38 M406 334 h24" stroke="#9fb6c2" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="444" cy="334" r="3.5" fill="#e8641f" className="hcb-blink" />
            <path d="M416 342 q-5 8 0 12 q5-4 0-12" fill="#5fb3d9" className="hcb-drip" />
            <path d="M434 342 q-5 8 0 12 q5-4 0-12" fill="#5fb3d9" className="hcb-drip hcb-drip2" />
            <ellipse cx="425" cy="369" rx="20" ry="3.5" fill="#5fb3d9" opacity="0.35" />
          </g>
          {/* clock badge */}
          <g>
            <circle cx="562" cy="196" r="32" fill="#ffffff" stroke={TEAL} strokeWidth="6" />
            <path d="M562 179 V196 L575 204" fill="none" stroke="#e8641f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="562" cy="196" r="4" fill={TEAL} />
          </g>
        </g>

        {/* premium van */}
        <motion.g
          initial={reduceMotion ? { x: -48 } : { x: -470 }}
          animate={{ x: -48 }}
          transition={{ duration: reduceMotion ? 0 : 2.2, ease: [0.16, 0.8, 0.28, 1] }}
        >
          <ellipse cx="205" cy="372" rx="165" ry="10" fill="url(#hcb-shadow)" />
          {/* cargo body with rounded premium shape */}
          <path d="M52 268 q0-26 26-26 h150 q14 0 14 14 v98 H66 q-14 0-14-14 Z" fill="url(#hcb-van)" />
          {/* cab */}
          <path d="M242 252 h34 q20 0 34 18 l24 32 q8 11 8 24 v28 H242 Z" fill="url(#hcb-van)" />
          {/* glossy highlight + side stripe */}
          <path d="M52 258 q90-14 190-6 v14 q-100-8-190 4 Z" fill="#ffffff" opacity="0.28" />
          <path d="M52 330 h290 v10 H52 Z" fill="#ffffff" opacity="0.22" />
          <path d="M242 252 v102" stroke="#4a2f9e" strokeWidth="3" opacity="0.55" />
          {/* cab doorway, revealed when the door opens after the van stops */}
          <motion.path
            d="M248 258 h42 q14 0 24 14 l14 20 q6 9 6 20 v42 H248 Z"
            fill="#26313d"
            initial={{ opacity: 0 }}
            animate={reduceMotion ? { opacity: 0 } : { opacity: [0, 0, 1, 1, 0, 0] }}
            transition={{ duration: 6.2, times: [0, 0.355, 0.44, 0.62, 0.72, 1], ease: "easeInOut" }}
          />
          <motion.rect
            x="292" y="350" width="46" height="8" rx="4" fill={TEAL}
            initial={{ opacity: 0 }}
            animate={reduceMotion ? { opacity: 0 } : { opacity: [0, 0, 1, 1, 0, 0] }}
            transition={{ duration: 6.2, times: [0, 0.38, 0.46, 0.62, 0.72, 1], ease: "easeInOut" }}
          />
          {/* cab door panel: swings open (scaleX toward its hinge), then closes */}
          <motion.g
            className="hcb-door"
            style={{ transformBox: "view-box", transformOrigin: "248px 306px" }}
            initial={{ scaleX: 1 }}
            animate={reduceMotion ? { scaleX: 1 } : { scaleX: [1, 1, 0.34, 0.34, 1, 1] }}
            transition={{ duration: 6.2, times: [0, 0.355, 0.44, 0.62, 0.72, 1], ease: "easeInOut" }}
          >
            <path d="M248 258 h42 q14 0 24 14 l14 20 q6 9 6 20 v42 H248 Z" fill="url(#hcb-van)" stroke="#4a2f9e" strokeWidth="2.5" />
            <path d="M254 264 h26 q13 0 22 12 l16 22 h-64 Z" fill="url(#hcb-glass)" stroke="#4a2f9e" strokeWidth="3" />
            <rect x="256" y="310" width="20" height="6" rx="3" fill="#3c2780" opacity="0.7" />
          </motion.g>
          <rect x="322" y="282" width="10" height="20" rx="4" fill={TEAL} />
          {/* sliding-door panel line + chrome trim = premium finish */}
          <rect x="56" y="250" width="182" height="100" rx="12" fill="none" stroke="#4a2f9e" strokeWidth="2.5" opacity="0.45" />
          <path d="M52 342 h290" stroke="#ffb25e" strokeWidth="3" opacity="0.9" />
          {/* Van livery: Sami's transparent PNG printed directly on the orange cargo
              body — no white panel/box. A thin cream pinstripe frames it like
              professional vehicle branding, logo centred with balanced margins. */}
          <rect x="58" y="252" width="178" height="82" rx="14" fill="url(#hcb-van-panel)" stroke="#fff3e2" strokeWidth="2" />
          <rect x="63" y="257" width="168" height="72" rx="11" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.55" />
          <image
            href={RABBIT_LOGO_FULL}
            x="66"
            y="266"
            width="162"
            height="47"
            preserveAspectRatio="xMidYMid meet"
            style={{ filter: "drop-shadow(0 1px 0 rgba(255,255,255,0.35))" }}
          />
          <path d="M82 320 h130" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
          <path d="M82 320 h42" stroke={PURPLE} strokeWidth="3" strokeLinecap="round" />
          {/* headlight, grille, bumper */}
          <path d="M326 316 h14 q4 8 0 16 h-14 Z" fill="#fff0b8" stroke="#d99a2b" strokeWidth="2" />
          <path d="M330 338 h12 M330 345 h12" stroke="#3c2780" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          <path d="M312 354 h32 q6 0 6 6 v4 h-38 Z" fill="#d7dee5" />
          {/* wheel arches + alloy wheels */}
          <path d="M84 354 a34 34 0 0 1 68 0 Z" fill="#33206e" opacity="0.4" />
          <path d="M254 354 a34 34 0 0 1 68 0 Z" fill="#33206e" opacity="0.4" />
          {[
            [118, 356],
            [288, 356],
          ].map(([cx, cy]) => (
            <g key={cx} transform={`translate(${cx} ${cy})`}>
              <circle r="25" fill="#1d2430" />
              <circle r="25" fill="none" stroke="#39424f" strokeWidth="3" />
              <g className="hcb-wheel">
                <circle r="14" fill="#eef2f6" />
                <path d="M0 -13 V13 M-11 -7 L11 7 M11 -7 L-11 7" stroke="#8b98a6" strokeWidth="4" strokeLinecap="round" />
                <circle r="4.5" fill={PURPLE} />
              </g>
            </g>
          ))}
        </motion.g>

        {/* walking path: van থেকে বাড়ির দরজার দিকে */}
        <path d="M296 375 Q390 364 500 375" fill="none" stroke={PURPLE} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 10" opacity="0.4" />

        {/* technician: natural-proportion side profile, clearly walking from
            the van toward the house door — torso leaning forward, legs in a
            stride, arms swinging, face turned toward the house */}
        <g className="hcb-tech">
          <g transform="translate(346 372) scale(0.94)">
            <ellipse cx="4" cy="2" rx="42" ry="5" fill="url(#hcb-shadow)" />
            <g>
              {!reduceMotion && <animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" dur="0.39s" begin="3.85s" repeatCount="6" fill="freeze" />}
              {/* far arm, swinging opposite the near leg */}
              <g transform="rotate(0 -2 -118)">
                {!reduceMotion && <animateTransform attributeName="transform" type="rotate" values="0 -2 -118;18 -2 -118;0 -2 -118;-18 -2 -118;0 -2 -118" dur="0.78s" begin="3.85s" repeatCount="3" fill="freeze" />}
                <path d="M-2 -118 L-7 -94" stroke="#5b3fd1" strokeWidth="15" strokeLinecap="round" />
                <path d="M-7 -94 L-4 -72" stroke="#dfa06f" strokeWidth="11" strokeLinecap="round" />
                <circle cx="-4" cy="-69" r="5" fill="#e8a87c" />
              </g>
              {/* far leg */}
              <g transform="rotate(0 -3 -72)">
                {!reduceMotion && <animateTransform attributeName="transform" type="rotate" values="0 -3 -72;-22 -3 -72;0 -3 -72;22 -3 -72;0 -3 -72" dur="0.78s" begin="3.85s" repeatCount="3" fill="freeze" />}
                <path d="M-3 -74 L1 -40 L-1 -8" fill="none" stroke="#1c2342" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M-7 -7 h17 q6 1 5 6 h-23 q-3-5 1-6" fill="#10131e" />
              </g>
              {/* near leg */}
              <g transform="rotate(0 1 -72)">
                {!reduceMotion && <animateTransform attributeName="transform" type="rotate" values="0 1 -72;22 1 -72;0 1 -72;-22 1 -72;0 1 -72" dur="0.78s" begin="3.85s" repeatCount="3" fill="freeze" />}
                <path d="M1 -74 L6 -40 L4 -8" fill="none" stroke="#2e3763" strokeWidth="15.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M-2 -7 h18 q6 1 5 6 h-24 q-3-5 1-6" fill="#141824" />
              </g>
              {/* torso: purple polo, leaning toward the house */}
              <path d="M-13 -124 q15-7 29-2 l5 16 q3 22-3 40 l-31 2 q-5-28 0-56 Z" fill="url(#hcb-uniform)" />
              <path d="M14 -122 q6 24 2 48 l-7 1 q5-26 1-50 Z" fill="#5b3fd1" opacity="0.45" />
              {/* polo collar */}
              <path d="M-3 -128 l9 9 l8-7 l4 6 l-12 11 l-13-12 Z" fill="#5b3fd1" />
              {/* chest logo */}
              <image href={RABBIT_LOGO_ICON_WHITE} x="7" y="-112" width="11" height="11" preserveAspectRatio="xMidYMid meet" />
              {/* waistband / belt */}
              <path d="M-7 -74 h24 l-1 8 h-24 Z" fill="#232a4d" />
              <rect x="4" y="-74" width="8" height="7" rx="1.5" fill="#ffb25e" />
              {/* neck */}
              <path d="M1 -132 h10 l1 12 h-12 Z" fill="#e0a173" />
              {/* head in profile, looking toward the house door */}
              <path d="M-7 -146 q1-11 12-12 q11 0 14 10 l5 6 q1 3-3 4 l-1 5 q0 4-4 5 l-2 4 q-8 4-15 0 q-8-5-7-14 Z" fill="url(#hcb-skin)" />
              {/* hair at the back under the cap */}
              <path d="M-7 -150 q-2 10 1 18 l5-2 q-3-8-1-15 Z" fill="#1d1710" />
              <ellipse cx="3" cy="-139" rx="3.2" ry="4.4" fill="#e8a87c" />
              <path d="M11 -144 q4-2 8-1" stroke="#1d1710" strokeWidth="2.4" strokeLinecap="round" fill="none" />
              <circle cx="15" cy="-140" r="2" fill="#1d1710" />
              <path d="M13 -130 q4 3 8 1" fill="none" stroke="#a85f33" strokeWidth="2.4" strokeLinecap="round" />
              {/* purple cap, brim pointing toward the house, white logo */}
              <path d="M-9 -148 a16 13 0 0 1 31-3 l1 5 h-32 Z" fill="url(#hcb-uniform)" />
              <path d="M18 -148 h19 q7 1 6 7 h-26 Z" fill="#5b3fd1" />
              <image href={RABBIT_LOGO_ICON_WHITE} x="-3" y="-160" width="12" height="12" preserveAspectRatio="xMidYMid meet" />
              {/* near arm carrying the tool bag, gentle swing */}
              <g transform="rotate(0 9 -118)">
                {!reduceMotion && <animateTransform attributeName="transform" type="rotate" values="0 9 -118;-6 9 -118;0 9 -118;6 9 -118;0 9 -118" dur="0.78s" begin="3.85s" repeatCount="3" fill="freeze" />}
                <path d="M9 -118 L15 -95" stroke="url(#hcb-uniform)" strokeWidth="16" strokeLinecap="round" />
                <image href={RABBIT_LOGO_ICON_WHITE} x="6" y="-114" width="10" height="10" preserveAspectRatio="xMidYMid meet" />
                <path d="M15 -95 L18 -76" stroke="#f0b98a" strokeWidth="11.5" strokeLinecap="round" />
                {/* tool bag */}
                <path d="M8 -68 v-6 q0-6 6-6 h9 q6 0 6 6 v6" fill="none" stroke="#141824" strokeWidth="5" strokeLinecap="round" />
                <circle cx="18" cy="-75" r="5.4" fill="#f0b98a" />
                <rect x="-3" y="-68" width="44" height="34" rx="8" fill="#232a4d" />
                <rect x="-3" y="-68" width="44" height="12" rx="6" fill="#2e3763" />
                <rect x="-3" y="-57" width="44" height="3" fill="#141824" opacity="0.5" />
                <rect x="4" y="-61" width="7" height="10" rx="2" fill="#8b6cf0" />
                <rect x="27" y="-61" width="7" height="10" rx="2" fill="#8b6cf0" />
                <image href={RABBIT_LOGO_ICON_WHITE} x="11" y="-52" width="17" height="15" preserveAspectRatio="xMidYMid meet" />
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
