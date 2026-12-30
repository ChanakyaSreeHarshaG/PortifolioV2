"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouteTransition } from "@/components/layout/RouteTransitionProvider";

const SIGNAL_STRANDS = Array.from({ length: 27 }, (_, i) => {
  const n = i - 13;
  const d = `M 4 ${105 + n * 2} C 95 ${105 + n * 2} 100 ${4 + n * 3} 210 ${101 + n * 4} S 333 ${173 - n * 8} 476 ${99 + n * 1.8}`;
  return { d, stroke: `hsl(${183 + i}, 85%, 70%)`, delay: i * 32, shift: Math.sin(i * 0.25) * 13 };
});

export function TwoWorldsSection() {
  const { navigateWithWipe } = useRouteTransition();
  const [activeSide, setActiveSide] = useState<"none" | "work" | "ventures">("none");
  const svgRef = useRef<SVGSVGElement>(null);
  const waveAnimsRef = useRef<Animation[]>([]);

  const triggerWaves = () => {
    const svg = svgRef.current;
    if (!svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    waveAnimsRef.current.forEach((a) => a.cancel());
    const paths = Array.from(svg.querySelectorAll<SVGPathElement>("path"));
    waveAnimsRef.current = paths
      .map((pathEl, i) => {
        if (typeof pathEl.animate !== "function") return null;
        return pathEl.animate(
          [
            { transform: "translateY(0)" },
            { transform: `translateY(${SIGNAL_STRANDS[i]?.shift ?? 0}px)` },
            { transform: "translateY(0)" },
          ],
          { duration: 2400, delay: i * 26, easing: "ease-in-out", iterations: 1 }
        );
      })
      .filter((a): a is Animation => a !== null);
  };

  const canHover = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !("IntersectionObserver" in window)) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) triggerWaves();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(svg);

    return () => {
      io.disconnect();
      waveAnimsRef.current.forEach((a) => a.cancel());
      waveAnimsRef.current = [];
    };
  }, []);

  const handlePanelClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    direction: "left" | "right",
    color: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateWithWipe(href, { direction, color });
  };

  // Gentler 50% -> ~55% desktop expansion (1.22fr : 1fr)
  const gridColsClass =
    activeSide === "work"
      ? "md:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)]"
      : activeSide === "ventures"
        ? "md:grid-cols-[minmax(0,1fr)_minmax(0,1.22fr)]"
        : "md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]";

  return (
    <section
      id="two-worlds"
      aria-labelledby="two-worlds-heading"
      className="border-t border-[#242424] bg-[#0a0a0a]"
    >
      <div className="ed-wrap py-10 text-center md:py-12">
        <p className="ed-eyebrow">Choose a path</p>
        <h2
          id="two-worlds-heading"
          className="font-display mt-3 text-[clamp(2.4rem,5.4vw,5.2rem)] leading-[0.95] font-bold tracking-[-0.055em] text-[#f2efe8]"
        >
          Two worlds.{" "}
          <span className="font-serif font-normal italic text-[#f2efe8]">
            One builder.
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-[48ch] text-[0.98rem] leading-[1.58] text-[#b7b6b3] sm:text-[1.06rem]">
          I engineer data systems and build digital ventures. Step into the engineering lab or
          explore SOZO and SOZO Connects.
        </p>
      </div>

      {/* Expanding Split Panels (gentle 55/45 expansion over 450ms ease-out; disabled on touch) */}
      <div
        className={`grid grid-cols-1 transition-[grid-template-columns] duration-[450ms] ease-out ${gridColsClass}`}
        onPointerLeave={() => setActiveSide("none")}
      >
        {/* Left Panel: Work / Engineering */}
        <Link
          href="/work"
          onClick={(e) => handlePanelClick(e, "/work", "left", "#112932")}
          onPointerEnter={() => {
            if (canHover()) {
              setActiveSide("work");
              triggerWaves();
            }
          }}
          onFocus={() => {
            setActiveSide("work");
            triggerWaves();
          }}
          onBlur={() => setActiveSide("none")}
          className="group relative isolate flex min-h-[380px] flex-col justify-between overflow-hidden bg-[radial-gradient(ellipse_at_45%_60%,#0d2732,#080c11_74%)] p-[clamp(28px,3.6vw,64px)] text-[#ebf7ff] focus-visible:outline-offset-[-6px] md:min-h-[58svh] md:max-h-[600px]"
        >
          {/* Restrained highlight sweeping gently across wave panel on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-0 bg-[linear-gradient(110deg,transparent_25%,rgba(147,233,250,0.09)_50%,transparent_75%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
          />
          <div className="relative z-10">
            <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[#93e9fa] uppercase">
              Projects
            </span>
            <h3 className="font-display mt-2 text-[clamp(2.4rem,4.6vw,4.9rem)] leading-[0.98] font-bold tracking-[-0.06em]">
              Engineering
            </h3>
          </div>

          <div
            aria-hidden="true"
            className={`relative my-4 grid h-[175px] place-items-center transition-transform duration-500 ease-out md:h-[26vh] md:max-h-[290px] ${
              activeSide === "work" ? "scale-[1.05]" : "group-hover:scale-[1.04]"
            }`}
          >
            <svg
              ref={svgRef}
              viewBox="0 0 480 210"
              className="h-full w-full"
              aria-hidden="true"
            >
              {SIGNAL_STRANDS.map((strand, idx) => (
                <path
                  key={idx}
                  d={strand.d}
                  fill="none"
                  stroke={strand.stroke}
                  strokeOpacity={activeSide === "work" ? 0.85 : 0.66}
                  strokeWidth={activeSide === "work" ? 1.25 : 1.1}
                  className="transition-[stroke-opacity,stroke-width] duration-300"
                />
              ))}
            </svg>
          </div>

          <div className="relative z-10 flex items-center justify-between text-[clamp(0.95rem,1.25vw,1.35rem)] font-medium">
            <span>Explore the data lab</span>
            <span className="grid h-12 w-12 place-items-center rounded-full border border-[#ebf7ff]/70 text-xl transition-transform duration-300 ease-out group-hover:translate-x-[5px] group-focus-visible:translate-x-[5px]">
              ↗
            </span>
          </div>
        </Link>

        {/* Right Panel: Ventures / Entrepreneurship */}
        <Link
          href="/ventures"
          onClick={(e) => handlePanelClick(e, "/ventures", "right", "#ac2431")}
          onPointerEnter={() => {
            if (canHover()) setActiveSide("ventures");
          }}
          onFocus={() => setActiveSide("ventures")}
          onBlur={() => setActiveSide("none")}
          className="theme-cream group relative isolate flex min-h-[380px] flex-col justify-between overflow-hidden bg-[#f1eee5] p-[clamp(28px,3.6vw,64px)] text-[#181713] focus-visible:outline-offset-[-6px] md:min-h-[58svh] md:max-h-[600px]"
        >
          <div className="relative z-10">
            <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[#56534d] uppercase">
              Entrepreneurship
            </span>
            <h3 className="mt-2 font-serif text-[clamp(2.5rem,4.6vw,4.9rem)] leading-[0.98] font-normal tracking-[-0.06em]">
              Ventures
            </h3>
          </div>

          {/* Fanned editorial cards with subtle depth/rotation */}
          <div
            aria-hidden="true"
            className={`relative my-4 grid h-[175px] place-items-center transition-transform duration-500 ease-out md:h-[26vh] md:max-h-[290px] ${
              activeSide === "ventures" ? "scale-[1.05]" : "group-hover:scale-[1.04]"
            }`}
          >
            <div
              className={`absolute h-[79%] w-[54%] max-w-[265px] rounded-[5px] bg-[#b2aba0] shadow-[0_10px_26px_rgba(33,29,22,0.16)] transition-transform duration-500 ease-out ${
                activeSide === "ventures"
                  ? "translate-x-[-28%] translate-y-[2%] -rotate-[17deg]"
                  : "translate-x-[-16%] translate-y-[1%] -rotate-[13deg] group-hover:translate-x-[-28%] group-hover:-rotate-[17deg]"
              }`}
            />
            <div
              className={`absolute h-[79%] w-[54%] max-w-[265px] rounded-[5px] bg-[#be322b] shadow-[0_10px_26px_rgba(33,29,22,0.18)] transition-transform duration-500 ease-out ${
                activeSide === "ventures"
                  ? "translate-x-[28%] translate-y-[2%] rotate-[17deg]"
                  : "translate-x-[16%] translate-y-[1%] rotate-[13deg] group-hover:translate-x-[28%] group-hover:rotate-[17deg]"
              }`}
            />
            <div className="absolute grid h-[79%] w-[54%] max-w-[265px] -rotate-[3deg] place-items-center rounded-[5px] bg-[#191816] font-serif text-[clamp(2rem,4.5vw,4.8rem)] tracking-[-0.06em] text-white shadow-[0_14px_32px_rgba(33,29,22,0.24)] transition-transform duration-500 ease-out group-hover:-translate-y-1">
              SOZO
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between gap-4 text-[clamp(0.95rem,1.25vw,1.35rem)] font-medium">
            <span className="flex flex-col">
              <span>SOZO Connects · In development</span>
              <span className="text-xs font-normal text-[#56534d]">+ SOZO digital studio</span>
            </span>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#181713]/70 text-xl transition-transform duration-300 ease-out group-hover:translate-x-[5px] group-focus-visible:translate-x-[5px]">
              ↗
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
