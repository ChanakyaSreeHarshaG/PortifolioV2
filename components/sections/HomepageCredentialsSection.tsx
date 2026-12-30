"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";

type CredCard = {
  code: string;
  title: string;
  issuer: string;
  date: string;
  kind: "Certification" | "Language qualification";
  accentHex: string;
  artwork: "fabric" | "powerbi" | "oracle" | "nptel" | "ielts";
};

const CREDS: CredCard[] = [
  {
    code: "DP-700",
    title: "Fabric Data Engineer Associate",
    issuer: "Microsoft",
    date: "2026",
    kind: "Certification",
    accentHex: "#1b7f79",
    artwork: "fabric",
  },
  {
    code: "PL-300",
    title: "Power BI Data Analyst Associate",
    issuer: "Microsoft",
    date: "2026",
    kind: "Certification",
    accentHex: "#9b7a22",
    artwork: "powerbi",
  },
  {
    code: "OCI",
    title: "Generative AI Professional",
    issuer: "Oracle Cloud Infrastructure",
    date: "2024",
    kind: "Certification",
    accentHex: "#bf2832",
    artwork: "oracle",
  },
  {
    code: "NPTEL",
    title: "Data Analytics with Python",
    issuer: "NPTEL",
    date: "2024",
    kind: "Certification",
    accentHex: "#274b7a",
    artwork: "nptel",
  },
  {
    code: "IELTS",
    title: "English Language Qualification",
    issuer: "IELTS",
    date: "Band 7.0 / 9.0",
    kind: "Language qualification",
    accentHex: "#6f6a61",
    artwork: "ielts",
  },
];

function CredentialArtwork({ type, color }: { type: CredCard["artwork"]; color: string }) {
  if (type === "ielts") {
    return null;
  }

  if (type === "powerbi") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        fill="none"
        stroke={color}
        strokeWidth="1.2"
        className="pointer-events-none absolute -right-4 -bottom-4 -z-10 h-[72%] opacity-25"
      >
        {Array.from({ length: 10 }, (_, i) => {
          const h = 44 + i * 16;
          return <rect key={i} x={18 + i * 19} y={210 - h} width="12" height={h} rx="1" />;
        })}
      </svg>
    );
  }

  if (type === "nptel") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        fill="none"
        stroke={color}
        strokeWidth="1"
        className="pointer-events-none absolute -top-6 -right-6 -z-10 h-[85%] opacity-25"
      >
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} d={`M${i * 18} 0 Q${110 + i * 4} 110 ${i * 18} 220`} />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <line key={`h-${i}`} x1="0" y1={i * 20} x2="220" y2={i * 20} strokeOpacity="0.45" />
        ))}
      </svg>
    );
  }

  // fabric (teal concentric waves) & oracle (crimson spirograph)
  const ryBase = type === "fabric" ? 28 : 42;
  return (
    <svg
      aria-hidden="true"
      viewBox="-112 -112 224 224"
      stroke={color}
      strokeWidth="0.95"
      fill="none"
      className="pointer-events-none absolute -top-[20%] -right-[12%] -z-10 w-[56%] opacity-30"
    >
      {Array.from({ length: type === "fabric" ? 32 : 40 }, (_, j) => (
        <ellipse
          key={j}
          rx="106"
          ry={ryBase + (type === "fabric" ? (j % 4) * 5 : 0)}
          transform={`rotate(${(type === "fabric" ? 5.6 : 4.5) * j})`}
        />
      ))}
    </svg>
  );
}

export function HomepageCredentialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const cardRef = useRef<HTMLElement>(null);
  const dragStartXRef = useRef<number | null>(null);
  const cred = CREDS[activeIdx];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !cardRef.current || typeof cardRef.current.animate !== "function") {
      return undefined;
    }
    const anim = cardRef.current.animate(
      [
        { opacity: 0.25, transform: "translateY(10px) scale(0.99)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
    return () => anim.cancel();
  }, [activeIdx]);

  const prev = () => setActiveIdx((i) => (i + CREDS.length - 1) % CREDS.length);
  const next = () => setActiveIdx((i) => (i + 1) % CREDS.length);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") return;
    dragStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartXRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(dx) > 48) {
      if (dx < 0) next();
      else prev();
    }
  };

  return (
    <section
      id="cert"
      aria-labelledby="cert-bridge-heading"
      className="bg-[#0a0a0a] px-[clamp(20px,5vw,80px)] py-16 text-[#f2efe6] md:py-24"
    >
      <div
        className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
        onKeyDown={handleKeyDown}
      >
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
            aria-label="Credentials and language qualifications"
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
                    "flex min-h-[54px] w-full items-center gap-3.5 border-t border-white/20 py-3.5 text-left text-[clamp(0.96rem,1.3vw,1.35rem)] leading-[1.2] transition-colors duration-200 cursor-pointer",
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
        </div>

        {/* Right: Double-bordered cream editorial card with subtle issuer artwork + Prev/Next */}
        <div className="lg:col-span-7">
          <article
            ref={cardRef}
            aria-live="polite"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="theme-cream relative isolate flex min-h-[clamp(280px,24vw,410px)] select-none flex-col justify-between gap-6 overflow-hidden border-[7px] border-double border-[#2a2826] bg-[#f3eee3] p-[clamp(24px,3vw,56px)] text-[#171615] touch-pan-y"
          >
            <CredentialArtwork type={cred.artwork} color={cred.accentHex} />

            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#464039] uppercase">
                {cred.issuer} &nbsp;·&nbsp; {cred.kind}
              </p>
              <h3 className="mt-4 max-w-[14ch] font-serif text-[clamp(2rem,3.4vw,3.9rem)] leading-[0.98] font-normal tracking-[-0.045em] text-[#171615]">
                {cred.title}
              </h3>

              {cred.artwork === "ielts" && (
                <p className="mt-6 font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-none font-bold tracking-[-0.05em] text-[#171615]">
                  Band 7.0 <span className="text-[0.5em] font-medium text-[#56534d]">/ 9.0</span>
                </p>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#171615]/20 pt-4 font-mono text-xs font-semibold tracking-[0.09em] text-[#464039] uppercase">
              <span style={{ color: cred.accentHex }}>{cred.code}</span>
              <span>{cred.date}</span>
            </div>
          </article>

          <div className="mt-5 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous credential"
              className="grid h-11 w-11 place-items-center rounded-full border border-[#555] text-[#f2efe6] transition-colors duration-200 hover:border-[#ff6067] hover:text-[#ff6067] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="font-mono text-xs tabular-nums tracking-[0.12em] text-[#aca9a5]">
              0{activeIdx + 1} / 0{CREDS.length}
            </span>
            <button
              type="button"
              onClick={next}
              aria-label="Next credential"
              className="grid h-11 w-11 place-items-center rounded-full border border-[#555] text-[#f2efe6] transition-colors duration-200 hover:border-[#ff6067] hover:text-[#ff6067] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
