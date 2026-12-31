"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, FileCheck2, ImagePlus, Trophy } from "lucide-react";
import { HACKATHON_WINS, HackathonWin } from "@/data/dossier";
import { PushPin, RedStamp, Tape } from "./PaperArtifacts";

function TrophyCard({ win, idx }: { win: HackathonWin; idx: number }) {
  const hasBoth = Boolean(win.photoUrl && win.certificateUrl);
  const [view, setView] = useState<"photo" | "cert">(
    win.photoUrl ? "photo" : "cert"
  );
  const activeSrc = view === "cert" ? win.certificateUrl : win.photoUrl;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: idx * 0.06 }}
      style={{ rotate: `${win.rotation}deg` }}
      className="paper-sheet relative rounded-xs p-5 pt-7 transition-transform duration-200 hover:rotate-0 sm:p-6 sm:pt-8"
    >
      <PushPin className="-top-2 left-1/2 -translate-x-1/2" />
      <Tape
        variant={idx % 2 === 0 ? "masking" : "duct"}
        className="-top-3 right-8 h-5 w-16 rotate-[12deg]"
      />

      {/* Certificate / Podium Photo Frame */}
      <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden rounded-xs border-2 border-[#171411]/20 bg-[#141110] text-center">
        {activeSrc ? (
          <img
            src={activeSrc}
            alt={`${win.event} ${view === "cert" ? "certificate" : "podium photo"}`}
            className={`h-full w-full ${
              view === "cert" ? "bg-[#f5f0e6] object-contain" : "object-cover object-center"
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 border-2 border-dashed border-[#171411]/30 bg-[#ebe4d3] p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#171411]/25 bg-white/70 text-[#5a5145]">
              <ImagePlus className="h-5 w-5" />
            </div>
            <p className="font-dossier text-[10px] font-bold tracking-[0.18em] text-[#5a5145]">
              CERTIFICATE / PODIUM PHOTO SLOT
            </p>
            <p className="font-marker text-lg text-[#cf1818]">
              ready to pin scan here
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <RedStamp className="text-[9px]">{win.rank}</RedStamp>
          {hasBoth && (
            <div className="inline-flex overflow-hidden rounded-xs border border-[#171411]/25 bg-white/70">
              <button
                type="button"
                onClick={() => setView("photo")}
                className={`font-dossier px-2 py-0.5 text-[9px] font-bold tracking-[0.12em] transition-colors ${
                  view === "photo"
                    ? "bg-[#171411] text-[#ebe4d3]"
                    : "text-[#5a5145] hover:text-[#171411]"
                }`}
              >
                PHOTO
              </button>
              <button
                type="button"
                onClick={() => setView("cert")}
                className={`font-dossier px-2 py-0.5 text-[9px] font-bold tracking-[0.12em] transition-colors ${
                  view === "cert"
                    ? "bg-[#171411] text-[#ebe4d3]"
                    : "text-[#5a5145] hover:text-[#171411]"
                }`}
              >
                CERT
              </button>
            </div>
          )}
        </div>
        <span className="font-dossier text-[10px] font-semibold text-[#5a5145]">
          {win.date} · {win.location}
        </span>
      </div>

      <h3 className="font-poster mt-2.5 text-3xl leading-tight tracking-wide text-[#171411]">
        {win.event}
      </h3>

      <p className="font-dossier mt-1 flex items-center gap-1.5 text-[10.5px] font-bold text-[#cf1818]">
        <Award className="h-3.5 w-3.5 shrink-0" />
        {win.role}
      </p>

      <p className="mt-2.5 text-xs leading-relaxed text-[#352f28]">
        {win.summary}
      </p>

      {win.certificateId && (
        <p className="font-dossier mt-2 inline-flex items-center gap-1.5 text-[9.5px] font-semibold text-[#5a5145]">
          <FileCheck2 className="h-3.5 w-3.5 text-[#1a7f37]" />
          CERT ID: {win.certificateId}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#171411]/25 pt-3 font-dossier text-[10px] font-bold">
        <span className="text-[#171411]">BUILD: {win.project}</span>
        <div className="flex items-center gap-3">
          {win.certificatePdfUrl && (
            <a
              href={win.certificatePdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 text-[#171411] hover:text-[#cf1818]"
            >
              CERT PDF <ArrowUpRight className="h-3 w-3" />
            </a>
          )}
          {win.projectUrl ? (
            <a
              href={win.projectUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 text-[#cf1818] hover:underline"
            >
              VIEW LIVE <ArrowUpRight className="h-3 w-3" />
            </a>
          ) : (
            <span className="text-[#6d6253]">DETAILS COMING SOON</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function AwardsVault() {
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
              4× hackathon podium finishes as team lead — real podium photos and
              verified certificates pinned below.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-sm border border-[#cf1818]/45 bg-[#cf1818]/10 px-3.5 py-2 font-dossier text-[11px] font-bold tracking-[0.14em] text-[#ffd8d5]">
            <Trophy className="h-4 w-4 text-[#ea2b24]" />
            4× PODIUM STREAK
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {HACKATHON_WINS.map((win, idx) => (
            <TrophyCard key={win.id} win={win} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
