"use client";

import React from "react";
import { motion } from "framer-motion";
import { STORY_TIMELINE } from "@/data/dossier";
import { RedStamp } from "./PaperArtifacts";

export function StoryTimeline() {
  return (
    <section
      id="timeline"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#080707] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-14 text-center">
          <p className="font-dossier text-[11px] font-semibold tracking-[0.22em] text-[#ea2b24]">
            CHAPTER 05 // CHRONOLOGY
          </p>
          <h2 className="font-poster mt-1 text-4xl tracking-tight text-[#f3ede2] sm:text-6xl">
            HOW WE GOT HERE
          </h2>
          <p className="font-marker mt-1 text-2xl text-[#b7aea1]">
            16 months · 4 podiums · 19 PRs merged
          </p>
        </div>

        <div className="relative">
          {/* Vertical red detective string */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 w-[2px] bg-gradient-to-b from-[#cf1818]/20 via-[#cf1818] to-[#ea2b24] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10">
            {STORY_TIMELINE.map((entry, idx) => {
              const isRight = idx % 2 === 1;
              return (
                <motion.div
                  key={entry.date}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  className={`relative flex flex-col md:flex-row ${
                    isRight ? "md:justify-end" : "md:justify-start"
                  }`}
                >
                  {/* Pin dot on string */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-5 left-5 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-2 md:left-1/2 ${
                      entry.highlight
                        ? "border-[#ffd9d6] bg-[#ea2b24] shadow-[0_0_16px_#ea2b24]"
                        : "border-[#ebe4d3] bg-[#6b0909]"
                    }`}
                  />

                  <div
                    className={`ml-12 w-auto md:ml-0 md:w-[45%] ${
                      isRight ? "md:pl-6" : "md:pr-6"
                    }`}
                  >
                    <div
                      className={`rounded-xs p-5 ${
                        entry.highlight
                          ? "paper-sheet -rotate-[0.6deg]"
                          : "border border-white/12 bg-[#121010] text-[#f3ede2]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`font-dossier text-[10px] font-bold tracking-[0.18em] ${
                            entry.highlight
                              ? "text-[#cf1818]"
                              : "text-[#ea2b24]"
                          }`}
                        >
                          {entry.date}
                        </span>
                        {entry.highlight ? (
                          <RedStamp className="text-[8px]">
                            {entry.stamp}
                          </RedStamp>
                        ) : (
                          <span className="font-dossier text-[9px] tracking-[0.16em] text-[#8f867b]">
                            {entry.stamp}
                          </span>
                        )}
                      </div>
                      <h3
                        className={`font-poster mt-2 text-2xl leading-tight tracking-wide ${
                          entry.highlight ? "text-[#171411]" : "text-[#f3ede2]"
                        }`}
                      >
                        {entry.title}
                      </h3>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          entry.highlight ? "text-[#352f28]" : "text-[#b7aea1]"
                        }`}
                      >
                        {entry.note}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
