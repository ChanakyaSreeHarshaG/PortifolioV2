"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, RotateCcw } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/EditorialPrimitives";
import { CertificatePreviewModal } from "@/components/ui/CertificatePreviewModal";
import { FEATURED_CREDENTIALS } from "@/data/credentials";
import { PROFILE } from "@/data/profile";
import type { CredentialItem } from "@/data/types";

type Chapter = {
  id: string;
  meta: string;
  title: string;
  fig: string;
  tag: string;
  headline: string;
  body: string;
  cta?: { label: string; href: string };
};

const CHAPTERS: Chapter[] = [
  {
    id: "cs",
    meta: "01 / 2021–25",
    title: "Computer science",
    fig: "FIG. 01 / COURSEWORK",
    tag: "Malla Reddy University",
    headline: "Learning to build.",
    body: "I graduated in 2025 with a B.Tech in Computer Science and Engineering (CGPA 7.79/10). My internship then gave me a very concrete engineering problem: bringing real-time wildlife detection onto resource-constrained embedded hardware.",
  },
  {
    id: "edge-ai",
    meta: "02 / 2025",
    title: "Edge AI",
    fig: "FIG. 02 / INFERENCE",
    tag: "Automotive Robotics India",
    headline: "A model on a chip.",
    body: "During my Software Developer Internship in Hyderabad (Apr–Jul 2025), I built a wildlife detection pipeline in Python and TensorFlow and optimized lightweight models with NNCase for embedded deployment — balancing memory and compute alongside reliability.",
  },
  {
    id: "data-eng",
    meta: "03 / 2026",
    title: "Data engineering",
    fig: "FIG. 03 / WEATHER SIGNAL",
    tag: "WeatherStream",
    headline: "Following a forecast.",
    body: "Across ten Indian cities, I built an event-driven pipeline bringing weather and air quality feeds from two public APIs through Python, Apache Kafka, Medallion transformations, PostgreSQL, and a Streamlit dashboard.",
    cta: { label: "Read WeatherStream case study", href: "/work/weatherstream" },
  },
  {
    id: "product",
    meta: "04 / Now",
    title: "Product building",
    fig: "FIG. 04 / LEDGER",
    tag: "SOZO Connects · In development",
    headline: "Structured intake to export.",
    body: "Right now I’m building SOZO Connects — my flagship product currently in development to help structure financial statements, highlight fields for review, and prepare accounting-ready output. Alongside it, SOZO builds websites, apps, and UI/UX systems.",
    cta: { label: "Explore SOZO Connects", href: "/ventures/sozo-connects" },
  },
];

type ToolEntry = {
  name: string;
  project: string;
  copy: string;
  labels: [string, string, string, string];
  activeNode: number;
  href: string;
  external?: boolean;
};

const TOOL_MAP: ToolEntry[] = [
  {
    name: "Python",
    project: "WeatherStream",
    copy: "Collects weather and air quality observations from two public APIs and publishes structured events into Kafka.",
    labels: ["APIs", "Kafka", "Storage", "Dashboard"],
    activeNode: 0,
    href: "/work/weatherstream",
  },
  {
    name: "Kafka",
    project: "WeatherStream",
    copy: "Decouples live environmental ingestion from downstream validation and storage using event-driven topics.",
    labels: ["APIs", "Kafka", "Storage", "Dashboard"],
    activeNode: 1,
    href: "/work/weatherstream",
  },
  {
    name: "PostgreSQL",
    project: "WeatherStream",
    copy: "Stores curated city-level observations and air quality snapshots for reliable trend queries.",
    labels: ["APIs", "Kafka", "Storage", "Dashboard"],
    activeNode: 2,
    href: "/work/weatherstream",
  },
  {
    name: "SQL",
    project: "WeatherStream & SQL Terminal Pro",
    copy: "Validates records, checks duplicates and missing readings, and drives 272 interactive WASM challenges.",
    labels: ["APIs", "Kafka", "Storage", "Dashboard"],
    activeNode: 2,
    href: "/work/sql-terminal-pro",
  },
  {
    name: "Streamlit",
    project: "WeatherStream",
    copy: "Serves an interactive live dashboard comparing weather and air quality trends across ten Indian cities.",
    labels: ["APIs", "Kafka", "Storage", "Dashboard"],
    activeNode: 3,
    href: "/work/weatherstream",
  },
  {
    name: "Databricks",
    project: "DineDash",
    copy: "Notebooks transform streaming delivery JSON records through Bronze, Silver, and Gold Medallion layers.",
    labels: ["Bronze", "Silver", "Gold", "Power BI"],
    activeNode: 0,
    href: "https://github.com/ChanakyaSreeHarshaG/DineDash-End-to-End-Data-Engineering-Power-BI-Analytics",
    external: true,
  },
  {
    name: "Power BI",
    project: "Financial Performance Dashboard",
    copy: "Combines Power Query cleaning, star modeling, and DAX KPI measures for interactive financial reporting.",
    labels: ["Query", "Model", "DAX", "Power BI"],
    activeNode: 3,
    href: "/work/financial-performance-dashboard",
  },
  {
    name: "TensorFlow",
    project: "Wildlife Detection System",
    copy: "Built and validated the real-time object detection model targeting embedded hardware during the ARI internship.",
    labels: ["Model", "NNCase", "Embedded", "Inference"],
    activeNode: 0,
    href: "/work/wildlife-detection",
  },
  {
    name: "NNCase",
    project: "Wildlife Detection System",
    copy: "Optimized lightweight TensorFlow models for deployment on resource-constrained embedded hardware.",
    labels: ["Model", "NNCase", "Embedded", "Inference"],
    activeNode: 1,
    href: "/work/wildlife-detection",
  },
];

function buildChapterPaths(chapterIndex: number) {
  return Array.from({ length: 31 }, (_, n) => {
    const k = n / 30;
    const y = 40 + k * 170;
    const d = [
      `M40 ${y} Q150 ${y - 57} 270 ${y + 12} Q390 ${y - 57} 500 ${y}`,
      `M26 ${y} H125 L190 ${74 + k * 96} H350 L415 ${y} H514`,
      `M12 ${112 + 45 * k} C130 ${370 * k - 105} 141 ${325 - 172 * k} 258 ${119 - 70 * k} S371 ${262 - 220 * k} 528 ${98 + 56 * k}`,
      `M25 ${55 + 125 * k} Q140 ${240 - 211 * k} 260 ${y} H329 M346 ${y} H413 M430 ${y} H515`,
    ][chapterIndex];
    const opacity = 0.45 + 0.55 * Math.sin(Math.PI * k);
    return { d, opacity };
  });
}

export function AboutJourneyExperience() {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [credIdx, setCredIdx] = useState(0);
  const [toolIdx, setToolIdx] = useState(1); // Start on Kafka matching reference
  const [previewCred, setPreviewCred] = useState<CredentialItem | null>(null);

  const svgRef = useRef<SVGSVGElement>(null);
  const noteRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLElement>(null);
  const aboutViewBtnRef = useRef<HTMLButtonElement>(null);
  const useRefPanel = useRef<HTMLElement>(null);

  const chapterPaths = useMemo(() => buildChapterPaths(chapterIdx), [chapterIdx]);
  const chapter = CHAPTERS[chapterIdx];
  const cred = FEATURED_CREDENTIALS[credIdx];
  const tool = TOOL_MAP[toolIdx];

  const techCerts = FEATURED_CREDENTIALS.map((c, idx) => ({ ...c, idx })).filter(
    (c) => c.category === "certification"
  );
  const langCerts = FEATURED_CREDENTIALS.map((c, idx) => ({ ...c, idx })).filter(
    (c) => c.category === "language"
  );

  // Animate 31-strand crimson SVG linework (850ms duration, 14ms stagger) + 410ms copy reveal
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const anims: Animation[] = [];

    if (!reduced && svgRef.current) {
      const paths = Array.from(svgRef.current.querySelectorAll<SVGPathElement>("path"));
      paths.forEach((p, j) => {
        if (typeof p.animate !== "function") return;
        anims.push(
          p.animate(
            [
              { strokeDasharray: "1", strokeDashoffset: 1 },
              { strokeDasharray: "1", strokeDashoffset: 0 },
            ],
            { duration: 850, delay: j * 14, fill: "backwards", easing: "ease-out" }
          )
        );
      });
    }

    if (!reduced && noteRef.current && typeof noteRef.current.animate === "function") {
      anims.push(
        noteRef.current.animate(
          [
            { opacity: 0, transform: "translateY(14px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 410, easing: "ease-out" }
        )
      );
    }

    return () => {
      anims.forEach((a) => a.cancel());
    };
  }, [chapterIdx]);

  // Animate credential summary card & tool panel reveals cleanly
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !paperRef.current || typeof paperRef.current.animate !== "function") return undefined;
    const anim = paperRef.current.animate(
      [
        { opacity: 0.25, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 380, easing: "ease-out" }
    );
    return () => anim.cancel();
  }, [credIdx]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !useRefPanel.current || typeof useRefPanel.current.animate !== "function") return undefined;
    const anim = useRefPanel.current.animate(
      [
        { opacity: 0.25, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 380, easing: "ease-out" }
    );
    return () => anim.cancel();
  }, [toolIdx]);

  const scrollMobileTo = (el: HTMLElement | null) => {
    if (!el || window.innerWidth > 760) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ block: "start", behavior: reduced ? "instant" : "smooth" });
  };

  const selectChapter = (idx: number) => {
    setChapterIdx(idx);
    scrollMobileTo(sceneRef.current);
  };

  const selectCred = (idx: number) => {
    setCredIdx(idx);
    scrollMobileTo(paperRef.current);
  };

  const selectTool = (idx: number) => {
    setToolIdx(idx);
    scrollMobileTo(useRefPanel.current);
  };

  return (
    <main id="main-content" className="bg-[#090909] text-[#f4efe6]">
      {/* 01 · Journey ("How I got here.") */}
      <section
        id="journey"
        aria-labelledby="about-journey-heading"
        className="flex min-h-[calc(100svh-74px)] flex-col justify-between gap-8 px-[clamp(20px,5vw,84px)] py-10 md:py-12"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
            <p className="hidden font-mono text-xs tracking-[0.08em] text-[#aca9a4] uppercase sm:block">
              {PROFILE.displayName} &nbsp;/&nbsp; {PROFILE.location}
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
            <h1
              id="about-journey-heading"
              className="font-display text-[clamp(3.2rem,7.2vw,7.4rem)] leading-[0.94] font-bold tracking-[-0.06em] lg:col-span-7"
            >
              How I got{" "}
              <span className="font-serif text-[1.04em] font-normal italic tracking-[-0.06em] text-[#ff545a]">
                here.
              </span>
            </h1>
            <p className="max-w-[42ch] text-[clamp(1rem,1.25vw,1.25rem)] leading-[1.58] text-[#c5c2be] lg:col-span-5">
              I’ve worked on bringing wildlife detection onto resource-constrained hardware and
              tracking environmental signals across ten Indian cities. Now I’m building{" "}
              <strong className="font-semibold text-white">SOZO Connects</strong> to simplify
              financial statement review and accounting workflows.
            </p>
          </div>

          {/* 4 selectable timeline chapters */}
          <div
            role="group"
            aria-label="My journey chapters"
            className="mt-10 grid grid-cols-2 gap-x-4 gap-y-5 md:mt-12 md:grid-cols-4 md:gap-6"
          >
            {CHAPTERS.map((item, idx) => {
              const active = idx === chapterIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectChapter(idx)}
                  className={[
                    "relative border-t pt-4 pb-2 text-left transition-colors cursor-pointer",
                    active
                      ? "border-[#ff545a] text-[#ff545a]"
                      : "border-[#484747] text-[#e6e1d7] hover:border-[#ff545a]/70 hover:text-[#ff545a]",
                  ].join(" ")}
                >
                  <span
                    aria-hidden="true"
                    className={[
                      "absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full transition-shadow",
                      active
                        ? "bg-[#ff545a] shadow-[0_0_0_5px_rgba(255,84,90,0.16)]"
                        : "bg-[#636160]",
                    ].join(" ")}
                  />
                  <span className="block font-mono text-[11px] tracking-[0.08em] text-[#aca9a4] uppercase">
                    {item.meta}
                  </span>
                  <span className="font-display mt-1 block text-[clamp(0.98rem,1.25vw,1.35rem)] font-bold tracking-[-0.02em]">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Animated 31-strand crimson figure + story copy */}
          <div
            id="scene"
            ref={sceneRef}
            className="mt-10 grid scroll-mt-24 grid-cols-1 items-center gap-8 md:mt-12 md:grid-cols-12 md:gap-12"
          >
            <figure className="relative overflow-hidden bg-[radial-gradient(ellipse,rgba(50,14,18,0.34),transparent_70%),radial-gradient(rgba(255,255,255,0.09)_0.8px,transparent_1px)] [background-size:100%_100%,16px_16px] md:col-span-6">
              <svg
                ref={svgRef}
                viewBox="0 0 540 244"
                aria-hidden="true"
                fill="none"
                stroke="#ff4651"
                strokeWidth="1.15"
                className="block w-full"
              >
                {chapterPaths.map((line, n) => (
                  <path
                    key={`${chapterIdx}-${n}`}
                    d={line.d}
                    pathLength="1"
                    strokeOpacity={line.opacity}
                  />
                ))}
                {chapterIdx === 1 && (
                  <g>
                    <rect
                      x="176"
                      y="27"
                      width="188"
                      height="190"
                      rx="8"
                      fill="#170b0e"
                      stroke="#ff4651"
                    />
                    <rect x="203" y="54" width="134" height="136" stroke="#ff4651" />
                    <text
                      x="270"
                      y="131"
                      textAnchor="middle"
                      fontFamily="monospace"
                      fontSize="26"
                      fill="#ff5259"
                      stroke="none"
                    >
                      EDGE AI
                    </text>
                  </g>
                )}
              </svg>
              <figcaption className="absolute top-0 left-0 bg-[#090909] pr-2.5 pb-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#ff545a] uppercase">
                {chapter.fig}
              </figcaption>
            </figure>

            <article
              ref={noteRef}
              aria-live="polite"
              className="flex min-h-[220px] flex-col justify-center gap-4 md:col-span-6"
            >
              <p className="font-mono text-xs tracking-[0.1em] text-[#aca9a4] uppercase">
                {chapter.tag}
              </p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,3.5rem)] leading-[0.98] font-bold tracking-[-0.045em] text-[#f4efe6]">
                {chapter.headline}
              </h2>
              <p className="max-w-[48ch] text-[clamp(0.98rem,1.2vw,1.2rem)] leading-[1.6] text-[#c5c2be]">
                {chapter.body}
              </p>
              {chapter.cta && (
                <Link
                  href={chapter.cta.href}
                  className="mt-1 inline-flex w-fit items-center gap-2 border-b border-[#f4efe6] pb-1 text-sm font-semibold text-[#f4efe6] transition-colors hover:border-[#ff545a] hover:text-[#ff545a]"
                >
                  <span>{chapter.cta.label}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </article>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#262626] pt-5">
            <button
              type="button"
              onClick={() => selectChapter((chapterIdx + 1) % CHAPTERS.length)}
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#f4efe6] transition-colors hover:text-[#ff545a] cursor-pointer"
            >
              <span>{chapterIdx === CHAPTERS.length - 1 ? "First chapter" : "Next chapter"}</span>
              {chapterIdx === CHAPTERS.length - 1 ? (
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <a
              href="#proof"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#c5c2be] transition-colors hover:text-[#ff545a]"
            >
              <span>Experience &amp; education</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 02 · Cream Experience & Education Accordion ("Along the way.") */}
      <section
        id="proof"
        data-theme-chapter="cream"
        aria-labelledby="along-heading"
        className="theme-cream bg-[#f4efe6] px-[clamp(20px,5vw,84px)] py-20 text-[#151515] md:py-28"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#514c47] uppercase">
            02 &nbsp;/&nbsp; Experience &amp; education
          </p>
          <h2
            id="along-heading"
            className="font-display mt-4 text-[clamp(2.8rem,6.2vw,6.2rem)] leading-[0.94] font-bold tracking-[-0.055em]"
          >
            Along the{" "}
            <span className="font-serif font-normal italic text-[#ab202d]">way.</span>
          </h2>

          <div className="mt-10 border-b border-[#181818]/25">
            <details open className="group border-t border-[#181818]/25 py-6">
              <summary className="flex cursor-pointer list-none flex-wrap items-baseline gap-x-8 gap-y-1 text-[clamp(1.25rem,2.1vw,2.1rem)] font-semibold tracking-[-0.04em] transition-colors hover:text-[#ab202d] group-open:text-[#ab202d] [&::-webkit-details-marker]:hidden">
                <span className="md:w-[244px] md:shrink-0 font-mono text-xs font-medium tracking-[0.08em] text-[#514c47] uppercase">
                  2026 &nbsp;/&nbsp; Independent
                </span>
                <span>Product building</span>
                <span
                  aria-hidden="true"
                  className="ml-auto text-2xl font-normal leading-none group-open:hidden"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="ml-auto hidden text-2xl font-normal leading-none group-open:inline"
                >
                  −
                </span>
              </summary>
              <div className="mt-4 max-w-[60ch] space-y-3 text-[1rem] leading-[1.65] text-[#45403b] md:ml-[276px]">
                <p>
                  At SOZO, we build thoughtful websites, applications, and UI/UX experiences. My
                  flagship software product, <strong>SOZO Connects</strong>, is currently in
                  development to extract transactions from financial statements and surface entries
                  for review.
                </p>
                <Link
                  href="/ventures"
                  className="inline-flex items-center gap-2 border-b border-[#151515] pb-1 text-sm font-semibold text-[#151515] hover:border-[#ab202d] hover:text-[#ab202d]"
                >
                  <span>Explore ventures</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </details>

            <details className="group border-t border-[#181818]/25 py-6">
              <summary className="flex cursor-pointer list-none flex-wrap items-baseline gap-x-8 gap-y-1 text-[clamp(1.25rem,2.1vw,2.1rem)] font-semibold tracking-[-0.04em] transition-colors hover:text-[#ab202d] group-open:text-[#ab202d] [&::-webkit-details-marker]:hidden">
                <span className="md:w-[244px] md:shrink-0 font-mono text-xs font-medium tracking-[0.08em] text-[#514c47] uppercase">
                  Apr – Jul 2025 &nbsp;/&nbsp; Internship
                </span>
                <span>Automotive Robotics India</span>
                <span
                  aria-hidden="true"
                  className="ml-auto text-2xl font-normal leading-none group-open:hidden"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="ml-auto hidden text-2xl font-normal leading-none group-open:inline"
                >
                  −
                </span>
              </summary>
              <div className="mt-4 max-w-[60ch] space-y-2 text-[1rem] leading-[1.65] text-[#45403b] md:ml-[276px]">
                <p className="font-semibold text-[#151515]">Software Developer Intern · Hyderabad, India</p>
                <p>
                  Developed an Edge AI wildlife detection pipeline in Python and TensorFlow,
                  implemented image preprocessing and NNCase optimization for resource-constrained
                  embedded hardware, and performed hardware-level validation and troubleshooting.
                </p>
              </div>
            </details>

            <details className="group border-t border-[#181818]/25 py-6">
              <summary className="flex cursor-pointer list-none flex-wrap items-baseline gap-x-8 gap-y-1 text-[clamp(1.25rem,2.1vw,2.1rem)] font-semibold tracking-[-0.04em] transition-colors hover:text-[#ab202d] group-open:text-[#ab202d] [&::-webkit-details-marker]:hidden">
                <span className="md:w-[244px] md:shrink-0 font-mono text-xs font-medium tracking-[0.08em] text-[#514c47] uppercase">
                  2021 – 2025 &nbsp;/&nbsp; Degree
                </span>
                <span>Malla Reddy University</span>
                <span
                  aria-hidden="true"
                  className="ml-auto text-2xl font-normal leading-none group-open:hidden"
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="ml-auto hidden text-2xl font-normal leading-none group-open:inline"
                >
                  −
                </span>
              </summary>
              <div className="mt-4 max-w-[60ch] space-y-2 text-[1rem] leading-[1.65] text-[#45403b] md:ml-[276px]">
                <p className="font-semibold text-[#151515]">
                  B.Tech in Computer Science and Engineering · CGPA 7.79/10
                </p>
                <p>
                  Coursework included Data Structures and Algorithms, Object-Oriented Programming,
                  DBMS, Operating Systems, and Computer Networks.
                </p>
              </div>
            </details>
          </div>

          <a
            href="#credentials"
            className="mt-9 inline-flex min-h-[44px] items-center gap-2 border-b border-[#151515] pb-1 text-sm font-semibold text-[#151515] hover:border-[#ab202d] hover:text-[#ab202d]"
          >
            <span>Explore credentials</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 03 · Credentials & Language Summary Cards ("What I've studied.") */}
      <section
        id="credentials"
        aria-labelledby="studied-heading"
        className="bg-[#151414] px-[clamp(20px,5vw,84px)] py-20 md:py-28"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#aca9a4] uppercase">
            03 &nbsp;/&nbsp; Certifications &amp; language
          </p>
          <h2
            id="studied-heading"
            className="font-display mt-4 text-[clamp(2.8rem,6.2vw,6.2rem)] leading-[0.94] font-bold tracking-[-0.055em]"
          >
            What I’ve{" "}
            <span className="font-serif font-normal italic text-[#ff545a]">studied.</span>
          </h2>

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Selector grouped cleanly: Technical certifications vs. Language qualification */}
            <div className="lg:col-span-6">
              <p className="mb-2 font-mono text-[11px] tracking-[0.1em] text-[#a5a5a5] uppercase">
                Technical certifications
              </p>
              <div role="group" aria-label="Technical certifications">
                {techCerts.map((c) => {
                  const active = c.idx === credIdx;
                  return (
                    <button
                      key={c.code}
                      type="button"
                      aria-pressed={active}
                      onClick={() => selectCred(c.idx)}
                      className={[
                        "flex w-full items-center gap-4 border-t border-white/20 py-4 text-left text-[clamp(1rem,1.45vw,1.5rem)] leading-[1.2] transition-colors cursor-pointer",
                        active ? "text-[#ff545a]" : "text-[#e9e4da] hover:text-[#ff545a]",
                      ].join(" ")}
                    >
                      <span className="min-w-[68px] font-mono text-xs uppercase text-[#aca9a4]">
                        {c.code}
                      </span>
                      <span className="font-display font-semibold tracking-[-0.02em]">
                        {c.shortTitle}
                      </span>
                      {active && (
                        <ArrowUpRight className="ml-auto h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="mt-6 mb-2 font-mono text-[11px] tracking-[0.1em] text-[#a5a5a5] uppercase">
                Language qualification
              </p>
              <div role="group" aria-label="Language qualification">
                {langCerts.map((c) => {
                  const active = c.idx === credIdx;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => selectCred(c.idx)}
                      className={[
                        "flex w-full items-center gap-4 border-y border-white/20 py-4 text-left text-[clamp(1rem,1.45vw,1.5rem)] leading-[1.2] transition-colors cursor-pointer",
                        active ? "text-[#ff545a]" : "text-[#e9e4da] hover:text-[#ff545a]",
                      ].join(" ")}
                    >
                      <span className="min-w-[68px] font-mono text-xs uppercase text-[#aca9a4]">
                        {c.code}
                      </span>
                      <span className="font-display font-semibold tracking-[-0.02em]">
                        {c.shortTitle}
                      </span>
                      {active && (
                        <ArrowUpRight className="ml-auto h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Double-bordered cream editorial card with rotating crimson spirograph */}
            <article
              ref={paperRef}
              aria-live="polite"
              className="theme-cream relative isolate flex min-h-[340px] scroll-mt-24 flex-col justify-between overflow-hidden border-[7px] border-double border-[#151515] bg-[#f4efe6] p-[clamp(24px,3vw,56px)] text-[#151515] lg:col-span-6"
            >
              <svg
                viewBox="-120 -120 240 240"
                aria-hidden="true"
                fill="none"
                stroke={cred.accentHex ?? "#b22531"}
                strokeWidth="0.9"
                className="pointer-events-none absolute -top-[18%] -right-[12%] -z-10 w-[56%] opacity-25"
              >
                {Array.from({ length: 40 }, (_, n) => (
                  <ellipse
                    key={n}
                    rx="105"
                    ry={35 + credIdx * 6}
                    transform={`rotate(${n * 4.5})`}
                  />
                ))}
              </svg>

              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#4d443e] uppercase">
                  {cred.issuerFull} &nbsp;·&nbsp; {cred.kindLabel}
                </p>
                <h3 className="mt-3 max-w-[15ch] font-serif text-[clamp(2rem,3.4vw,3.8rem)] leading-[0.98] font-normal tracking-[-0.045em] text-[#151515]">
                  {cred.shortTitle}
                </h3>
                {cred.scoreHighlight ? (
                  <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                    <p className="font-display text-[clamp(2rem,3.4vw,3.2rem)] leading-none font-bold tracking-[-0.05em] text-[#151515]">
                      Band {cred.scoreHighlight.value}{" "}
                      <span className="text-[0.5em] font-medium text-[#56534d]">
                        {cred.scoreHighlight.outOf}
                      </span>
                    </p>
                    {cred.scoreHighlight.cefr && (
                      <span className="rounded-[3px] border border-[#151515]/30 px-2.5 py-1 font-mono text-xs font-semibold tracking-[0.08em] text-[#2a2826] uppercase">
                        {cred.scoreHighlight.cefr}
                      </span>
                    )}
                  </div>
                ) : (
                  <p className="mt-5 max-w-[36ch] text-[clamp(0.95rem,1.1vw,1.12rem)] leading-[1.58] text-[#4d443e]">
                    {cred.description}
                  </p>
                )}

                {(cred.previewImage || cred.verifyUrl) && (
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    {cred.previewImage && (
                      <button
                        ref={aboutViewBtnRef}
                        type="button"
                        onClick={() => setPreviewCred(cred)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 border-b border-[#151515] pb-0.5 text-sm font-semibold text-[#151515] transition-colors hover:border-[#b22531] hover:text-[#b22531] cursor-pointer"
                      >
                        <span>View certificate</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                    {cred.verifyUrl && (
                      <a
                        href={cred.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 border-b border-[#151515]/45 pb-0.5 text-sm font-medium text-[#3b3732] transition-colors hover:border-[#b22531] hover:text-[#b22531]"
                      >
                        <span>Verify credential</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-[#151515]/20 pt-4 font-mono text-xs font-semibold tracking-[0.08em] text-[#4d443e] uppercase">
                <span style={{ color: cred.accentHex ?? "#4d443e" }}>{cred.code}</span>
                <span>
                  {cred.dateLabel}
                  {cred.expiryDate ? ` · Expires ${cred.expiryDate}` : ""}
                </span>
              </div>
            </article>
          </div>
        </div>

        <CertificatePreviewModal
          credential={previewCred}
          onClose={() => setPreviewCred(null)}
          triggerRef={aboutViewBtnRef}
        />
      </section>

      {/* 04 · Interactive Tool-to-Project Mapper ("Where I used it.") */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="bg-[#090909] px-[clamp(20px,5vw,84px)] py-20 md:py-28"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#aca9a4] uppercase">
            04 &nbsp;/&nbsp; Technology
          </p>
          <h2
            id="skills-heading"
            className="font-display mt-4 text-[clamp(2.8rem,6.2vw,6.2rem)] leading-[0.94] font-bold tracking-[-0.055em]"
          >
            Where I{" "}
            <span className="font-serif font-normal italic text-[#ff545a]">used it.</span>
          </h2>

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div
              role="group"
              aria-label="Select a technology"
              className="flex flex-wrap gap-2.5 lg:col-span-6"
            >
              {TOOL_MAP.map((item, idx) => {
                const active = idx === toolIdx;
                return (
                  <button
                    key={item.name}
                    type="button"
                    aria-pressed={active}
                    onClick={() => selectTool(idx)}
                    className={[
                      "min-h-[44px] rounded-full border px-5 py-2 text-sm font-semibold transition-colors cursor-pointer",
                      active
                        ? "border-[#ff545a] bg-[#ff545a] text-[#080808]"
                        : "border-[#555] text-[#f4efe6] hover:border-[#ff545a] hover:text-[#ff545a]",
                    ].join(" ")}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>

            <article
              ref={useRefPanel}
              aria-live="polite"
              className="min-h-[210px] scroll-mt-24 border-l-2 border-[#ff545a] py-2 pl-6 md:pl-8 lg:col-span-6"
            >
              <p className="font-mono text-xs tracking-[0.1em] text-[#aca9a4] uppercase">
                {tool.name} &nbsp;/&nbsp; Applied in
              </p>
              <h3 className="font-display mt-2 text-[clamp(1.8rem,3vw,3rem)] leading-[1.02] font-bold tracking-[-0.04em] text-[#f4efe6]">
                {tool.project}
              </h3>
              <p className="mt-3 max-w-[46ch] text-[1rem] leading-[1.6] text-[#c5c2be]">
                {tool.copy}
              </p>

              {/* Animated dashed horizontal explanatory sketch */}
              <svg viewBox="0 0 380 72" aria-hidden="true" className="mt-5 w-full max-w-[460px]">
                <path
                  d="M40 18H337"
                  stroke="#fc5b65"
                  strokeWidth="1.5"
                  strokeDasharray="5 6"
                  className="ed-dash-flow"
                />
                {tool.labels.map((label, j) => (
                  <g key={label}>
                    <circle
                      cx={40 + j * 99}
                      cy="18"
                      r={j === tool.activeNode ? 9 : 5}
                      fill={j === tool.activeNode ? "#ff545a" : "#eee"}
                    />
                    <text
                      textAnchor="middle"
                      x={40 + j * 99}
                      y="52"
                      fill="#faf4e8"
                      fontFamily="monospace"
                      fontSize="13"
                    >
                      {label}
                    </text>
                  </g>
                ))}
              </svg>

              <div className="mt-4">
                {tool.external ? (
                  <a
                    href={tool.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border-b border-[#f4efe6] pb-1 text-sm font-semibold text-[#f4efe6] hover:border-[#ff545a] hover:text-[#ff545a]"
                  >
                    <span>View repository</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={tool.href}
                    className="inline-flex items-center gap-2 border-b border-[#f4efe6] pb-1 text-sm font-semibold text-[#f4efe6] hover:border-[#ff545a] hover:text-[#ff545a]"
                  >
                    <span>Read case study</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          </div>

          <a
            href="#beyond"
            className="mt-10 inline-flex min-h-[44px] items-center gap-2 border-b border-[#f4efe6] pb-1 text-sm font-semibold text-[#f4efe6] hover:border-[#ff545a] hover:text-[#ff545a]"
          >
            <span>Beyond work</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 05 · Beyond work (U&I Volunteering + Contact + Work) */}
      <section
        id="beyond"
        aria-labelledby="beyond-heading"
        className="border-t border-[#2c2c2c] bg-[#090909] px-[clamp(20px,5vw,84px)] py-20 md:py-28"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#aca9a4] uppercase">
            05 &nbsp;/&nbsp; Beyond work
          </p>
          <h2
            id="beyond-heading"
            className="font-display mt-4 text-[clamp(2.8rem,6.2vw,6.2rem)] leading-[0.94] font-bold tracking-[-0.055em]"
          >
            Beyond the{" "}
            <span className="font-serif font-normal italic text-[#ff545a]">code.</span>
          </h2>
          <p className="mt-8 max-w-[34ch] text-[clamp(1.25rem,2.3vw,2.4rem)] leading-[1.35] tracking-[-0.03em] text-[#d6d2cb]">
            As a volunteer educator with U&amp;I, I’ve supported students with their studies.
            Teaching keeps me sharp at explaining a difficult idea in more than one way.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#f4efe6] pb-1 text-sm font-semibold text-[#f4efe6] hover:border-[#ff545a] hover:text-[#ff545a]"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/work"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#c5c2be] hover:text-[#ff545a]"
            >
              <span>Explore my work</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
