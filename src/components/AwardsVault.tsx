"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, ImagePlus, Trophy } from "lucide-react";
import { HACKATHON_WINS } from "@/data/dossier";
import { PushPin, RedStamp, Tape } from "./PaperArtifacts";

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
              4× hackathon podium finishes as team lead — certificate scans and
              podium photos pinned cleanly below.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-sm border border-[#cf1818]/45 bg-[#cf1818]/10 px-3.5 py-2 font-dossier text-[11px] font-bold tracking-[0.14em] text-[#ffd8d5]">
            <Trophy className="h-4 w-4 text-[#ea2b24]" />
            4× PODIUM STREAK
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {HACKATHON_WINS.map((win, idx) => (
            <motion.article
              key={win.id}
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
              <div className="relative flex aspect-[16/9] w-full flex-col items-center justify-center overflow-hidden rounded-xs border-2 border-dashed border-[#171411]/30 bg-[#171411]/[0.06] text-center">
                {win.certificateUrl || win.photoUrl ? (
                  <img
                    src={win.certificateUrl || win.photoUrl}
                    alt={`${win.event} certificate`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 p-4">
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
                <RedStamp className="text-[9px]">{win.rank}</RedStamp>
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

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[#171411]/25 pt-3 font-dossier text-[10px] font-bold">
                <span className="text-[#171411]">BUILD: {win.project}</span>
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
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
