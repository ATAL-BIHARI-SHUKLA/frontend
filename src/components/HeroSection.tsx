"use client";

import React from "react";
import {
  ArrowRight,
  Calendar,
  Clock,
  Play,
  Rocket,
  Users,
  Video,
  Zap,
  Sparkles,
} from "lucide-react";
import {
  SECTION_1_HERO,
  SECTION_2_DETAILS,
  SECTION_3_SPEAKER,
} from "@/data/webinarContent";

interface HeroTimeLeft {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

interface HeroSectionProps {
  onOpenModal: () => void;
  timeLeft: HeroTimeLeft;
}

export default function HeroSection({
  onOpenModal,
  timeLeft,
}: HeroSectionProps) {
  return (
    <section className="relative w-full overflow-hidden bg-[#060918] text-white">
      {/* Ambient Background Layers */}
      <div
        className="hero-dot-matrix pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full bg-indigo-600/20 blur-[120px] sm:h-[420px] sm:w-[420px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 top-1/4 h-96 w-96 rounded-full bg-violet-600/25 blur-[130px] sm:h-[480px] sm:w-[480px]"
        aria-hidden="true"
      />

      {/* Scrolling Top Ribbon */}
      <div className="relative z-20 overflow-hidden border-b border-white/10 bg-[#5B2D90] pt-[env(safe-area-inset-top)]">
        <div className="py-2">
          <div className="animate-marquee text-xs font-semibold tracking-wide text-white sm:text-sm">
            <span className="px-4">{SECTION_1_HERO.ribbon}</span>
            <span className="px-4" aria-hidden="true">
              {SECTION_1_HERO.ribbon}
            </span>
          </div>
        </div>
      </div>

      {/* Main Two-Column Hero Composition */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-8 px-4 pb-6 pt-7 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pb-8 lg:pt-10">
        {/* LEFT COLUMN: Content & Conversion (7 cols) */}
        <div className="flex min-w-0 flex-col items-start text-left lg:col-span-7">
          {/* Top Glowing Badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-[#121833]/90 px-3.5 py-1.5 shadow-[0_0_20px_rgba(139,92,246,0.25)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-200">
              LIVE INTERACTIVE WEBINAR
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-[clamp(1.85rem,4.6vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight text-white">
            AI &amp; Machine Learning
            <span className="hero-headline-gradient mt-1 block">
              Career Masterclass
            </span>
          </h1>

          {/* Supporting Subtitle */}
          <p className="mt-4 max-w-[54ch] text-sm font-normal leading-relaxed text-slate-300 sm:text-base lg:text-lg">
            Get Career Roadmaps for Freshers &amp; Working Professionals
          </p>

          {/* 3 Compact Benefit Chips */}
          <div className="mt-5 flex flex-wrap items-center gap-2 sm:gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#10162F]/90 px-3.5 py-1.5 text-xs font-semibold text-slate-200 sm:text-sm">
              <Zap className="h-3.5 w-3.5 text-amber-400" />
              <span>Build Skills</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#10162F]/90 px-3.5 py-1.5 text-xs font-semibold text-slate-200 sm:text-sm">
              <Rocket className="h-3.5 w-3.5 text-cyan-400" />
              <span>Explore Careers</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#10162F]/90 px-3.5 py-1.5 text-xs font-semibold text-slate-200 sm:text-sm">
              <Play className="h-3.5 w-3.5 fill-violet-400 text-violet-400" />
              <span>Live Demo</span>
            </span>
          </div>

          {/* Prominent Gradient CTA + Genuine ₹99 Strikethrough */}
          <div className="mt-7 flex w-full flex-col items-start gap-2.5 sm:w-auto">
            <div className="flex w-full flex-wrap items-center gap-4 sm:w-auto">
              <button
                type="button"
                onClick={onOpenModal}
                className="hero-cta-pill group inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-base font-extrabold tracking-wide text-white sm:w-auto sm:min-w-[280px]"
              >
                <span>Apply Now – Only ₹49</span>
                <ArrowRight className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <span className="text-lg font-bold text-slate-400 line-through">
                {SECTION_2_DETAILS.originalPrice}
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
              <Users className="h-3.5 w-3.5 text-violet-400" />
              <span>Limited Seats Available</span>
            </div>
          </div>

          {/* Compact Event Details Row (Preserving Project Data) */}
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-white/10 bg-[#0B1026]/80 px-4 py-2.5 text-xs font-medium text-slate-200 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-cyan-400" />
              <span>{SECTION_2_DETAILS.dateValue}</span>
            </span>
            <span className="text-white/20" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-violet-400" />
              <span>{SECTION_2_DETAILS.timeValue}</span>
            </span>
            <span className="text-white/20" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              <span>{SECTION_2_DETAILS.durationValue}</span>
            </span>
            <span className="text-white/20" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Video className="h-3.5 w-3.5 text-sky-400" />
              <span>{SECTION_2_DETAILS.platformValue}</span>
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN: Trainer Portrait + Glow Ring + Holographic AI Brain (5 cols) */}
        <div className="relative mx-auto flex w-full max-w-[400px] items-end justify-center pt-2 lg:col-span-5 lg:max-w-none lg:pt-0">
          {/* Glowing Circular Rings */}
          <div
            className="hero-trainer-ring pointer-events-none absolute left-1/2 top-1/2 h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-indigo-400/45 sm:h-[345px] sm:w-[345px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[315px] w-[315px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-400/20 sm:h-[395px] sm:w-[395px]"
            aria-hidden="true"
          />

          {/* Floating Holographic Neural Brain (Upper-Right) */}
          <div
            className="animate-float-slow pointer-events-none absolute -top-2 right-0 z-10 w-28 sm:-right-2 sm:w-36"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 200 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-auto w-full drop-shadow-[0_0_18px_rgba(56,189,248,0.55)]"
            >
              <path
                d="M65 110C42 110 28 93 32 72C26 56 38 36 58 34C68 18 96 15 114 26C134 18 162 30 166 52C180 64 176 90 158 98C152 114 132 120 116 114L112 142H94L96 112C84 114 74 112 65 110Z"
                stroke="url(#heroBrainGrad)"
                strokeWidth="1.8"
              />
              <path
                d="M58 34C72 48 70 72 56 88M114 26C104 46 108 74 122 94M32 72C54 68 82 70 106 64M166 52C142 54 124 62 106 64M80 22L92 52L134 40M70 98L102 84L146 92"
                stroke="url(#heroBrainGrad)"
                strokeWidth="1.15"
                strokeDasharray="3 3"
              />
              <circle cx="58" cy="34" r="3" fill="#38BDF8" />
              <circle cx="114" cy="26" r="3" fill="#818CF8" />
              <circle cx="32" cy="72" r="3" fill="#38BDF8" />
              <circle cx="166" cy="52" r="3" fill="#C084FC" />
              <circle cx="92" cy="52" r="3.2" fill="#38BDF8" />
              <circle cx="106" cy="64" r="3.2" fill="#FFFFFF" />
              <circle cx="102" cy="84" r="3" fill="#818CF8" />
              <defs>
                <linearGradient
                  id="heroBrainGrad"
                  x1="28"
                  y1="18"
                  x2="176"
                  y2="142"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#38BDF8" />
                  <stop offset="0.5" stopColor="#818CF8" />
                  <stop offset="1" stopColor="#C084FC" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Blended Trainer Portrait Cutout Slot */}
          <div className="relative z-10 flex w-full justify-center">
            <div
              data-asset-slot="public/images/speaker.webp"
              role="img"
              aria-label="TechLearns Speaker Portrait"
              className="relative flex h-[290px] w-[260px] items-end justify-center sm:h-[360px] sm:w-[320px]"
            >
              <svg
                viewBox="0 0 320 380"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-full w-full drop-shadow-[0_14px_30px_rgba(0,0,0,0.85)]"
              >
                <defs>
                  <linearGradient
                    id="heroHoodieGrad"
                    x1="160"
                    y1="165"
                    x2="160"
                    y2="380"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#1E2647" />
                    <stop offset="0.65" stopColor="#11162E" />
                    <stop offset="1" stopColor="#060918" />
                  </linearGradient>
                  <linearGradient
                    id="heroRimLight"
                    x1="60"
                    y1="120"
                    x2="260"
                    y2="280"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#60A5FA" />
                    <stop offset="0.5" stopColor="#A78BFA" />
                    <stop offset="1" stopColor="#38BDF8" />
                  </linearGradient>
                </defs>
                <path
                  d="M46 375C50 280 74 226 122 212L160 228L198 212C246 226 270 280 274 375H46Z"
                  fill="url(#heroHoodieGrad)"
                  stroke="url(#heroRimLight)"
                  strokeWidth="1.5"
                />
                <path
                  d="M122 212C134 236 186 236 198 212"
                  stroke="#6366F1"
                  strokeWidth="2"
                  fill="none"
                />
                <rect
                  x="142"
                  y="176"
                  width="36"
                  height="42"
                  rx="14"
                  fill="#171E3B"
                />
                <ellipse
                  cx="160"
                  cy="134"
                  rx="44"
                  ry="54"
                  fill="#18203E"
                  stroke="url(#heroRimLight)"
                  strokeWidth="1.5"
                />
                <path
                  d="M116 124C116 86 138 72 162 72C188 72 205 88 204 122C196 102 180 96 160 98C138 100 124 106 116 124Z"
                  fill="#0D1226"
                />
                <text
                  x="160"
                  y="142"
                  textAnchor="middle"
                  fill="#C4B5FD"
                  fontWeight="800"
                  fontSize="24"
                >
                  TL
                </text>
              </svg>

              {/* Soft bottom gradient blend */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#060918] via-[#060918]/80 to-transparent"
              />
            </div>
          </div>

          {/* Floating Glassmorphism Speaker Card (Lower-Right) */}
          <div className="hero-speaker-glass absolute bottom-3 right-0 z-20 w-[215px] rounded-2xl p-3.5 sm:bottom-5 sm:w-[245px]">
            <p className="text-sm font-extrabold leading-tight text-white sm:text-base">
              {SECTION_3_SPEAKER.name}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-slate-300">
              {SECTION_3_SPEAKER.subtitle}
            </p>
            <a
              href="#instructor"
              aria-label="Know more about the speaker"
              className="mt-2 inline-flex min-h-[28px] items-center gap-1 text-[11px] font-semibold text-cyan-300 transition-colors hover:text-indigo-200"
            >
              <span>Know More</span>
              <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Centered Compact Countdown Pill */}
      <div className="relative z-20 mx-auto w-full max-w-[1160px] px-4 pb-8 pt-2 sm:px-6 lg:px-10">
        <div className="hero-countdown-pill mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:gap-5 sm:px-6">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 sm:text-sm">
            <Clock className="h-4 w-4 shrink-0 text-violet-400" />
            <span>Starts In:</span>
          </div>

          <div className="flex items-center divide-x divide-white/10">
            {[
              { val: timeLeft.days, label: "Days" },
              { val: timeLeft.hours, label: "Hours" },
              { val: timeLeft.minutes, label: "Minutes" },
              { val: timeLeft.seconds, label: "Seconds", accent: true },
            ].map((u) => (
              <div
                key={u.label}
                className="flex flex-col items-center px-2.5 sm:px-3.5"
              >
                <span
                  className={`font-mono text-sm font-bold leading-none sm:text-base ${
                    u.accent ? "text-cyan-300" : "text-white"
                  }`}
                >
                  {u.val}
                </span>
                <span className="mt-1 text-[9px] font-medium uppercase tracking-wider text-slate-400">
                  {u.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Bottom Wave Effect */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="block h-6 w-full sm:h-9"
        >
          <path
            d="M0,24 C320,52 1120,-4 1440,24 L1440,48 L0,48 Z"
            fill="#F8F7FC"
          />
        </svg>
      </div>
    </section>
  );
}
