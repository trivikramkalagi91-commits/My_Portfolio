"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/dossier";
import { RedArrowSvg, RedStamp } from "./PaperArtifacts";

export function HeroCover() {
  const [showReal, setShowReal] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#070606] pt-20"
    >
      {/* Dramatic crimson spotlight + textured obsidian background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 48%, rgba(168,18,18,0.34) 0%, rgba(72,8,8,0.16) 44%, rgba(7,6,6,0.98) 78%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,235,220,0.22) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />

      {/* Top classification bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-start justify-between gap-3 px-4 pt-4 sm:px-6">
        <div className="flex flex-col gap-1.5">
          <RedStamp className="-rotate-2">CLASSIFIED · BUILDER DOSSIER</RedStamp>
          <span className="font-dossier text-[10px] tracking-[0.2em] text-[#8f867b]">
            BENGALURU, IN · B.TECH CSIT &apos;29
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowReal((prev) => !prev)}
          className="font-dossier inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm border border-white/15 bg-black/50 px-3 py-1.5 text-[10px] tracking-[0.14em] text-[#e7dfd1] backdrop-blur-sm transition-colors hover:border-[#cf1818] hover:text-white"
        >
          <Sparkles className="h-3 w-3 text-[#ea2b24]" />
          {showReal ? "VIEW COMIC ALTER" : "VIEW REAL PHOTO"}
        </button>
      </div>

      {/* Monumental CONTROL-inspired center stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-end px-2 pt-6">
        {/* Giant distressed crimson display typography BEHIND portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none select-none text-center"
        >
          <h1 className="font-poster poster-crimson text-[23vw] leading-[0.82] tracking-[-0.025em] sm:text-[21vw] md:text-[18.5vw] lg:text-[245px]">
            TRIVIKRAM
          </h1>
        </motion.div>

        {/* Portrait rising cleanly in front of the crimson letters */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative -mt-[16vw] flex items-end justify-center sm:-mt-[15vw] md:-mt-[14vw] lg:-mt-[190px]"
        >
          <div className="relative w-[290px] sm:w-[350px] md:w-[410px] lg:w-[450px]">
            {showReal ? (
              <div className="mx-auto mb-6 w-[250px] overflow-hidden rounded-sm border-4 border-[#ebe4d3] bg-[#ebe4d3] p-2 shadow-[0_32px_64px_rgba(0,0,0,0.9)] -rotate-1 sm:w-[290px]">
                <img
                  src="/images/trivikram-real.jpg"
                  alt="Trivikram Kalagi"
                  className="aspect-square w-full object-cover object-top grayscale contrast-125"
                />
                <p className="font-dossier mt-2 text-center text-[10px] tracking-[0.16em] text-[#171411]">
                  SUBJECT: TRIVIKRAM KALAGI
                </p>
              </div>
            ) : (
              <img
                src="/images/trivikram-comic-cutout.png"
                alt="Trivikram Kalagi — cel-shaded comic portrait"
                className="mx-auto block w-full select-none drop-shadow-[0_24px_44px_rgba(0,0,0,0.92)]"
              />
            )}

            {/* Hand-drawn red annotation arrow */}
            <div className="pointer-events-none absolute top-[52%] -right-[58%] hidden lg:block">
              <RedArrowSvg className="w-24 rotate-[175deg]" />
              <p className="font-marker -mt-2 ml-4 text-2xl leading-none text-[#ea2b24] -rotate-3">
                AI / GenAI builder
                <br />
                ships in 48h sprints!
              </p>
            </div>

            {/* Bottom-left taped proof card */}
            <div className="pointer-events-none absolute bottom-10 -left-[46%] hidden -rotate-3 lg:block">
              <div className="paper-sheet torn-strip px-4 py-2.5">
                <p className="font-dossier text-[10px] font-bold tracking-[0.16em] text-[#cf1818]">
                  VERIFIED RECORD
                </p>
                <p className="font-poster text-2xl leading-tight tracking-wide text-[#171411]">
                  4× PODIUM · 19 PRS
                </p>
              </div>
            </div>
          </div>

          {/* Seamless vignette fade at bottom of suit shoulders */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070606] via-[#070606]/70 to-transparent"
          />
        </motion.div>
      </div>

      {/* Bottom editorial bar & chapter CTA */}
      <div className="relative z-20 border-t border-white/10 bg-[#070606]/85 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-4 sm:flex-row sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-center sm:justify-start sm:text-left">
            <span className="font-dossier text-[11px] tracking-[0.14em] text-[#f3ede2]">
              {PROFILE.goal.toUpperCase()}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="font-dossier inline-flex items-center gap-1 rounded-sm border border-white/20 bg-white/5 px-3 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#f3ede2] transition-colors hover:border-white/50 hover:bg-white/10"
            >
              RESUME PDF <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="font-dossier inline-flex items-center gap-1 rounded-sm border border-white/15 px-3 py-2 text-[11px] tracking-[0.12em] text-[#d5cdc0] transition-colors hover:border-white/40 hover:text-white"
            >
              GITHUB <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#profile"
              className="font-dossier inline-flex items-center gap-1.5 rounded-sm bg-[#cf1818] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-white shadow-[0_0_24px_rgba(207,24,24,0.45)] transition-all hover:bg-[#ea2b24]"
            >
              OPEN THE DOSSIER <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
