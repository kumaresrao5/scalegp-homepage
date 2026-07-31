"use client";

import { useId } from "react";

interface StampProps {
  label?: string;
  sublabel?: string;
  href?: string;
  /** Render as a <button type="submit"> instead of an anchor (e.g. form submit). */
  as?: "a" | "button";
}

/**
 * The Stamp — ScaleGP's signature circular red-stamp CTA.
 * Irregular, hand-stamped edge via SVG turbulence displacement.
 * Presses (scales down ~2%, shadow shifts to stamp-press) on hover/press.
 * At most ONE Stamp visible per viewport.
 */
export default function Stamp({
  label = "Request",
  sublabel = "a Demo",
  href = "#contact",
  as = "a",
}: StampProps) {
  const id = useId().replace(/[:]/g, "");
  const filterId = `stamp-wobble-${id}`;
  const maskId = `stamp-mask-${id}`;

  const className =
    "group relative inline-flex h-36 w-36 sm:h-40 sm:w-40 items-center justify-center rounded-full bg-ledger-red transition-transform duration-150 ease-out hover:scale-[0.98] active:scale-[0.97] hover:[box-shadow:0_1px_3px_rgba(255,77,58,0.25)] select-none";
  const style = { boxShadow: "0 2px 0 rgba(22,34,62,0.12)" };

  const inner = (
    <>
      {/* Irregular hand-stamped edge */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-6"
        viewBox="0 0 160 160"
      >
        <defs>
          <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.045"
              numOctaves="3"
              seed="7"
              result="noise"
            />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" />
          </filter>
          <mask id={maskId}>
            <circle cx="80" cy="80" r="79" fill="white" filter={`url(#${filterId})`} />
          </mask>
        </defs>
        {/* Outer irregular ring */}
        <circle
          cx="80"
          cy="80"
          r="70"
          fill="none"
          stroke="white"
          strokeOpacity="0.85"
          strokeWidth="2"
          filter={`url(#${filterId})`}
        />
        {/* Inner irregular ring */}
        <circle
          cx="80"
          cy="80"
          r="63"
          fill="none"
          stroke="white"
          strokeOpacity="0.5"
          strokeWidth="1"
          filter={`url(#${filterId})`}
        />
      </svg>

      {/* Stacked stamp text */}
      <span className="relative z-10 flex -rotate-6 flex-col items-center justify-center text-center leading-tight">
        <span className="font-mono text-[13px] sm:text-sm font-semibold uppercase tracking-[0.18em] text-white">
          {label}
        </span>
        <span className="font-mono text-[13px] sm:text-sm font-semibold uppercase tracking-[0.18em] text-white">
          {sublabel}
        </span>
        <span className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.22em] text-white/80">
          ScaleGP
        </span>
      </span>
    </>
  );

  if (as === "button") {
    return (
      <button type="submit" aria-label={`${label} ${sublabel}`} className={className} style={style}>
        {inner}
      </button>
    );
  }

  return (
    <a href={href} aria-label={`${label} ${sublabel}`} className={className} style={style}>
      {inner}
    </a>
  );
}