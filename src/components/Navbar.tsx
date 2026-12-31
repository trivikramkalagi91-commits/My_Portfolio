"use client";

import React, { useEffect, useState } from "react";
import { PROFILE } from "@/data/dossier";

const NAV_ITEMS = [
  { href: "#profile", label: "01 PROFILE" },
  { href: "#evidence", label: "02 EVIDENCE" },
  { href: "#awards", label: "03 AWARDS" },
  { href: "#upstream", label: "04 SIGNAL" },
  { href: "#timeline", label: "05 STORY" },
  { href: "#dispatch", label: "06 DISPATCH" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#070606]/90 backdrop-blur-md"
          : "border-b border-white/5 bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="font-dossier flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#f3ede2]"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[#cf1818] shadow-[0_0_10px_#ea2b24]" />
          CASE FILE: {PROFILE.caseId}
        </a>

        <nav className="hidden items-center gap-5 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-dossier text-[11px] tracking-[0.14em] text-[#a8a095] transition-colors hover:text-[#ea2b24]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="font-dossier rounded-sm border border-white/15 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#e7dfd1] transition-colors hover:border-white/45 hover:text-white"
          >
            RESUME ↗
          </a>
          <a
            href="#dispatch"
            className="font-dossier rounded-sm border border-[#cf1818]/70 bg-[#cf1818]/15 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#f7e7e5] transition-all hover:bg-[#cf1818] hover:text-white"
          >
            OPEN TO &apos;27
          </a>
        </div>
      </div>
    </header>
  );
}
