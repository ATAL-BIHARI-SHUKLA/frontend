"use client";

import React from "react";

/**
 * Subtle neural-network / circuit SVG pattern for Hero & Final CTA backgrounds.
 * Decorative only (aria-hidden).
 */
export function CircuitBackground() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="tl-circuit-grid"
          width="80"
          height="80"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 80 0 L 0 0 0 80"
            fill="none"
            stroke="#C084FC"
            strokeWidth="0.6"
          />
          <circle cx="0" cy="0" r="2" fill="#C084FC" />
          <circle cx="40" cy="40" r="1.5" fill="#7A42BE" />
          <path
            d="M 0 40 L 28 40 L 40 28 L 40 0"
            fill="none"
            stroke="#7A42BE"
            strokeWidth="0.7"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#tl-circuit-grid)" />
    </svg>
  );
}

/**
 * Smooth wave divider between dark (#0B1F3A) and light (#F8F7FC / #FFFFFF) sections.
 */
export function WaveDivider({
  fromColor,
  toColor,
}: {
  fromColor: string;
  toColor: string;
}) {
  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: fromColor }}
      className="w-full overflow-hidden leading-none"
    >
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="block h-6 w-full sm:h-9"
      >
        <path
          d="M0,24 C320,52 1120,-4 1440,24 L1440,48 L0,48 Z"
          fill={toColor}
        />
      </svg>
    </div>
  );
}

/**
 * Visual level indicator (colored dots + progress bar) for Section 12 table.
 * Keeps the exact text label next to the bar.
 */
export function SkillLevelCell({ level }: { level: string }) {
  const normalized = level.toLowerCase();
  let bars = 2;
  let barColor = "bg-amber-400";

  if (normalized === "low") {
    bars = 1;
    barColor = "bg-emerald-500";
  } else if (normalized === "low to medium") {
    bars = 2;
    barColor = "bg-teal-500";
  } else if (normalized === "medium") {
    bars = 3;
    barColor = "bg-amber-500";
  } else if (normalized === "medium to high" || normalized === "high") {
    bars = 4;
    barColor = "bg-[#5B2D90]";
  }

  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-semibold text-[#0B1F3A]">{level}</span>
      <div className="flex items-center gap-1" aria-hidden="true">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            className={`h-1.5 w-4 rounded-full ${
              step <= bars ? barColor : "bg-slate-200"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Reusable cutout/portrait placeholder slot for the speaker.
 * Replace inner markup with <img src="/images/speaker.webp" ... /> when real photo is ready.
 */
export function SpeakerVisualSlot({
  size = "md",
}: {
  size?: "sm" | "md" | "lg";
}) {
  const dims =
    size === "sm"
      ? "h-16 w-16 rounded-2xl text-xl"
      : size === "lg"
      ? "h-28 w-28 rounded-3xl text-3xl"
      : "h-24 w-24 rounded-3xl text-2xl";

  return (
    <div
      data-asset-slot="public/images/speaker.webp"
      role="img"
      aria-label="TechLearns Speaker Photo Placeholder"
      className={`relative flex shrink-0 items-center justify-center bg-gradient-to-br from-[#7A42BE] via-[#5B2D90] to-[#1E1B4B] font-extrabold text-white ring-4 ring-[#7A42BE]/35 shadow-[0_0_28px_rgba(122,66,190,0.45)] ${dims}`}
    >
      <span>TL</span>
    </div>
  );
}
