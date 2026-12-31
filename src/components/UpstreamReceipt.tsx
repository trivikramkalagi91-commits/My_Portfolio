"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, GitMerge, Trophy } from "lucide-react";
import { PROFILE, UPSTREAM_REPOS } from "@/data/dossier";
import { CoffeeRing, Tape } from "./PaperArtifacts";

interface ContribDay {
  date: string;
  count: number;
  level: number;
}

interface LeetCodeStats {
  total: number;
  easy: number;
  medium: number;
  hard: number;
  badges: string[];
  live: boolean;
}

const DOT_COLORS = ["#1a1616", "#541111", "#8c1515", "#cf1818", "#ff564c"];

export function UpstreamReceipt() {
  const [openRepo, setOpenRepo] = useState<string>("SecDev");
  const [contribs, setContribs] = useState(PROFILE.stats.contributionsFallback);
  const [activeDays, setActiveDays] = useState(PROFILE.stats.activeDaysFallback);
  const [days, setDays] = useState<ContribDay[]>([]);
  const [hovered, setHovered] = useState<ContribDay | null>(null);

  const [lc, setLc] = useState<LeetCodeStats>({
    total: 87,
    easy: 62,
    medium: 24,
    hard: 1,
    badges: ["50 Days Badge 2026"],
    live: false,
  });

  useEffect(() => {
    fetch(
      `https://github-contributions-api.jogruber.de/v4/${PROFILE.handle}?y=last`
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        const list: ContribDay[] = Array.isArray(data.contributions)
          ? data.contributions
          : [];
        const total =
          data.total?.lastYear ??
          list.reduce((sum, d) => sum + (d.count || 0), 0);
        const active = list.filter((d) => (d.count || 0) > 0).length;
        if (list.length > 0) setDays(list);
        if (total > 0) setContribs(total);
        if (active > 0) setActiveDays(active);
      })
      .catch(() => {
        // Keep clean fallback metrics
      });

    fetch("/api/leetcode")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || typeof data.total !== "number") return;
        setLc({
          total: data.total,
          easy: data.easy ?? 0,
          medium: data.medium ?? 0,
          hard: data.hard ?? 0,
          badges: Array.isArray(data.badges) ? data.badges : [],
          live: Boolean(data.live),
        });
      })
      .catch(() => {
        // Keep clean fallback metrics
      });
  }, []);

  const weeks = useMemo(() => {
    if (days.length === 0) return [];
    const first = new Date(days[0].date + "T00:00:00");
    const padStart = first.getDay(); // 0=Sun..6=Sat
    const padded: (ContribDay | null)[] = [
      ...Array(padStart).fill(null),
      ...days,
    ];
    const cols: (ContribDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      cols.push(padded.slice(i, i + 7));
    }
    return cols;
  }, [days]);

  const maxBar = Math.max(lc.total, 1);

  return (
    <section
      id="upstream"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#0c0909] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="font-dossier text-[11px] font-semibold tracking-[0.2em] text-[#ea2b24]">
              CHAPTER 04 // UPSTREAM &amp; LIVE SIGNAL
            </p>
            <h2 className="font-poster mt-1 text-4xl tracking-tight text-[#f3ede2] sm:text-5xl">
              RECEIPT OF WORK
            </h2>
          </div>
          <p className="font-marker text-2xl text-[#ea2b24] rotate-1">
            live GitHub &amp; LeetCode telemetry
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
                        onClick={() => setOpenRepo(isOpen ? "" : repo.name)}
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

          {/* RIGHT: Live GitHub SIGNAL Dot-Grid + Live Auto-Updating LeetCode Breakdown */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* GitHub live signal */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="rounded-sm border border-white/15 bg-[#110f0f] p-5 shadow-[0_24px_48px_-18px_rgba(0,0,0,0.9)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-dossier text-[10px] font-bold tracking-[0.2em] text-[#ea2b24]">
                  SIGNAL // GITHUB 12M
                </span>
                <span className="inline-flex items-center gap-1.5 font-dossier text-[10px] text-[#3fb950]">
                  <span className="h-2 w-2 rounded-full bg-[#3fb950] shadow-[0_0_8px_#3fb950]" />
                  LIVE
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xs border border-white/10 bg-black/40 p-3.5">
                  <p className="font-poster text-3xl text-[#f3ede2]">
                    {contribs.toLocaleString()}
                  </p>
                  <p className="font-dossier mt-0.5 text-[9.5px] uppercase tracking-wider text-[#9c9286]">
                    Contributions · 12m
                  </p>
                </div>
                <div className="rounded-xs border border-white/10 bg-black/40 p-3.5">
                  <p className="font-poster text-3xl text-[#ea2b24]">
                    {activeDays}
                  </p>
                  <p className="font-dossier mt-0.5 text-[9.5px] uppercase tracking-wider text-[#9c9286]">
                    Active Days · 12m
                  </p>
                </div>
              </div>

              {/* Live Crimson SIGNAL Dot Grid */}
              <div className="mt-4 overflow-x-auto rounded-xs border border-white/10 bg-black/50 p-3">
                {weeks.length > 0 ? (
                  <div className="flex min-w-[360px] gap-[3px]">
                    {weeks.map((week, wi) => (
                      <div key={wi} className="flex flex-col gap-[3px]">
                        {week.map((day, di) =>
                          day ? (
                            <span
                              key={day.date}
                              onMouseEnter={() => setHovered(day)}
                              onMouseLeave={() => setHovered(null)}
                              style={{
                                backgroundColor:
                                  DOT_COLORS[
                                    Math.max(0, Math.min(4, day.level || 0))
                                  ],
                              }}
                              title={`${day.date}: ${day.count} contributions`}
                              className="block h-[6px] w-[6px] rounded-[1.5px] transition-transform hover:scale-150"
                            />
                          ) : (
                            <span
                              key={`pad-${di}`}
                              className="block h-[6px] w-[6px]"
                            />
                          )
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-5 text-center font-dossier text-[10px] text-[#7f766c]">
                    Loading live contribution signal…
                  </div>
                )}

                <div className="mt-2.5 flex items-center justify-between font-dossier text-[9px] text-[#8f867b]">
                  <span>
                    {hovered
                      ? `${hovered.date} · ${hovered.count} contrib${
                          hovered.count === 1 ? "" : "s"
                        }`
                      : "Hover dots for exact date"}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    Less
                    {DOT_COLORS.map((c) => (
                      <span
                        key={c}
                        style={{ backgroundColor: c }}
                        className="inline-block h-2 w-2 rounded-[2px]"
                      />
                    ))}
                    More
                  </span>
                </div>
              </div>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="font-dossier mt-4 inline-flex w-full items-center justify-between rounded-xs border border-white/15 bg-white/5 px-4 py-2.5 text-[10.5px] font-semibold tracking-[0.12em] text-[#f3ede2] transition-colors hover:border-[#cf1818] hover:bg-[#cf1818] hover:text-white"
              >
                <span>GITHUB.COM/{PROFILE.handle.toUpperCase()}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>

            {/* Live Auto-Updating LeetCode Breakdown Ticket */}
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
                  <p className="font-dossier flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-[#cf1818]">
                    <span>LEETCODE · AUTO-SYNCED</span>
                    {lc.live && (
                      <span className="rounded-xs bg-[#1a7f37]/15 px-1.5 py-0.5 text-[8px] text-[#1a7f37]">
                        LIVE
                      </span>
                    )}
                  </p>
                  <h4 className="font-poster mt-1 text-3xl text-[#171411]">
                    {lc.total} SOLVED
                  </h4>
                  <p className="font-dossier text-[10px] text-[#5a5145]">
                    Trivikram17 · C++ &amp; SQL ·{" "}
                    {lc.badges[0] || "50 Days Badge 2026"}
                  </p>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#171411] text-[#ffd875]">
                  <Trophy className="h-5 w-5" />
                </div>
              </div>

              {/* Easy / Medium / Hard progress bars */}
              <div className="mt-4 space-y-2.5 border-t border-dashed border-[#171411]/25 pt-3.5">
                {[
                  { label: "EASY", count: lc.easy, color: "bg-[#1a7f37]" },
                  { label: "MEDIUM", count: lc.medium, color: "bg-[#b06a00]" },
                  { label: "HARD", count: lc.hard, color: "bg-[#cf1818]" },
                ].map((tier) => (
                  <div key={tier.label}>
                    <div className="flex justify-between font-dossier text-[10px] font-bold text-[#171411]">
                      <span>{tier.label}</span>
                      <span>{tier.count}</span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#171411]/12">
                      <div
                        className={`h-full rounded-full ${tier.color} transition-all duration-700`}
                        style={{
                          width: `${Math.max(
                            3,
                            Math.round((tier.count / maxBar) * 100)
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noreferrer"
                className="font-dossier mt-4 inline-flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.14em] text-[#cf1818] hover:underline"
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
