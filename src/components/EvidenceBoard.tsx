"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { CASE_FILES, CaseFile } from "@/data/dossier";
import { CaseFileModal } from "./CaseFileModal";
import { PushPin, RedStamp, Tape } from "./PaperArtifacts";

type Filter = "ALL" | "PODIUM" | "AI / ML" | "SECURITY";
const FILTERS: Filter[] = ["ALL", "PODIUM", "AI / ML", "SECURITY"];

export function EvidenceBoard() {
  const [filter, setFilter] = useState<Filter>("ALL");
  const [selected, setSelected] = useState<CaseFile | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: boardRef,
    offset: ["start 80%", "end 55%"],
  });
  const stringLength = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
  });

  const visible = useMemo(() => {
    if (filter === "ALL") return CASE_FILES;
    return CASE_FILES.filter((c) => c.category.includes(filter));
  }, [filter]);

  return (
    <section
      id="evidence"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#0d0a0a] py-20 sm:py-28"
    >
      {/* Subtle crimson center glow on dark evidence board */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 45%, rgba(168,18,18,0.16), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-5 border-b border-white/10 pb-5 md:flex-row md:items-end">
          <div>
            <p className="font-dossier text-[11px] font-semibold tracking-[0.2em] text-[#ea2b24]">
              CHAPTER 02 // EXHIBITS &amp; BUILDS
            </p>
            <h2 className="font-poster mt-1 text-4xl tracking-tight text-[#f3ede2] sm:text-5xl">
              THE EVIDENCE BOARD
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#a8a095]">
              Click any pinned case file to inspect the problem, architecture, and
              verified outcome.
            </p>
          </div>

          {/* Manila folder filter tabs */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`font-dossier rounded-t-sm border px-3.5 py-2 text-[10px] font-bold tracking-[0.16em] transition-all ${
                    active
                      ? "border-[#cf1818] bg-[#cf1818] text-white shadow-[0_0_18px_rgba(207,24,24,0.45)]"
                      : "border-white/15 bg-black/40 text-[#b7aea1] hover:border-[#cf1818]/60 hover:text-white"
                  }`}
                >
                  {f === "ALL" ? "ALL EXHIBITS (6)" : f}
                </button>
              );
            })}
          </div>
        </div>

        {/* Red detective string SVG draws itself as you scroll onto the board */}
        <div ref={boardRef} className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 680"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          >
            <motion.path
              d="M195 28 L 600 42 L 1005 26 L 1005 362 L 600 378 L 195 362 Z"
              fill="none"
              stroke="#cf1818"
              strokeWidth="2.4"
              strokeOpacity="0.72"
              style={{ pathLength: stringLength }}
            />
            <motion.path
              d="M195 28 L 600 378"
              fill="none"
              stroke="#cf1818"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              strokeOpacity="0.45"
              style={{ pathLength: stringLength }}
            />
            <motion.path
              d="M1005 26 L 600 378"
              fill="none"
              stroke="#cf1818"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              strokeOpacity="0.45"
              style={{ pathLength: stringLength }}
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{
                  y: -8,
                  rotate: 0,
                  transition: { duration: 0.2 },
                }}
                style={{ rotate: `${item.rotation}deg` }}
                onClick={() => setSelected(item)}
                className="paper-sheet group relative cursor-pointer rounded-xs p-5 pt-7 transition-shadow hover:shadow-[0_28px_54px_-12px_rgba(207,24,24,0.4)]"
              >
                <PushPin className="-top-2 left-1/2 -translate-x-1/2" />
                {idx % 2 === 1 && (
                  <Tape className="-top-3 -right-4 h-5 w-16 rotate-[28deg]" />
                )}

                <div className="flex items-center justify-between gap-2">
                  <span className="font-dossier rounded-xs bg-[#171411] px-2 py-0.5 text-[9px] font-bold tracking-[0.18em] text-[#ebe4d3]">
                    {item.exhibit}
                  </span>
                  <span className="font-dossier text-[10px] font-semibold text-[#5a5145]">
                    {item.year}
                  </span>
                </div>

                {/* Dark dossier preview header band */}
                <div className="mt-3 rounded-xs border border-[#171411]/20 bg-[#121010] p-4 text-[#f3ede2]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-dossier text-[9px] font-bold tracking-[0.16em] text-[#ea2b24]">
                      {item.accentLabel}
                    </span>
                    <FolderOpen className="h-3.5 w-3.5 text-[#8f867b] transition-colors group-hover:text-[#ea2b24]" />
                  </div>
                  <h3 className="font-poster mt-2 text-3xl leading-none tracking-wide text-[#f3ede2]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-snug text-[#c5bdb1]">
                    {item.tagline}
                  </p>
                </div>

                <div className="mt-3">
                  <RedStamp className="text-[9px]">{item.badge}</RedStamp>
                </div>

                <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#352f28]">
                  {item.problem}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="font-dossier rounded-xs border border-[#171411]/15 bg-white/55 px-2 py-0.5 text-[9px] font-semibold text-[#1e1a16]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-dashed border-[#171411]/25 pt-3">
                  <span className="font-dossier text-[10px] font-bold tracking-[0.14em] text-[#cf1818] group-hover:underline">
                    INSPECT FILE →
                  </span>
                  <div
                    className="flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-dossier inline-flex items-center gap-0.5 text-[10px] font-bold text-[#171411] hover:text-[#cf1818]"
                      >
                        LIVE <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-dossier inline-flex items-center gap-0.5 text-[10px] font-bold text-[#5a5145] hover:text-[#171411]"
                    >
                      CODE <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Also shipped strip */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 border-t border-white/10 pt-6 font-dossier text-[11px] text-[#8f867b]">
          <span>ALSO FILED:</span>
          <a
            href="https://github.com/trivikramkalagi91-commits/MediExpiry"
            target="_blank"
            rel="noreferrer"
            className="text-[#e6dfd2] underline decoration-[#cf1818]/60 underline-offset-4 hover:text-[#ea2b24]"
          >
            MediExpiry AI
          </a>
          <span>·</span>
          <a
            href="https://medi-expiry.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white"
          >
            live demo ↗
          </a>
          <span>·</span>
          <a
            href="https://github.com/trivikramkalagi91-commits"
            target="_blank"
            rel="noreferrer"
            className="text-[#e6dfd2] underline decoration-[#cf1818]/60 underline-offset-4 hover:text-[#ea2b24]"
          >
            10 public repositories ↗
          </a>
        </div>
      </div>

      <CaseFileModal item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
