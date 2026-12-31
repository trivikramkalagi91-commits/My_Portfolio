"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Award, X } from "lucide-react";
import { CaseFile } from "@/data/dossier";
import { RedStamp, Tape } from "./PaperArtifacts";

export function CaseFileModal({
  item,
  onClose,
}: {
  item: CaseFile | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96, rotate: -1.5 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl"
          >
            <Tape className="-top-3 left-10 -rotate-3" />
            <Tape className="-top-3 right-12 rotate-2" variant="duct" />
            <div className="paper-sheet relative max-h-[88vh] w-full overflow-y-auto rounded-sm p-6 sm:p-8">

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case file"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#171411]/20 bg-[#171411]/5 text-[#171411] transition-colors hover:bg-[#cf1818] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-3 pr-10">
              <span className="font-dossier rounded-sm bg-[#171411] px-2 py-0.5 text-[10px] font-bold tracking-[0.18em] text-[#ebe4d3]">
                {item.exhibit}
              </span>
              <RedStamp className="-rotate-1">{item.badge}</RedStamp>
              <span className="font-dossier text-[11px] text-[#5a5145]">
                {item.year}
              </span>
            </div>

            <h3 className="font-poster mt-4 text-4xl tracking-tight text-[#171411] sm:text-5xl">
              {item.title}
            </h3>
            <p className="mt-1 text-base font-medium text-[#4a4237]">
              {item.tagline}
            </p>

            {item.award && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-sm border border-[#cf1818]/40 bg-[#cf1818]/10 px-3 py-1.5 text-xs font-semibold text-[#8e0d0d]">
                <Award className="h-4 w-4" />
                {item.award}
              </div>
            )}

            <div className="mt-6 space-y-5 border-t border-dashed border-[#171411]/25 pt-5">
              <div className="rounded-xs border-l-4 border-[#cf1818] bg-[#cf1818]/[0.06] px-4 py-3">
                <p className="font-dossier text-[10px] font-bold tracking-[0.18em] text-[#cf1818]">
                  00 / MY ROLE
                </p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-[#171411]">
                  {item.myRole}
                </p>
              </div>
              <div>
                <p className="font-dossier text-[10px] font-bold tracking-[0.18em] text-[#cf1818]">
                  01 / THE PROBLEM
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#25201b]">
                  {item.problem}
                </p>
              </div>
              <div>
                <p className="font-dossier text-[10px] font-bold tracking-[0.18em] text-[#cf1818]">
                  02 / THE BUILD
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#25201b]">
                  {item.build}
                </p>
              </div>
              <div>
                <p className="font-dossier text-[10px] font-bold tracking-[0.18em] text-[#cf1818]">
                  03 / OUTCOME
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#25201b]">
                  {item.outcome}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {item.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-dossier rounded-sm border border-[#171411]/20 bg-white/55 px-2.5 py-1 text-[11px] font-medium text-[#171411]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#171411]/15 pt-5">
              {item.liveUrl && (
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-dossier inline-flex items-center gap-1.5 rounded-sm bg-[#cf1818] px-4 py-2.5 text-xs font-bold tracking-[0.12em] text-white transition-colors hover:bg-[#a61212]"
                >
                  LIVE DEMO <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <a
                href={item.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="font-dossier inline-flex items-center gap-1.5 rounded-sm bg-[#171411] px-4 py-2.5 text-xs font-bold tracking-[0.12em] text-[#ebe4d3] transition-colors hover:bg-[#312b25]"
              >
                VIEW SOURCE <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
