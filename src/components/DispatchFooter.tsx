"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { PROFILE } from "@/data/dossier";
import { PushPin, RedStamp, Tape } from "./PaperArtifacts";

export function DispatchFooter() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sentHint, setSentHint] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      confetti({
        particleCount: 38,
        spread: 60,
        origin: { y: 0.78 },
        colors: ["#cf1818", "#ebe4d3", "#ea2b24"],
      });
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const buildPayload = () => {
    const subject = `Dispatch from ${senderName.trim() || "Portfolio Visitor"} — TVK-2027`;
    const body = [
      message.trim() || "Hi Trivikram, I saw your portfolio and would love to connect.",
      "",
      `From: ${senderName.trim() || "—"}`,
      senderEmail.trim() ? `Reply-to: ${senderEmail.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return { subject, body };
  };

  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { subject, body } = buildPayload();
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSentHint(
      "Draft opened in your mail app — or use Gmail Web / Copy below."
    );
    confetti({
      particleCount: 32,
      spread: 55,
      origin: { y: 0.75 },
      colors: ["#cf1818", "#ebe4d3", "#ea2b24"],
    });
  };

  const handleGmailCompose = () => {
    const { subject, body } = buildPayload();
    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSentHint("Opened pre-filled draft in Gmail Web.");
  };

  const handleCopyDispatch = async () => {
    const { subject, body } = buildPayload();
    try {
      await navigator.clipboard.writeText(`To: ${PROFILE.email}\nSubject: ${subject}\n\n${body}`);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2400);
    } catch {
      setSentHint("Copy failed — please copy the email address below.");
    }
  };

  return (
    <footer
      id="dispatch"
      className="desk-mat relative w-full overflow-hidden border-t border-white/10 pt-20 pb-12 sm:pt-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="paper-sheet relative rounded-xs p-7 sm:p-11">
          <PushPin className="-top-2.5 left-1/2 -translate-x-1/2" />
          <Tape className="-top-3 left-8 -rotate-6" />
          <Tape className="-top-3 right-10 rotate-4" variant="duct" />

          <div className="text-center">
            <RedStamp className="-rotate-1">CHAPTER 06 · OPEN CHANNEL</RedStamp>
            <h2 className="font-poster mt-4 text-4xl leading-[0.94] tracking-tight text-[#171411] sm:text-6xl">
              GOT A HARD PROBLEM
              <br />
              FOR <span className="text-[#cf1818]">2027</span>?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#3b342c]">
              Send a quick dispatch below for{" "}
              <strong>2027 AI / ML &amp; GenAI internships</strong>, hackathon
              teams, or open-source collabs.
            </p>
          </div>

          {/* Working Dispatch Form */}
          <form
            onSubmit={handleDispatchSubmit}
            className="mx-auto mt-7 max-w-2xl space-y-3.5 text-left"
          >
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className="font-dossier text-[9.5px] font-bold tracking-[0.18em] text-[#5a5145]">
                  YOUR NAME
                </span>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Alex / Recruiter"
                  className="mt-1 w-full rounded-xs border border-[#171411]/30 bg-white/75 px-3 py-2 text-sm text-[#171411] placeholder:text-[#8f8474] focus:border-[#cf1818] focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="font-dossier text-[9.5px] font-bold tracking-[0.18em] text-[#5a5145]">
                  YOUR EMAIL
                </span>
                <input
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1 w-full rounded-xs border border-[#171411]/30 bg-white/75 px-3 py-2 text-sm text-[#171411] placeholder:text-[#8f8474] focus:border-[#cf1818] focus:outline-none"
                />
              </label>
            </div>

            <label className="block">
              <span className="font-dossier text-[9.5px] font-bold tracking-[0.18em] text-[#5a5145]">
                MESSAGE / DISPATCH
              </span>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, team, or problem you're working on…"
                className="mt-1 w-full resize-none rounded-xs border border-[#171411]/30 bg-white/75 px-3 py-2 text-sm text-[#171411] placeholder:text-[#8f8474] focus:border-[#cf1818] focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="submit"
                className="font-dossier inline-flex items-center gap-1.5 rounded-xs bg-[#cf1818] px-5 py-2.5 text-[11px] font-bold tracking-[0.14em] text-white shadow-[0_10px_24px_rgba(207,24,24,0.3)] transition-colors hover:bg-[#a61212]"
              >
                <Send className="h-3.5 w-3.5" />
                OPEN MAIL APP
              </button>
              <button
                type="button"
                onClick={handleGmailCompose}
                className="font-dossier inline-flex items-center gap-1.5 rounded-xs bg-[#171411] px-4 py-2.5 text-[11px] font-bold tracking-[0.12em] text-[#ebe4d3] transition-colors hover:bg-[#312b25]"
              >
                <Mail className="h-3.5 w-3.5" />
                GMAIL WEB ↗
              </button>
              <button
                type="button"
                onClick={handleCopyDispatch}
                className="font-dossier inline-flex items-center gap-1.5 rounded-xs border border-[#171411]/35 bg-white/70 px-4 py-2.5 text-[11px] font-bold tracking-[0.12em] text-[#171411] transition-colors hover:bg-[#171411] hover:text-[#ebe4d3]"
              >
                {copiedMsg ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#1a7f37]" />
                    COPIED DRAFT
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    COPY DRAFT
                  </>
                )}
              </button>
            </div>

            {sentHint && (
              <p className="font-dossier text-center text-[10.5px] font-semibold text-[#1a7f37]">
                {sentHint}
              </p>
            )}
          </form>

          {/* Direct email copy & social links */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-dashed border-[#171411]/30 pt-5 font-dossier text-[11px] font-bold tracking-[0.12em] text-[#171411]">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 hover:text-[#cf1818]"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#1a7f37]" /> COPIED EMAIL
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> {PROFILE.email}
                </>
              )}
            </button>
            <span className="text-[#9e927f]">·</span>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#cf1818] hover:underline"
            >
              RESUME PDF <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#cf1818]"
            >
              GITHUB <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#cf1818]"
            >
              LINKEDIN <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#cf1818]"
            >
              LEETCODE <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 font-dossier text-[10px] tracking-[0.18em] text-[#7c7369] sm:flex-row">
          <span>CASE FILE: {PROFILE.caseId} · CLOSED UNTIL NEXT BUILD</span>
          <span>TRIVIKRAM KALAGI · BENGALURU · 2026</span>
        </div>
      </div>
    </footer>
  );
}
