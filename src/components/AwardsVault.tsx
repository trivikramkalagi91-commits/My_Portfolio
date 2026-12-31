"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Camera,
  FileCheck2,
  FolderOpen,
  Trophy,
  X,
} from "lucide-react";
import { HACKATHON_WINS, HackathonWin } from "@/data/dossier";
import { PushPin, RedStamp, Tape } from "./PaperArtifacts";

function AwardModal({
  win,
  onClose,
}: {
  win: HackathonWin | null;
  onClose: () => void;
}) {
  const hasBoth = Boolean(win?.photoUrl && win?.certificateUrl);
  const [view, setView] = useState<"photo" | "cert">("photo");

  useEffect(() => {
    if (!win) return;
    setView(win.photoUrl ? "photo" : "cert");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [win, onClose]);

  const activeSrc =
    view === "cert" ? win?.certificateUrl : win?.photoUrl;

  return (
    <AnimatePresence>
      {win && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96, rotate: -1 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl"
          >
            <Tape className="-top-3 left-10 -rotate-3" />
            <Tape className="-top-3 right-12 rotate-2" variant="duct" />

            <div className="paper-sheet relative max-h-[88vh] w-full overflow-y-auto rounded-sm p-6 sm:p-8">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close award file"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#171411]/20 bg-[#171411]/5 text-[#171411] transition-colors hover:bg-[#cf1818] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2.5 pr-10">
                <RedStamp className="text-[9px]">{win.rank}</RedStamp>
                <span className="font-dossier text-[11px] font-semibold text-[#5a5145]">
                  {win.date} · {win.location}
                </span>
              </div>

              <h3 className="font-poster mt-3 text-3xl leading-tight tracking-wide text-[#171411] sm:text-4xl">
                {win.event}
              </h3>
              <p className="font-dossier mt-1 flex items-center gap-1.5 text-[11px] font-bold text-[#cf1818]">
                <Award className="h-3.5 w-3.5 shrink-0" />
                {win.role}
              </p>

              {/* Toggle bar above image when both photo & cert exist */}
              {hasBoth && (
                <div className="mt-5 inline-flex overflow-hidden rounded-xs border border-[#171411]/25 bg-white/75">
                  <button
                    type="button"
                    onClick={() => setView("photo")}
                    className={`font-dossier inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.14em] transition-colors ${
                      view === "photo"
                        ? "bg-[#171411] text-[#ebe4d3]"
                        : "text-[#5a5145] hover:text-[#171411]"
                    }`}
                  >
                    <Camera className="h-3.5 w-3.5" />
                    PODIUM PHOTO
                  </button>
                  <button
                    type="button"
                    onClick={() => setView("cert")}
                    className={`font-dossier inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.14em] transition-colors ${
                      view === "cert"
                        ? "bg-[#171411] text-[#ebe4d3]"
                        : "text-[#5a5145] hover:text-[#171411]"
                    }`}
                  >
                    <FileCheck2 className="h-3.5 w-3.5" />
                    CERTIFICATE
                  </button>
                </div>
              )}

              {/* Full high-res proof image */}
              {activeSrc && (
                <div className="mt-3 overflow-hidden rounded-xs border-2 border-[#171411]/20 bg-[#141110]">
                  <img
                    src={activeSrc}
                    alt={`${win.event} ${view === "cert" ? "certificate" : "podium photo"}`}
                    className={`max-h-[460px] w-full ${
                      view === "cert"
                        ? "bg-[#f5f0e6] object-contain"
                        : "object-contain bg-[#0e0c0b]"
                    }`}
                  />
                </div>
              )}

              <p className="mt-5 text-sm leading-relaxed text-[#25201b]">
                {win.summary}
              </p>

              {win.certificateId && (
                <p className="font-dossier mt-3 inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-[#5a5145]">
                  <FileCheck2 className="h-4 w-4 text-[#1a7f37]" />
                  CERT ID: {win.certificateId}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#171411]/25 pt-4">
                <span className="font-dossier text-[11px] font-bold text-[#171411]">
                  BUILD: {win.project}
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {win.certificatePdfUrl && (
                    <a
                      href={win.certificatePdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-dossier inline-flex items-center gap-1 rounded-xs border border-[#171411]/30 bg-white/70 px-3.5 py-2 text-[10.5px] font-bold tracking-[0.12em] text-[#171411] transition-colors hover:bg-[#171411] hover:text-[#ebe4d3]"
                    >
                      CERT PDF <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {win.projectUrl && (
                    <a
                      href={win.projectUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-dossier inline-flex items-center gap-1 rounded-xs bg-[#cf1818] px-3.5 py-2 text-[10.5px] font-bold tracking-[0.12em] text-white transition-colors hover:bg-[#a61212]"
                    >
                      VIEW LIVE <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function AwardsVault() {
  const [selected, setSelected] = useState<HackathonWin | null>(null);

  return (
    <section
      id="awards"
      className="desk-mat relative w-full overflow-hidden border-t border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="font-dossier text-[11px] font-semibold tracking-[0.2em] text-[#ea2b24]">
              CHAPTER 03 // HACKATHON WINS &amp; CERTIFICATES
            </p>
            <h2 className="font-poster mt-1 text-4xl tracking-tight text-[#f3ede2] sm:text-5xl">
              THE TROPHY VAULT
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#a8a095]">
              All 4 podium finishes as team lead. Click any card to inspect the
              podium photo and verified certificate.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-sm border border-[#cf1818]/45 bg-[#cf1818]/10 px-3.5 py-2 font-dossier text-[11px] font-bold tracking-[0.14em] text-[#ffd8d5]">
            <Trophy className="h-4 w-4 text-[#ea2b24]" />
            4× PODIUM STREAK
          </div>
        </div>

        {/* Clean compact cards — photos & certificates open inside Inspect */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {HACKATHON_WINS.map((win, idx) => {
            const proofTag =
              win.photoUrl && win.certificateUrl
                ? "PHOTO + CERT"
                : win.photoUrl
                ? "PHOTO"
                : "CERTIFICATE";

            return (
              <motion.article
                key={win.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.05 }}
                whileHover={{ y: -6, rotate: 0, transition: { duration: 0.2 } }}
                style={{ rotate: `${win.rotation}deg` }}
                onClick={() => setSelected(win)}
                className="paper-sheet group relative flex cursor-pointer flex-col rounded-xs p-5 pt-7 transition-shadow hover:shadow-[0_26px_48px_-12px_rgba(207,24,24,0.38)]"
              >
                <PushPin className="-top-2 left-1/2 -translate-x-1/2" />
                <Tape
                  variant={idx % 2 === 0 ? "masking" : "duct"}
                  className="-top-3 right-8 h-5 w-16 rotate-[12deg]"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <RedStamp className="text-[9px]">{win.rank}</RedStamp>
                  <span className="font-dossier text-[10px] font-semibold text-[#5a5145]">
                    {win.date} · {win.location}
                  </span>
                </div>

                {/* Dark dossier card band matching Evidence Board */}
                <div className="mt-3.5 rounded-xs border border-[#171411]/20 bg-[#121010] p-4 text-[#f3ede2]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-dossier inline-flex items-center gap-1.5 text-[9px] font-bold tracking-[0.16em] text-[#ea2b24]">
                      {proofTag === "CERTIFICATE" ? (
                        <FileCheck2 className="h-3 w-3" />
                      ) : (
                        <Camera className="h-3 w-3" />
                      )}
                      {proofTag} INSIDE
                    </span>
                    <FolderOpen className="h-3.5 w-3.5 text-[#8f867b] transition-colors group-hover:text-[#ea2b24]" />
                  </div>
                  <h3 className="font-poster mt-2 text-3xl leading-none tracking-wide text-[#f3ede2]">
                    {win.event}
                  </h3>
                  <p className="font-dossier mt-1.5 flex items-center gap-1.5 text-[10px] text-[#c5bdb1]">
                    <Award className="h-3 w-3 shrink-0 text-[#ea2b24]" />
                    {win.role}
                  </p>
                </div>

                <p className="mt-3.5 flex-1 text-xs leading-relaxed text-[#352f28]">
                  {win.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#171411]/25 pt-3 font-dossier text-[10px] font-bold">
                  <span className="tracking-[0.14em] text-[#cf1818] group-hover:underline">
                    INSPECT PROOF →
                  </span>
                  <div
                    className="flex items-center gap-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="text-[#5a5145]">BUILD: {win.project}</span>
                    {win.projectUrl && (
                      <a
                        href={win.projectUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-0.5 text-[#171411] hover:text-[#cf1818]"
                      >
                        LIVE <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AwardModal win={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
