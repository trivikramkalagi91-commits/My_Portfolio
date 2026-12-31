"use client";

import React from "react";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  ArrowUpRight,
  Download,
  FileText,
  Mail,
  MapPin,
  Terminal,
} from "lucide-react";
import { EXPERIENCE_RECEIPT, PROFILE } from "@/data/dossier";
import {
  CoffeeRing,
  PaperClip,
  PushPin,
  RedArrowSvg,
  RedStamp,
  Tape,
} from "./PaperArtifacts";

const KEYCAP_STYLES = {
  blue: "bg-gradient-to-b from-[#1f4578] to-[#0f213b] text-[#84c5ff] border-[#4e92e8]/55",
  crimson:
    "bg-gradient-to-b from-[#8c1919] to-[#3b0a0a] text-[#ffa29b] border-[#e03e36]/55",
  slate:
    "bg-gradient-to-b from-[#343c49] to-[#171b22] text-[#f0f4f8] border-[#9ba6b2]/45",
  gold: "bg-gradient-to-b from-[#7d5f1c] to-[#33260b] text-[#ffe082] border-[#e0b245]/55",
  teal: "bg-gradient-to-b from-[#165b5c] to-[#0a2b2c] text-[#7ef0eb] border-[#38b8b8]/55",
  indigo:
    "bg-gradient-to-b from-[#3d3375] to-[#1a1536] text-[#c2b8ff] border-[#7a6ee0]/55",
};

export function SubjectCollage() {
  return (
    <section
      id="profile"
      className="desk-mat relative w-full overflow-hidden border-t border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Chapter header */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="font-dossier text-[11px] font-semibold tracking-[0.2em] text-[#ea2b24]">
              CHAPTER 01 // SUBJECT PROFILE
            </p>
            <h2 className="font-poster mt-1 text-4xl tracking-tight text-[#f3ede2] sm:text-5xl">
              THE EVIDENCE DESK
            </h2>
          </div>
          <p className="font-marker text-2xl text-[#ea2b24] -rotate-2">
            everything verified · zero fluff
          </p>
        </div>

        {/* Top tactile collage grid (inspired by Reference 3) */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* LEFT: Pinned ID Badge + QR Ticket */}
          <motion.div
            initial={{ opacity: 0, y: 26, rotate: -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: -1.8 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-6 lg:col-span-4"
          >
            <div className="paper-sheet relative rounded-sm p-4 sm:p-5">
              <PaperClip className="-top-6 left-4 text-[#b4a993]" />
              <div className="flex items-start gap-3.5">
                <div className="w-24 shrink-0 overflow-hidden rounded-sm border-2 border-[#171411] bg-[#171411]">
                  <img
                    src="/images/trivikram-real.jpg"
                    alt="Trivikram Kalagi ID photo"
                    className="aspect-[4/5] w-full object-cover object-top grayscale contrast-125"
                  />
                </div>
                <div className="min-w-0 flex-1 pt-1">
                  <p className="font-dossier text-[9px] font-bold tracking-[0.2em] text-[#cf1818]">
                    ID // {PROFILE.caseId}
                  </p>
                  <h3 className="font-poster mt-0.5 text-2xl leading-none tracking-wide text-[#171411]">
                    {PROFILE.name}
                  </h3>
                  <p className="font-dossier mt-1 text-[10px] font-medium text-[#4a4237]">
                    ML / GenAI Builder
                    <br />
                    B.Tech CSIT · REVA
                    <br />
                    Open Source Dev
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 border-y border-[#171411]/25 py-1.5 font-dossier text-[9px] uppercase tracking-[0.12em]">
                <div>
                  <span className="text-[#6d6253]">CTRY.</span>{" "}
                  <span className="font-bold text-[#171411]">INDIA</span>
                </div>
                <div className="border-l border-[#171411]/25 pl-2">
                  <span className="text-[#6d6253]">LOC.</span>{" "}
                  <span className="font-bold text-[#171411]">BENGALURU</span>
                </div>
              </div>

              <div className="mt-3 space-y-1.5 font-dossier text-[10px] text-[#2b2620]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-2 hover:text-[#cf1818]"
                >
                  <Mail className="h-3 w-3 shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-[#cf1818]"
                >
                  <Terminal className="h-3 w-3 shrink-0" />
                  <span className="truncate">github.com/{PROFILE.handle}</span>
                </a>
                <div className="flex items-center gap-2 text-[#5a5145]">
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span>{PROFILE.university}</span>
                </div>
              </div>
            </div>

            {/* Torn QR ticket pointing to GitHub */}
            <div className="relative flex items-center gap-4 self-start pl-2">
              <div className="paper-sheet torn-edge relative rotate-2 p-3 text-center">
                <Tape className="-top-3 left-1/2 h-4 w-16 -translate-x-1/2 -rotate-3" />
                <p className="font-marker mb-1 text-lg leading-none text-[#171411]">
                  scan portfolio
                </p>
                <div className="rounded-xs bg-white p-1.5">
                  <QRCodeSVG
                    value={PROFILE.github}
                    size={96}
                    fgColor="#171411"
                    bgColor="#ffffff"
                  />
                </div>
                <p className="font-dossier mt-1 text-[8px] font-bold tracking-[0.14em] text-[#cf1818]">
                  GITHUB ↗
                </p>
              </div>
              <div className="hidden sm:block">
                <RedArrowSvg className="w-20 -scale-x-100 rotate-12" />
                <p className="font-marker -mt-1 text-xl leading-tight text-[#ea2b24]">
                  19 PRs merged
                  <br />
                  live code inside
                </p>
              </div>
            </div>
          </motion.div>

          {/* CENTER: Brushed-Metal Smartwatch / Handheld Device Screen ("about me") */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="flex flex-col items-center lg:col-span-4"
          >
            <div className="relative w-full max-w-[330px] rounded-[42px] border-[7px] border-[#6b6d72] bg-gradient-to-b from-[#17181b] via-[#0c0d0f] to-[#050506] p-6 shadow-[0_28px_56px_-14px_rgba(0,0,0,0.95),inset_0_2px_10px_rgba(255,255,255,0.2)]">
              {/* Digital crown button on side */}
              <div
                aria-hidden="true"
                className="absolute top-16 -right-[13px] h-14 w-2 rounded-r-md bg-gradient-to-b from-[#8e9196] via-[#53565c] to-[#8a8d92] shadow-md"
              />
              <div className="flex items-center justify-between">
                <span className="font-dossier text-[11px] font-semibold text-[#f3ede2]">
                  about me
                </span>
                <span className="font-dossier flex items-center gap-1.5 text-[10px] text-[#3fb950]">
                  <span className="inline-block h-2 w-2 rounded-full bg-[#3fb950] shadow-[0_0_8px_#3fb950]" />
                  2027
                </span>
              </div>

              <div className="mt-4 space-y-3 text-[13px] leading-relaxed text-[#e6e0d6]">
                {PROFILE.aboutLines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-3.5 text-center">
                <div>
                  <p className="font-poster text-xl text-[#ea2b24]">
                    {PROFILE.sgpa}
                  </p>
                  <p className="font-dossier text-[9px] text-[#8f867b]">SGPA</p>
                </div>
                <div className="border-x border-white/10">
                  <p className="font-poster text-xl text-[#f3ede2]">
                    {PROFILE.stats.podiums}
                  </p>
                  <p className="font-dossier text-[9px] text-[#8f867b]">
                    PODIUM
                  </p>
                </div>
                <div>
                  <p className="font-poster text-xl text-[#f3ede2]">
                    {PROFILE.stats.mergedPrs}
                  </p>
                  <p className="font-dossier text-[9px] text-[#8f867b]">
                    PRS
                  </p>
                </div>
              </div>
            </div>

            {/* Torn tape label below device */}
            <div className="paper-sheet torn-strip mt-6 -rotate-1 px-6 py-2">
              <p className="font-dossier text-xs font-bold tracking-[0.22em] text-[#171411]">
                EDUCATION · {PROFILE.graduation}
              </p>
            </div>
            <div className="paper-sheet mt-2 w-full max-w-[330px] rotate-1 rounded-xs border-l-4 border-[#cf1818] px-4 py-3 text-[#171411]">
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-dossier text-xs font-bold">
                  REVA University, Bengaluru
                </p>
                <span className="font-dossier text-[10px] text-[#5a5145]">
                  2025–29
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#3b342c]">
                B.Tech in Computer Science &amp; Information Technology
              </p>
              <p className="font-dossier mt-1 text-[10px] font-bold text-[#cf1818]">
                SGPA {PROFILE.sgpa} ({PROFILE.sgpaDetail})
              </p>
            </div>
          </motion.div>

          {/* RIGHT: Crumpled Experience Receipt ("the experience shop") */}
          <motion.div
            initial={{ opacity: 0, y: 26, rotate: 2.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 1.4 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="lg:col-span-4"
          >
            <div className="paper-sheet torn-edge relative px-6 pt-9 pb-8">
              <PushPin className="top-2 left-6" />
              <PushPin className="top-2 right-7" />
              <CoffeeRing className="-top-6 -right-8 opacity-80" />

              <div className="text-center">
                <p className="font-dossier text-[10px] tracking-[0.22em] text-[#5a5145]">
                  EST. 2025 · BENGALURU
                </p>
                <h3 className="font-poster mt-1 text-3xl leading-[0.95] tracking-tight text-[#171411]">
                  the experience
                  <br />
                  shop
                </h3>
                <div className="mt-3 flex justify-between border-y border-dashed border-[#171411]/35 py-1 font-dossier text-[9px] uppercase tracking-[0.16em] text-[#5a5145]">
                  <span>role / milestone</span>
                  <span>date</span>
                </div>
              </div>

              <div className="mt-4 space-y-4">
                {EXPERIENCE_RECEIPT.map((row) => (
                  <div
                    key={row.role}
                    className={`relative ${
                      row.highlight
                        ? "rounded-sm px-2.5 py-2 -mx-2.5 ring-2 ring-[#cf1818]/80 ring-offset-0 -rotate-[0.6deg] bg-[#cf1818]/[0.04]"
                        : ""
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[13px] font-bold text-[#171411]">
                        {row.role}
                      </span>
                      <span className="font-dossier shrink-0 text-[10px] text-[#4a4237]">
                        {row.date}
                      </span>
                    </div>
                    <p className="text-[11px] italic text-[#5a5145]">
                      {row.org}
                    </p>
                    <p className="font-dossier mt-0.5 text-[10px] font-semibold text-[#cf1818]">
                      → {row.note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-dashed border-[#171411]/35 pt-4">
                <div>
                  <p className="font-poster text-xl leading-none text-[#171411]">
                    LINKEDIN
                  </p>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="font-dossier mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-[#cf1818] hover:underline"
                  >
                    CONNECT <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
                <div className="rounded-xs bg-white p-1">
                  <QRCodeSVG
                    value={PROFILE.linkedin}
                    size={56}
                    fgColor="#171411"
                    bgColor="#ffffff"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Highlighted Core Skills Keycap Grid (ALL resume skills front & center) */}
        <div className="mt-16 border-t border-white/10 pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-dossier text-[10px] font-bold tracking-[0.22em] text-[#ea2b24]">
                CORE WEAPONS // RESUME STACK
              </p>
              <h3 className="font-poster mt-1 text-3xl tracking-wide text-[#f3ede2] sm:text-4xl">
                LANGUAGES, DATA &amp; TOOLING
              </h3>
            </div>
            <p className="font-marker text-2xl text-[#ea2b24] -rotate-1">
              every core skill, highlighted
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-5 sm:gap-4">
            {PROFILE.skills.keycaps.map((cap, idx) => (
              <motion.div
                key={cap.code}
                initial={{ opacity: 0, y: 22, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 20,
                  delay: idx * 0.045,
                }}
                className={`keycap flex h-28 flex-col items-center justify-center p-2.5 text-center ${KEYCAP_STYLES[cap.tone]}`}
              >
                <span className="font-poster text-4xl leading-none tracking-wide">
                  {cap.code}
                </span>
                <span className="font-dossier mt-1.5 text-[10.5px] font-bold uppercase tracking-wider opacity-95">
                  {cap.label}
                </span>
                <span className="font-dossier text-[8.5px] opacity-75">
                  {cap.sub}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom row: Abilities & Project Stack + Traits + Official Resume Ticket */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Graph paper abilities + bold project stack chips */}
          <div className="graph-paper relative -rotate-[0.6deg] rounded-xs p-5 lg:col-span-6">
            <Tape
              variant="duct"
              className="-top-3 right-8 w-20 rotate-[14deg]"
            />
            <p className="font-dossier inline-block bg-[#171411] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#ebe4d3]">
              abilities &amp; project stack
            </p>
            <ul className="font-marker mt-3 grid grid-cols-1 gap-1.5 text-2xl leading-snug text-[#1e1a16] sm:grid-cols-2">
              {PROFILE.skills.abilities.map((ab) => (
                <li key={ab} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#cf1818]" />
                  {ab}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-dashed border-[#171411]/35 pt-3.5">
              {PROFILE.skills.tools.map((t) => (
                <span
                  key={t}
                  className="font-dossier rounded-xs bg-[#171411] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#ebe4d3]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Sticky note soft-skill strips */}
          <div className="flex flex-wrap items-center justify-center gap-3 lg:col-span-3 lg:flex-col lg:items-start lg:justify-center">
            <p className="font-dossier mb-1 w-full text-center text-[10px] font-semibold tracking-[0.22em] text-[#a8a095] lg:text-left">
              M.O. // TRAITS
            </p>
            {PROFILE.skills.softTags.map((tag, i) => (
              <span
                key={tag}
                style={{
                  transform: `rotate(${i % 2 === 0 ? -2.2 : 1.8}deg)`,
                }}
                className="paper-sheet torn-strip font-marker inline-block px-5 py-1.5 text-2xl font-bold text-[#171411]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Dedicated Taped Resume PDF Ticket */}
          <div className="flex items-center lg:col-span-3">
            <div className="paper-sheet torn-edge relative w-full rotate-1 px-5 py-7 text-center">
              <PushPin className="top-1.5 left-1/2 -translate-x-1/2" />
              <div className="mt-1 flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#171411] text-[#ea2b24]">
                  <FileText className="h-6 w-6" />
                </div>
              </div>
              <div className="mt-3">
                <RedStamp className="text-[8.5px]">RESUME · PDF</RedStamp>
              </div>
              <h4 className="font-poster mt-2 text-2xl leading-none text-[#171411]">
                OFFICIAL DOSSIER
              </h4>
              <p className="font-dossier mt-1.5 text-[10px] text-[#5a5145]">
                1-page ATS resume · updated Dec 2026
              </p>

              <div className="mt-4 flex flex-col gap-2">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-dossier inline-flex w-full items-center justify-center gap-1.5 rounded-xs bg-[#cf1818] px-3 py-2 text-[10px] font-bold tracking-[0.14em] text-white transition-colors hover:bg-[#a61212]"
                >
                  VIEW RESUME <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download="Trivikram_Kalagi_Resume.pdf"
                  className="font-dossier inline-flex w-full items-center justify-center gap-1.5 rounded-xs border border-[#171411]/35 bg-white/60 px-3 py-2 text-[10px] font-bold tracking-[0.14em] text-[#171411] transition-colors hover:bg-[#171411] hover:text-[#ebe4d3]"
                >
                  <Download className="h-3.5 w-3.5" />
                  DOWNLOAD PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
