"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/dossier";
import { PushPin, RedArrowSvg, RedStamp, Tape } from "./PaperArtifacts";

export function HeroCover() {
  const [showReal, setShowReal] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Movie-poster multi-layer parallax depth
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.18]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 58]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const noteLeftX = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const noteRightX = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.25]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#070606] pt-20"
    >
      {/* Dramatic crimson spotlight + textured obsidian background */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(ellipse 68% 60% at 50% 48%, rgba(178,20,20,0.36) 0%, rgba(72,8,8,0.18) 44%, rgba(7,6,6,0.98) 78%)",
          }}
        />
      </motion.div>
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
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-1.5"
        >
          <RedStamp className="-rotate-2">CLASSIFIED · BUILDER DOSSIER</RedStamp>
          <span className="font-dossier text-[10px] tracking-[0.2em] text-[#8f867b]">
            BENGALURU, IN · B.TECH CSIT &apos;29
          </span>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          type="button"
          onClick={() => setShowReal((prev) => !prev)}
          className="font-dossier inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-sm border border-white/15 bg-black/50 px-3 py-1.5 text-[10px] tracking-[0.14em] text-[#e7dfd1] backdrop-blur-sm transition-colors hover:border-[#cf1818] hover:text-white"
        >
          <Sparkles className="h-3 w-3 text-[#ea2b24]" />
          {showReal ? "VIEW COMIC ALTER" : "VIEW REAL PHOTO"}
        </motion.button>
      </div>

      {/* Monumental CONTROL-inspired center stage with full waist-up silhouette */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-end px-2 pt-4">
        {/* Giant distressed crimson display typography BEHIND portrait */}
        <motion.div
          style={{ y: titleY, scale: titleScale, opacity: titleOpacity }}
          initial={{ opacity: 0, scale: 0.94, y: 26 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none select-none text-center"
        >
          <h1 className="font-poster poster-crimson text-[24.5vw] leading-[0.82] tracking-[-0.02em] sm:text-[22.5vw] md:text-[21vw] lg:text-[310px]">
            TRIVIKRAM
          </h1>
        </motion.div>

        {/* Full waist-up portrait aligned so hair reaches exact midpoint of TRIVIKRAM */}
        <motion.div
          style={{ y: portraitY, scale: portraitScale }}
          initial={{ opacity: 0, y: 44 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative -mt-[21vw] -mb-[19%] flex items-end justify-center sm:-mt-[19vw] md:-mt-[18vw] lg:-mt-[216px] lg:-mb-[274px]"
        >
          <div className="relative aspect-square w-[490px] sm:w-[630px] md:w-[760px] lg:w-[890px]">
            {showReal ? (
              <div className="relative z-10 flex h-full w-full items-start justify-center pt-[13%] sm:pt-[14%] lg:pt-[11%]">
                <motion.div
                  key="real-polaroid"
                  initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
                  animate={{ opacity: 1, scale: 1, rotate: -1.5 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="paper-sheet relative w-[240px] rounded-xs p-2.5 pb-4 shadow-[0_32px_68px_rgba(0,0,0,0.92)] sm:w-[290px] md:w-[330px] lg:w-[385px] lg:p-3 lg:pb-5"
                >
                  <PushPin className="-top-2 left-1/2 -translate-x-1/2" />
                  <Tape className="-top-3 right-6 h-5 w-16 rotate-[14deg]" />
                  <div className="overflow-hidden border border-[#171411]/25 bg-[#121010]">
                    <img
                      src="/images/trivikram-real.jpg"
                      alt="Trivikram Kalagi"
                      className="aspect-square w-full object-cover object-top grayscale contrast-125"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5">
                    <p className="font-dossier whitespace-nowrap text-[8.5px] font-bold tracking-[0.12em] text-[#171411] sm:text-[10px] sm:tracking-[0.14em]">
                      SUBJECT: TRIVIKRAM KALAGI
                    </p>
                    <span className="font-dossier whitespace-nowrap text-[8px] font-bold tracking-[0.12em] text-[#cf1818] sm:text-[9px] sm:tracking-[0.14em]">
                      TVK-2027
                    </span>
                  </div>
                </motion.div>
              </div>
            ) : (
              <img
                src="/images/trivikram-comic-cutout.png"
                alt="Trivikram Kalagi — cel-shaded waist-up comic portrait"
                className="mx-auto block w-full select-none drop-shadow-[0_24px_48px_rgba(0,0,0,0.92)]"
              />
            )}

            {/* Hand-drawn red annotation arrow (drifts right on scroll) */}
            <motion.div
              style={{ x: noteRightX }}
              className="pointer-events-none absolute top-[44%] -right-[6%] z-20 hidden lg:block"
            >
              <RedArrowSvg className="w-24 rotate-[175deg]" />
              <p className="font-marker -mt-2 ml-4 text-2xl leading-none text-[#ea2b24] -rotate-3">
                AI / GenAI builder
                <br />
                ships in 48h sprints!
              </p>
            </motion.div>

            {/* Bottom-left taped proof card (drifts left on scroll) */}
            <motion.div
              style={{ x: noteLeftX }}
              className="pointer-events-none absolute bottom-[44%] left-[1%] z-20 hidden -rotate-3 lg:block"
            >
              <div className="paper-sheet torn-strip px-4 py-2.5">
                <p className="font-dossier text-[10px] font-bold tracking-[0.16em] text-[#cf1818]">
                  VERIFIED RECORD
                </p>
                <p className="font-poster text-2xl leading-tight tracking-wide text-[#171411]">
                  4× PODIUM · 19 PRS
                </p>
              </div>
            </motion.div>
          </div>

          {/* Seamless soft vignette blend at bottom edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#070606] via-[#070606]/70 to-transparent"
          />
        </motion.div>
      </div>

      {/* Bottom editorial bar & chapter CTA */}
      <div className="relative z-20 border-t border-white/10 bg-[#070606]/88 backdrop-blur-sm">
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
              OPEN THE DOSSIER <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
