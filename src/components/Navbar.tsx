"use client";

import React, { useEffect, useState } from "react";
import { PROFILE } from "@/data/dossier";

const NAV_ITEMS = [
  { href: "#profile", id: "profile", label: "01 PROFILE" },
  { href: "#evidence", id: "evidence", label: "02 EVIDENCE" },
  { href: "#awards", id: "awards", label: "03 AWARDS" },
  { href: "#upstream", id: "upstream", label: "04 SIGNAL" },
  { href: "#timeline", id: "timeline", label: "05 STORY" },
  { href: "#dispatch", id: "dispatch", label: "06 DISPATCH" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#070606]/92 backdrop-blur-md"
          : "border-b border-white/5 bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="font-dossier flex shrink-0 items-center gap-2 whitespace-nowrap text-[11px] font-semibold tracking-[0.16em] text-[#f3ede2]"
        >
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#cf1818] shadow-[0_0_10px_#ea2b24]" />
          <span>
            <span className="hidden sm:inline">CASE FILE: </span>
            {PROFILE.caseId}
          </span>
        </a>

        <nav className="hidden items-center gap-5 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`font-dossier relative text-[11px] tracking-[0.14em] transition-colors ${
                  active
                    ? "font-bold text-[#ff4f45]"
                    : "text-[#a8a095] hover:text-[#ea2b24]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-[#ea2b24] shadow-[0_0_8px_#ea2b24]" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="font-dossier whitespace-nowrap rounded-sm border border-white/15 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-[#e7dfd1] transition-colors hover:border-white/45 hover:text-white"
          >
            RESUME ↗
          </a>
          <a
            href="#dispatch"
            className="font-dossier whitespace-nowrap rounded-sm border border-[#cf1818]/70 bg-[#cf1818]/15 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#f7e7e5] transition-all hover:bg-[#cf1818] hover:text-white sm:px-3"
          >
            OPEN TO &apos;27
          </a>
        </div>
      </div>
    </header>
  );
}
