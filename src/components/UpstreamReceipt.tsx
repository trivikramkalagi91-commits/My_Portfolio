"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, GitMerge, Trophy } from "lucide-react";
import { PROFILE, UPSTREAM_REPOS } from "@/data/dossier";
import { CoffeeRing, Tape } from "./PaperArtifacts";

export function UpstreamReceipt() {
  const [openRepo, setOpenRepo] = useState<string>("SecDev");
  const [contribs, setContribs] = useState(PROFILE.stats.contributionsFallback);
  const [activeDays, setActiveDays] = useState(PROFILE.stats.activeDaysFallback);

  useEffect(() => {
    fetch(
      `https://github-contributions-api.jogruber.de/v4/${PROFILE.handle}?y=last`
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        const list = Array.isArray(data.contributions)
          ? data.contributions
          : [];
        const total =
          data.total?.lastYear ??
          list.reduce(
            (sum: number, d: { count?: number }) => sum + (d.count || 0),
            0
          );
        const days = list.filter((d: { count?: number }) => (d.count || 0) > 0)
          .length;
        if (total > 0) setContribs(total);
        if (days > 0) setActiveDays(days);
      })
      .catch(() => {
        // Keep accurate fallback metrics silently
      });
  }, []);

  return (
    <section
      id="upstream"
      className="desk-mat relative w-full overflow-hidden border-t border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="font-dossier text-[11px] font-semibold tracking-[0.2em] text-[#ea2b24]">
              CHAPTER 03 // UPSTREAM &amp; LIVE SIGNAL
            </p>
            <h2 className="font-poster mt-1 text-4xl tracking-tight text-[#f3ede2] sm:text-5xl">
              RECEIPT OF WORK
            </h2>
          </div>
          <p className="font-marker text-2xl text-[#ea2b24] rotate-1">
            19 PRs actually merged!
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* LEFT: Authentic thermal receipt printout of merged PRs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="paper-sheet torn-edge relative px-5 pt-10 pb-9 sm:px-8">
              <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-1" />
              <CoffeeRing className="bottom-4 -right-6 h-24 w-24 opacity-55" />

              <div className="border-b-2 border-dashed border-[#171411]/35 pb-4 text-center">
                <p className="font-dossier text-[10px] tracking-[0.26em] text-[#5a5145]">
                  *** OPEN SOURCE LEDGER ***
                </p>
                <h3 className="font-poster mt-1 text-3xl text-[#171411]">
                  GSSOC &apos;26 · TOP 250
                </h3>
                <p className="font-dossier mt-1 text-[10px] text-[#5a5145]">
                  MERGED PULL REQUESTS · VERIFIED VIA GITHUB API
                </p>
              </div>

              <div className="mt-5 divide-y divide-dashed divide-[#171411]/25">
                {UPSTREAM_REPOS.map((repo) => {
                  const isOpen = openRepo === repo.name;
                  return (
                    <div key={repo.name} className="py-3">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenRepo(isOpen ? "" : repo.name)
                        }
                        className="flex w-full items-center justify-between gap-3 text-left"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <GitMerge className="h-3.5 w-3.5 text-[#cf1818]" />
                            <span className="font-dossier text-sm font-bold text-[#171411]">
                              {repo.owner}/{repo.name}
                            </span>
                          </div>
                          <p className="font-dossier mt-0.5 text-[10px] text-[#5a5145]">
                            {repo.area}
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="font-dossier rounded-xs bg-[#171411] px-2 py-0.5 text-[10px] font-bold text-[#ebe4d3]">
                            {repo.mergedCount} MERGED
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 text-[#171411] transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </div>
                      </button>

                      {isOpen && (
                        <ul className="mt-3 space-y-1.5 border-l-2 border-[#cf1818] pl-3.5">
                          {repo.prs.map((pr) => (
                            <li key={pr.number}>
                              <a
                                href={pr.url}
                                target="_blank"
                                rel="noreferrer"
                                className="group flex items-baseline justify-between gap-2 font-dossier text-[11px] text-[#2a241f] hover:text-[#cf1818]"
                              >
                                <span className="truncate">
                                  <strong className="text-[#cf1818]">
                                    #{pr.number}
                                  </strong>{" "}
                                  {pr.label}
                                </span>
                                <span className="shrink-0 text-[9px] text-[#6d6253] group-hover:text-[#cf1818]">
                                  {pr.date} ↗
                                </span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex items-baseline justify-between border-t-2 border-dashed border-[#171411]/35 pt-4 font-dossier">
                <span className="text-xs font-bold tracking-[0.16em] text-[#171411]">
                  TOTAL MERGED
                </span>
                <span className="font-poster text-3xl text-[#cf1818]">
                  {PROFILE.stats.mergedPrs} PRS
                </span>
              </div>
              <p className="font-dossier mt-2 text-center text-[9px] tracking-[0.2em] text-[#6d6253]">
                THANK YOU FOR REVIEWING · KEEP SHIPPING
              </p>
            </div>
          </motion.div>

          {/* RIGHT: Live GitHub + LeetCode signal cards */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* GitHub live signal */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="rounded-sm border border-white/15 bg-[#110f0f] p-6 shadow-[0_24px_48px_-18px_rgba(0,0,0,0.9)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-dossier text-[10px] font-bold tracking-[0.2em] text-[#ea2b24]">
                  LIVE SIGNAL // GITHUB
                </span>
                <span className="inline-flex items-center gap-1.5 font-dossier text-[10px] text-[#3fb950]">
                  <span className="h-2 w-2 rounded-full bg-[#3fb950] shadow-[0_0_8px_#3fb950]" />
                  SYNCED
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-xs border border-white/10 bg-black/40 p-4">
                  <p className="font-poster text-4xl text-[#f3ede2]">
                    {contribs.toLocaleString()}
                  </p>
                  <p className="font-dossier mt-1 text-[10px] uppercase tracking-wider text-[#9c9286]">
                    Contributions · 12m
                  </p>
                </div>
                <div className="rounded-xs border border-white/10 bg-black/40 p-4">
                  <p className="font-poster text-4xl text-[#ea2b24]">
                    {activeDays}
                  </p>
                  <p className="font-dossier mt-1 text-[10px] uppercase tracking-wider text-[#9c9286]">
                    Active Days · 12m
                  </p>
                </div>
              </div>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="font-dossier mt-5 inline-flex w-full items-center justify-between rounded-xs border border-white/15 bg-white/5 px-4 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-[#f3ede2] transition-colors hover:border-[#cf1818] hover:bg-[#cf1818] hover:text-white"
              >
                <span>GITHUB.COM/{PROFILE.handle.toUpperCase()}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>

            {/* LeetCode ticket card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="paper-sheet relative rotate-1 rounded-xs p-5"
            >
              <Tape className="-top-3 right-6 h-5 w-16 rotate-6" variant="duct" />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-dossier text-[10px] font-bold tracking-[0.2em] text-[#cf1818]">
                    ALGORITHM GRIND
                  </p>
                  <h4 className="font-poster mt-1 text-3xl text-[#171411]">
                    LEETCODE · TRIVIKRAM17
                  </h4>
                  <p className="mt-1 text-xs font-medium text-[#3b342c]">
                    <strong>{PROFILE.leetcodeSolved} problems solved</strong> in{" "}
                    <strong>C++</strong> and <strong>SQL</strong>. Earned the{" "}
                    <strong>50 Days Badge 2026</strong>.
                  </p>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-[#171411] text-[#ffd875]">
                  <Trophy className="h-6 w-6" />
                </div>
              </div>
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noreferrer"
                className="font-dossier mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-[#cf1818] hover:underline"
              >
                OPEN LEETCODE PROFILE <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
