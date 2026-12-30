"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

type Milestone = {
  railLabel: string;
  meta: string;
  org: string;
  role: string;
  body: string;
};

const MILESTONES: Milestone[] = [
  {
    railLabel: "2021–25",
    meta: "2021–25 · Telangana",
    org: "Malla Reddy University",
    role: "B.Tech in Computer Science and Engineering",
    body: "I studied algorithms, database management, operating systems, and computer networks — graduating in 2025 with a CGPA of 7.79/10.",
  },
  {
    railLabel: "2025",
    meta: "Apr–Jul 2025 · Hyderabad",
    org: "Automotive Robotics India",
    role: "Software Developer Intern",
    body: "I built and tested a wildlife detection pipeline using Python, TensorFlow, and NNCase under the memory and compute limits of embedded hardware.",
  },
  {
    railLabel: "2026",
    meta: "2026 · Independent",
    org: "Building products & systems",
    role: "SOZO and SOZO Connects",
    body: "SOZO is our digital studio for web, app, and UI/UX work. I’m also developing SOZO Connects, my flagship product to simplify financial statement review and accounting workflows.",
  },
];

export function HomepageJourneySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const chapterRef = useRef<HTMLElement>(null);
  const manualOverrideRef = useRef(false);

  // Advance milestone naturally with scroll; reset manual override once section leaves view
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const el = sectionRef.current;
        if (!el || motionQuery.matches) return;
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) {
          manualOverrideRef.current = false;
          return;
        }
        if (manualOverrideRef.current) return;
        const next = r.top > window.innerHeight * 0.34 ? 0 : r.top > window.innerHeight * 0.12 ? 1 : 2;
        setActiveIdx((prev) => (prev === next ? prev : next));
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Subtle transition on milestone switch
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !chapterRef.current || typeof chapterRef.current.animate !== "function") {
      return undefined;
    }
    const anim = chapterRef.current.animate(
      [
        { opacity: 0.25, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 380, easing: "ease-out" }
    );
    return () => anim.cancel();
  }, [activeIdx]);

  const selectMilestone = (idx: number) => {
    manualOverrideRef.current = true;
    setActiveIdx(idx);
  };

  const current = MILESTONES[activeIdx];
  const progressWidth = `${activeIdx * 50}%`;

  return (
    <section
      id="journey"
      ref={sectionRef}
      data-theme-chapter="cream"
      aria-labelledby="journey-bridge-heading"
      className="theme-cream bg-[#f2efe6] px-[clamp(20px,5vw,80px)] py-16 text-[#171715] md:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#524e48] uppercase">
          02 &nbsp;/&nbsp; Experience &amp; education
        </p>
        <h2
          id="journey-bridge-heading"
          className="font-display mt-3 text-[clamp(2.8rem,5.8vw,6rem)] leading-[0.95] font-bold tracking-[-0.06em]"
        >
          The{" "}
          <span className="font-serif font-normal italic text-[#b52231]">journey.</span>
        </h2>

        {/* Interactive 3-stop horizontal timeline rail */}
        <div
          role="group"
          aria-label="Career milestones"
          className="relative my-10 grid grid-cols-3 md:my-12"
        >
          {/* Track base */}
          <div
            aria-hidden="true"
            className="absolute right-0 bottom-[8px] left-0 h-[2px] bg-[#c9c3b8]"
          />
          {/* Progress fill */}
          <div
            aria-hidden="true"
            style={{ width: progressWidth }}
            className="absolute bottom-[8px] left-0 h-[2px] bg-[#b52231] transition-[width] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
          />

          {MILESTONES.map((m, idx) => {
            const active = idx === activeIdx;
            const alignClass =
              idx === 0 ? "text-left" : idx === 1 ? "text-center" : "text-right";
            const dotPosClass =
              idx === 0
                ? "left-0"
                : idx === 1
                  ? "left-1/2 -translate-x-1/2"
                  : "right-0";
            return (
              <button
                key={m.railLabel}
                type="button"
                aria-pressed={active}
                onClick={() => selectMilestone(idx)}
                className={[
                  "font-display relative pb-7 text-[clamp(1.25rem,3.3vw,4.2rem)] font-bold tracking-[-0.055em] transition-colors cursor-pointer",
                  alignClass,
                  active ? "text-[#b52231]" : "text-[#171715] hover:text-[#b52231]",
                ].join(" ")}
              >
                {m.railLabel}
                <span
                  aria-hidden="true"
                  className={[
                    "absolute bottom-[3px] z-10 h-3 w-3 rounded-full bg-current transition-shadow",
                    dotPosClass,
                    active ? "shadow-[0_0_0_6px_rgba(181,34,49,0.18)]" : "",
                  ].join(" ")}
                />
              </button>
            );
          })}
        </div>

        {/* One milestone visible at a time — fixed min-height prevents layout jump */}
        <article
          ref={chapterRef}
          aria-live="polite"
          className="grid min-h-[225px] grid-cols-1 items-start gap-6 py-2 md:min-h-[178px] md:grid-cols-12 md:gap-10"
        >
          <div className="md:col-span-5">
            <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#524e48] uppercase">
              {current.meta}
            </p>
            <h3 className="font-display mt-3 text-[clamp(1.85rem,3vw,3.3rem)] leading-[1.02] font-bold tracking-[-0.045em] text-[#171715]">
              {current.org}
            </h3>
          </div>

          <div className="md:col-span-7">
            <p className="font-display text-[1.15rem] font-bold text-[#b52231] sm:text-[1.3rem]">
              {current.role}
            </p>
            <p className="mt-3 max-w-[52ch] text-[clamp(0.98rem,1.2vw,1.18rem)] leading-[1.6] text-[#4c4842]">
              {current.body}
            </p>
          </div>
        </article>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#171715]/20 pt-5">
          <div className="flex flex-wrap items-center gap-5">
            {activeIdx > 0 && (
              <button
                type="button"
                onClick={() => selectMilestone(activeIdx - 1)}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#524e48] transition-colors hover:text-[#b52231] cursor-pointer"
              >
                <span aria-hidden="true">←</span>
                <span>Previous</span>
              </button>
            )}
            <Link
              href="/about"
              className={[
                "inline-flex min-h-[44px] items-center gap-2 pb-1 text-sm font-semibold transition-colors",
                activeIdx === MILESTONES.length - 1
                  ? "border-b-2 border-[#b52231] text-[#b52231] hover:text-[#171715] hover:border-[#171715]"
                  : "border-b border-[#171715] text-[#171715] hover:border-[#b52231] hover:text-[#b52231]",
              ].join(" ")}
            >
              <span>Explore my full journey</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {activeIdx < MILESTONES.length - 1 ? (
            <button
              type="button"
              onClick={() => selectMilestone(activeIdx + 1)}
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#171715] transition-colors hover:text-[#b52231] cursor-pointer"
            >
              <span>Next milestone</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <span className="font-mono text-xs tracking-[0.08em] text-[#524e48] uppercase">
              03 / 03 · Latest
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
