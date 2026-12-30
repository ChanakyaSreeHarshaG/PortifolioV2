"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Pause, Play, Plus } from "lucide-react";

type EcosystemCat = {
  id: string;
  num: string;
  name: string;
  nodes: string[];
  example: string;
  linkLabel: string;
  href: string;
};

const CATEGORIES: EcosystemCat[] = [
  {
    id: "data-eng",
    num: "01",
    name: "Data engineering",
    nodes: ["Kafka", "PostgreSQL", "ETL", "Databricks", "Medallion", "SQL Server"],
    example:
      "In WeatherStream and DineDash, I build Python and Kafka ingestion pipelines with Medallion transformations and SQL validation.",
    linkLabel: "WeatherStream",
    href: "/work/weatherstream",
  },
  {
    id: "analytics",
    num: "02",
    name: "Analytics & BI",
    nodes: ["Power BI", "SQL", "DAX", "Power Query", "Data modeling", "T-SQL"],
    example:
      "I use structured data models and DAX measures to turn financial records into reports that make trends clear to compare.",
    linkLabel: "Explore analytics projects",
    href: "/work",
  },
  {
    id: "dev-apis",
    num: "03",
    name: "Development & APIs",
    nodes: ["Python", "REST APIs", "Git", "GitHub", "Docker"],
    example:
      "I use Python to collect API data and Docker to run Kafka locally. I’m also building SOZO Connects for structured statement processing.",
    linkLabel: "SOZO Connects",
    href: "/ventures/sozo-connects",
  },
  {
    id: "cloud",
    num: "04",
    name: "Cloud fundamentals",
    nodes: ["OCI", "Azure", "Microsoft Fabric"],
    example:
      "My cloud foundations span Oracle Cloud Infrastructure and Microsoft’s Fabric data platform.",
    linkLabel: "See credentials",
    href: "#cert",
  },
  {
    id: "ml-edge",
    num: "05",
    name: "ML & Edge AI",
    nodes: ["TensorFlow", "NNCase", "NLP", "LSTM", "Embedded AI"],
    example:
      "At Automotive Robotics India, I worked on wildlife detection under the memory and compute limits of embedded hardware.",
    linkLabel: "Explore my internship",
    href: "/about",
  },
];

// Minimal crisp monochrome geometric glyphs (100% self-contained, zero external CDNs)
const MARQUEE_ITEMS: { label: string; glyph: React.ReactNode }[] = [
  {
    label: "Python",
    glyph: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="currentColor" aria-hidden="true">
        <path d="M12 2c-2.8 0-4.5 1.2-4.5 3.6v2.2h4.7v1H5.8C3.5 8.8 2 10.6 2 13s1.3 4.2 3.6 4.2H7v-2.4c0-2.1 1.7-3.8 3.9-3.8h4.5c1.5 0 2.6-1.1 2.6-2.5V5.6C18 3.2 15.8 2 12 2zm-2 2.2a1 1 0 110 2 1 1 0 010-2zM18.4 6.8H17v2.4c0 2.1-1.7 3.8-3.9 3.8H8.6c-1.5 0-2.6 1.1-2.6 2.5v2.9C6 20.8 8.2 22 12 22c2.8 0 4.5-1.2 4.5-3.6v-2.2h-4.7v-1h6.4c2.3 0 3.8-1.8 3.8-4.2s-1.3-4.2-3.6-4.2zm-4.4 13a1 1 0 110-2 1 1 0 010 2z" />
      </svg>
    ),
  },
  {
    label: "SQL",
    glyph: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
        <path d="M4.5 5.5v13c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-13" />
        <path d="M4.5 12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8" />
      </svg>
    ),
  },
  {
    label: "Kafka",
    glyph: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="8" cy="12" r="2.6" />
        <circle cx="17" cy="6" r="2.2" />
        <circle cx="17" cy="18" r="2.2" />
        <path d="M10.2 10.6l4.9-3.4M10.2 13.4l4.9 3.4M8 5v4.4M8 14.6V19" />
      </svg>
    ),
  },
  {
    label: "Docker",
    glyph: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="currentColor" aria-hidden="true">
        <path d="M4 11h3v3H4v-3zm4 0h3v3H8v-3zm4 0h3v3h-3v-3zm-4-4h3v3H8V7zm4 0h3v3h-3V7zm7.5 4.2c-.8-.5-1.9-.6-2.8-.3-.2-1.1-.8-2-1.6-2.6l-.5-.4-.4.6c-.4.7-.6 1.7-.4 2.5-.4.2-1 .5-1.8.5H2.4c-.3 1.5-.1 3 .6 4.2.9 1.6 2.4 2.6 4.6 3.1 1 .2 2.2.3 3.4.2 3.3-.2 6.2-1.7 7.9-4.5.7 0 1.6-.1 2.2-.8.3-.3.5-.7.6-1.1l.1-.5-.5-.2c-.6-.2-1.2-.4-1.8-.7z" />
      </svg>
    ),
  },
  {
    label: "PostgreSQL",
    glyph: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M6.5 9.5C6.5 5.9 9 3.5 12 3.5s5.5 2.4 5.5 6c0 4-1.5 6.8-3.8 7.5-.7.2-1.2.8-1.2 1.5V20c0 .8-.7 1.5-1.5 1.5s-1.5-.7-1.5-1.5v-3.5" />
        <path d="M17.5 9.5c1.7 0 3 1.3 3 3s-1.1 2.8-2.6 3M6.5 9.5c-1.7 0-3 1.3-3 3 0 1.6 1 2.8 2.6 3" />
        <circle cx="10.2" cy="9.5" r="0.8" fill="currentColor" />
        <circle cx="13.8" cy="9.5" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Power BI",
    glyph: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="currentColor" aria-hidden="true">
        <rect x="4" y="13" width="4" height="8" rx="1" />
        <rect x="10" y="9" width="4" height="12" rx="1" />
        <rect x="16" y="4" width="4" height="17" rx="1" />
      </svg>
    ),
  },
  {
    label: "Databricks",
    glyph: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l8 4.5-8 4.5-8-4.5L12 3z" />
        <path d="M4 12l8 4.5 8-4.5" />
        <path d="M4 16.5L12 21l8-4.5" />
      </svg>
    ),
  },
  {
    label: "TensorFlow",
    glyph: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="currentColor" aria-hidden="true">
        <path d="M12 2L4 6.6v4.6l5-2.9v12.2l3 1.7V2zm1.5 1.8v18.4l3-1.7V13l2.5 1.4v-3.5L16.5 9.5V7.1l4.5 2.6V6.6L13.5 3.8z" />
      </svg>
    ),
  },
  {
    label: "Git",
    glyph: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 2.5L21.5 12 12 21.5 2.5 12 12 2.5z" />
        <circle cx="12" cy="8.5" r="1.4" fill="currentColor" />
        <circle cx="12" cy="15.5" r="1.4" fill="currentColor" />
        <circle cx="15.5" cy="12" r="1.4" fill="currentColor" />
        <path d="M12 9.9v4.2M13 9.5l1.6 1.6" />
      </svg>
    ),
  },
];

export function HomepageEcosystemSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [marqueeVisible, setMarqueeVisible] = useState(true);

  const marqueeRef = useRef<HTMLDivElement>(null);
  const networkRef = useRef<SVGSVGElement>(null);
  const exampleRef = useRef<HTMLElement>(null);
  const cat = CATEGORIES[activeIdx];

  // Pause marquee animation automatically when off-screen to save GPU/CPU
  useEffect(() => {
    const el = marqueeRef.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setMarqueeVisible(entry.isIntersecting);
        }
      },
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Subtle fade/slide on category change (respects prefers-reduced-motion)
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return undefined;
    const anims: Animation[] = [];
    if (networkRef.current && typeof networkRef.current.animate === "function") {
      anims.push(
        networkRef.current.animate(
          [
            { opacity: 0.28, transform: "translateY(10px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 360, easing: "ease-out" }
        )
      );
    }
    if (exampleRef.current && typeof exampleRef.current.animate === "function") {
      anims.push(
        exampleRef.current.animate(
          [
            { opacity: 0.28, transform: "translateY(10px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 360, easing: "ease-out" }
        )
      );
    }
    return () => anims.forEach((a) => a.cancel());
  }, [activeIdx]);

  // Compute balanced left/right spoke coordinates matching Homepage-Bridge.html
  const nodeLayout = cat.nodes.map((label, j) => {
    const right = j % 2 === 1;
    const x = right ? 401 : 79;
    const sideCount = Math.floor((cat.nodes.length + (right ? 0 : 1)) / 2);
    const y = 150 + (Math.floor(j / 2) - (sideCount - 1) / 2) * 96;
    const pathD = `M240 150 Q${right ? 323 : 157} ${y} ${x} ${y}`;
    return { label, x, y, pathD };
  });

  const stripPaused = paused || focusPaused || !marqueeVisible;

  return (
    <div id="tech" className="border-t border-[#262626] bg-[#0a0a0a] text-[#f2efe6]">
      <section
        aria-labelledby="tech-heading"
        className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-[clamp(20px,5vw,80px)] py-16 lg:grid-cols-12 lg:gap-14 lg:py-24"
      >
        {/* Left column: Title + 5 selectable capability rows */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#aca9a5] uppercase">
            01 &nbsp;/&nbsp; Capabilities
          </p>
          <h2
            id="tech-heading"
            className="font-display mt-3 text-[clamp(2.8rem,5.4vw,5.4rem)] leading-[0.95] font-bold tracking-[-0.06em]"
          >
            Technical
            <br />
            <span className="font-serif font-normal italic text-[#ff6067]">
              ecosystem.
            </span>
          </h2>

          <div
            role="group"
            aria-label="Technical areas"
            className="mt-8 border-b border-white/20"
          >
            {CATEGORIES.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveIdx(idx)}
                  className={[
                    "flex min-h-[54px] w-full items-center gap-4 border-t border-white/20 py-3.5 text-left text-[clamp(1.1rem,1.65vw,1.75rem)] leading-[1.2] tracking-[-0.035em] transition-colors cursor-pointer",
                    active ? "text-[#ff6067]" : "text-[#e9e4da] hover:text-[#ff6067]",
                  ].join(" ")}
                >
                  <span className="min-w-[30px] font-mono text-xs text-[#aca9a5]">
                    {item.num}
                  </span>
                  <span className="font-display font-semibold">{item.name}</span>
                  <span aria-hidden="true" className="ml-auto">
                    {active ? (
                      <ArrowUpRight className="h-5 w-5" />
                    ) : (
                      <Plus className="h-5 w-5 text-[#9c9993]" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right column: Animated SVG network + practical example */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden bg-[radial-gradient(ellipse,rgba(90,19,22,0.2),transparent_70%),radial-gradient(rgba(255,255,255,0.1)_0.7px,transparent_0.9px)] [background-size:100%_100%,16px_16px] p-2 sm:p-4">
            <svg
              ref={networkRef}
              key={cat.id}
              viewBox="0 0 480 300"
              role="img"
              aria-label={`${cat.name} technology network: ${cat.nodes.join(", ")}`}
              className="block w-full"
            >
              <g textAnchor="middle" fill="#f2efe6" fontSize="15" fontWeight="500">
                {nodeLayout.map((n) => (
                  <path
                    key={`line-${n.label}`}
                    d={n.pathD}
                    fill="none"
                    stroke="#fb4953"
                    strokeWidth="1.25"
                    strokeDasharray="5 8"
                    className="ed-net-flow"
                  />
                ))}
                {nodeLayout.map((n) => (
                  <g key={`node-${n.label}`}>
                    <rect
                      x={n.x - 74}
                      y={n.y - 23}
                      width="148"
                      height="46"
                      rx="5"
                      fill="#181819"
                      stroke="#555"
                    />
                    <text x={n.x} y={n.y + 5}>
                      {n.label}
                    </text>
                  </g>
                ))}
                <circle cx="240" cy="150" r="62" fill="#291215" stroke="#7e252b" />
                <circle cx="240" cy="150" r="48" fill="#121010" stroke="#ff545a" />
                <text x="240" y="158" fontSize="24" fontWeight="700" letterSpacing="-1">
                  CSH.
                </text>
              </g>
            </svg>
          </div>

          <p className="sr-only">
            Selected category: {cat.name}. Technologies: {cat.nodes.join(", ")}.
          </p>

          <article
            ref={exampleRef}
            aria-live="polite"
            className="mt-4 min-h-[126px] border-t border-white/20 pt-5"
          >
            <p className="max-w-[56ch] text-[clamp(0.98rem,1.2vw,1.18rem)] leading-[1.6] text-[#bbb9b6]">
              {cat.example}
            </p>
            <div className="mt-3">
              {cat.href.startsWith("#") ? (
                <a
                  href={cat.href}
                  className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-[#ff6067] transition-colors hover:underline"
                >
                  <span>{cat.linkLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href={cat.href}
                  className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-[#ff6067] transition-colors hover:underline"
                >
                  <span>{cat.linkLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </article>
        </div>
      </section>

      {/* Monochrome technology marquee strip (~40s cycle, pauses on hover/focus/offscreen, accessible control) */}
      <div
        ref={marqueeRef}
        className={`ed-marquee-strip flex items-center border-y border-[#303030] bg-[#131313] text-[#c0bdb8] ${
          stripPaused ? "is-paused" : ""
        }`}
        onFocus={() => setFocusPaused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setFocusPaused(false);
          }
        }}
      >
        <div className="ed-marquee-window flex-1 overflow-hidden py-5">
          <div className="ed-marquee-belt flex w-max items-center">
            {[0, 1].map((copyIdx) => (
              <div
                key={copyIdx}
                aria-hidden={copyIdx === 1 ? "true" : undefined}
                className={`flex shrink-0 items-center ${
                  copyIdx === 1 ? "ed-marquee-duplicate" : ""
                }`}
              >
                {MARQUEE_ITEMS.map((item) => (
                  <span
                    key={`${copyIdx}-${item.label}`}
                    className="inline-flex items-center whitespace-nowrap font-display text-[clamp(1.1rem,1.9vw,2rem)] font-bold tracking-[-0.035em]"
                  >
                    <span className="inline-flex items-center gap-2.5 text-[#c8c5be]">
                      {item.glyph}
                      <span>{item.label}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="mx-[clamp(22px,3vw,52px)] text-[0.65em] text-[#ff6067]"
                    >
                      ✦
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Resume technology strip" : "Pause technology strip"}
          className="ed-marquee-toggle grid h-[76px] w-[72px] shrink-0 place-items-center border-l border-[#2c2c2c] text-[#f2efe6] transition-colors hover:bg-[#1e1e1e] hover:text-[#ff6067] cursor-pointer"
        >
          {paused ? (
            <Play className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Pause className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
