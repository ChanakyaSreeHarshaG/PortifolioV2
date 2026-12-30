"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";

type CredCard = {
  code: string;
  title: string;
  issuer: string;
  date: string;
  kind: "Certification" | "Language qualification";
};

const CREDS: CredCard[] = [
  {
    code: "DP-700",
    title: "Fabric Data Engineer Associate",
    issuer: "Microsoft",
    date: "2026",
    kind: "Certification",
  },
  {
    code: "PL-300",
    title: "Power BI Data Analyst Associate",
    issuer: "Microsoft",
    date: "2026",
    kind: "Certification",
  },
  {
    code: "OCI",
    title: "Generative AI Professional",
    issuer: "Oracle Cloud Infrastructure",
    date: "2024",
    kind: "Certification",
  },
  {
    code: "NPTEL",
    title: "Data Analytics with Python",
    issuer: "NPTEL",
    date: "2024",
    kind: "Certification",
  },
  {
    code: "IELTS",
    title: "English Language Qualification",
    issuer: "IELTS",
    date: "Band 7.0 / 9.0",
    kind: "Language qualification",
  },
];

export function HomepageCredentialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const cardRef = useRef<HTMLElement>(null);
  const cred = CREDS[activeIdx];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !cardRef.current || typeof cardRef.current.animate !== "function") {
      return undefined;
    }
    const anim = cardRef.current.animate(
      [
        { opacity: 0.25, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 360, easing: "ease-out" }
    );
    return () => anim.cancel();
  }, [activeIdx]);

  return (
    <section
      id="cert"
      aria-labelledby="cert-bridge-heading"
      className="bg-[#0a0a0a] px-[clamp(20px,5vw,80px)] py-16 text-[#f2efe6] md:py-24"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Qualification selector */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#aca9a5] uppercase">
            03 &nbsp;/&nbsp; Credentials &amp; language
          </p>
          <h2
            id="cert-bridge-heading"
            className="font-display mt-3 text-[clamp(2.8rem,5.4vw,5.4rem)] leading-[0.95] font-bold tracking-[-0.06em]"
          >
            What I’ve{" "}
            <span className="font-serif font-normal italic text-[#ff6067]">earned.</span>
          </h2>

          <div
            role="group"
            aria-label="Verified qualifications"
            className="mt-8 border-b border-white/20"
          >
            {CREDS.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveIdx(idx)}
                  className={[
                    "flex min-h-[54px] w-full items-center gap-3.5 border-t border-white/20 py-3.5 text-left text-[clamp(0.96rem,1.3vw,1.35rem)] leading-[1.2] transition-colors cursor-pointer",
                    active ? "text-[#ff6067]" : "text-[#e9e4da] hover:text-[#ff6067]",
                  ].join(" ")}
                >
                  <span className="min-w-[62px] font-mono text-xs uppercase text-[#aca9a5]">
                    {item.code}
                  </span>
                  <span className="font-display font-semibold tracking-[-0.02em]">
                    {item.title}
                  </span>
                  <span aria-hidden="true" className="ml-auto shrink-0">
                    {active ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4 text-[#9c9993]" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-xs text-[#9b9892]">
            Verified qualification summaries — no fabricated certificate scans, IDs, or issuer
            seals.
          </p>
        </div>

        {/* Right: Double-bordered cream typographic card + Prev/Next controls */}
        <div className="lg:col-span-7">
          <article
            ref={cardRef}
            aria-live="polite"
            className="theme-cream relative isolate flex min-h-[clamp(280px,24vw,410px)] flex-col justify-between gap-6 overflow-hidden border-[7px] border-double border-[#2a2826] bg-[#f3eee3] p-[clamp(24px,3vw,56px)] text-[#171615]"
          >
            <svg
              aria-hidden="true"
              viewBox="-112 -112 224 224"
              stroke="#bf2832"
              strokeWidth="0.9"
              fill="none"
              className="pointer-events-none absolute -top-[22%] -right-[13%] -z-10 w-[56%] opacity-30"
            >
              {Array.from({ length: 40 }, (_, j) => (
                <ellipse
                  key={j}
                  rx="108"
                  ry={29 + activeIdx * 8}
                  transform={`rotate(${4.5 * j})`}
                />
              ))}
            </svg>

            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#464039] uppercase">
                {cred.issuer} &nbsp;·&nbsp; {cred.kind}
              </p>
              <h3 className="mt-4 max-w-[14ch] font-serif text-[clamp(2rem,3.4vw,3.9rem)] leading-[0.98] font-normal tracking-[-0.045em] text-[#171615]">
                {cred.title}
              </h3>
            </div>

            <div className="flex items-center justify-between border-t border-[#171615]/20 pt-4 font-mono text-xs font-semibold tracking-[0.09em] text-[#464039] uppercase">
              <span className="text-[#a3212b]">{cred.code}</span>
              <span>{cred.date}</span>
            </div>
          </article>

          <div className="mt-5 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => setActiveIdx((i) => (i + CREDS.length - 1) % CREDS.length)}
              aria-label="Previous credential"
              className="grid h-11 w-11 place-items-center rounded-full border border-[#555] text-[#f2efe6] transition-colors hover:border-[#ff6067] hover:text-[#ff6067] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="font-mono text-xs tabular-nums tracking-[0.12em] text-[#aca9a5]">
              0{activeIdx + 1} / 0{CREDS.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveIdx((i) => (i + 1) % CREDS.length)}
              aria-label="Next credential"
              className="grid h-11 w-11 place-items-center rounded-full border border-[#555] text-[#f2efe6] transition-colors hover:border-[#ff6067] hover:text-[#ff6067] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
