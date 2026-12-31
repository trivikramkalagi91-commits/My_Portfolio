"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "@/data/dossier";
import { PushPin, RedStamp, Tape } from "./PaperArtifacts";

export function DispatchFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      confetti({
        particleCount: 38,
        spread: 60,
        origin: { y: 0.78 },
        colors: ["#cf1818", "#ebe4d3", "#ea2b24"],
      });
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="dispatch"
      className="desk-mat relative w-full overflow-hidden border-t border-white/10 pt-20 pb-12 sm:pt-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="paper-sheet relative rounded-xs p-8 text-center sm:p-12">
          <PushPin className="-top-2.5 left-1/2 -translate-x-1/2" />
          <Tape className="-top-3 left-8 -rotate-6" />
          <Tape className="-top-3 right-10 rotate-4" variant="duct" />

          <RedStamp className="-rotate-1">CHAPTER 05 · OPEN CHANNEL</RedStamp>

          <h2 className="font-poster mt-4 text-4xl leading-[0.94] tracking-tight text-[#171411] sm:text-6xl">
            GOT A HARD PROBLEM
            <br />
            FOR <span className="text-[#cf1818]">2027</span>?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#3b342c] sm:text-base">
            I&apos;m actively looking for a{" "}
            <strong>Machine Learning / GenAI Engineering Internship</strong> for
            2027. Always up for talking AI tooling, MCP servers, open source, or
            ambitious hackathon teams.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-dossier inline-flex items-center gap-2 rounded-xs bg-[#cf1818] px-5 py-3 text-xs font-bold tracking-[0.14em] text-white shadow-[0_10px_24px_rgba(207,24,24,0.35)] transition-colors hover:bg-[#a61212]"
            >
              <Mail className="h-4 w-4" />
              SEND DISPATCH
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="font-dossier inline-flex items-center gap-2 rounded-xs border-2 border-[#171411] bg-white/60 px-5 py-3 text-xs font-bold tracking-[0.12em] text-[#171411] transition-colors hover:bg-[#171411] hover:text-[#ebe4d3]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#1a7f37]" />
                  COPIED EMAIL
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  {PROFILE.email}
                </>
              )}
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-dashed border-[#171411]/30 pt-5 font-dossier text-[11px] font-bold tracking-[0.14em] text-[#171411]">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#cf1818] hover:underline"
            >
              RESUME PDF <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#cf1818]"
            >
              GITHUB <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#cf1818]"
            >
              LINKEDIN <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#cf1818]"
            >
              LEETCODE <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 font-dossier text-[10px] tracking-[0.18em] text-[#7c7369] sm:flex-row">
          <span>CASE FILE: {PROFILE.caseId} · CLOSED UNTIL NEXT BUILD</span>
          <span>TRIVIKRAM KALAGI · BENGALURU · 2026</span>
        </div>
      </div>
    </footer>
  );
}
