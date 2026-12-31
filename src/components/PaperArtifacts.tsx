"use client";

import React from "react";

export function Tape({
  className = "",
  variant = "masking",
}: {
  className?: string;
  variant?: "masking" | "duct";
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 h-6 w-24 ${
        variant === "duct" ? "duct-tape" : "masking-tape"
      } ${className}`}
    />
  );
}

export function PushPin({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#ff4a3d] via-[#cf1818] to-[#5e0808] shadow-[0_4px_10px_rgba(0,0,0,0.85)] ${className}`}
    >
      <div className="h-1.5 w-1.5 rounded-full bg-white/55 -translate-x-0.5 -translate-y-0.5" />
    </div>
  );
}

export function PaperClip({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 86"
      fill="none"
      className={`pointer-events-none absolute z-20 h-16 w-7 drop-shadow-[0_4px_6px_rgba(0,0,0,0.45)] ${className}`}
    >
      <path
        d="M24 22v44c0 9-7 15-13 15s-9-6-9-15V16C2 7 8 2 16 2s16 5 16 14v38c0 5-4 9-8 9s-8-4-8-9V24"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CoffeeRing({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`coffee-ring pointer-events-none absolute h-28 w-28 ${className}`}
    />
  );
}

export function RedStamp({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`ink-stamp font-dossier inline-block rounded-sm px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] ${className}`}
    >
      {children}
    </span>
  );
}

export function RedArrowSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 72"
      fill="none"
      className={`pointer-events-none ${className}`}
    >
      <path
        d="M6 62 C 28 18, 72 8, 108 30"
        stroke="#cf1818"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M96 14 L 111 32 L 90 36"
        stroke="#cf1818"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RedCircleSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 76"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none ${className}`}
    >
      <path
        d="M18 38 C 14 14, 78 6, 152 10 C 206 13, 214 34, 198 54 C 180 72, 62 72, 24 58 C 10 52, 8 34, 30 22"
        stroke="#cf1818"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
