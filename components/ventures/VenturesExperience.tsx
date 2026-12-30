"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Pause,
  Play,
  RotateCcw,
  X,
} from "lucide-react";
import { Breadcrumbs } from "@/components/ui/EditorialPrimitives";
import { PROFILE } from "@/data/profile";

const SAMPLE_ROWS = [
  { date: "12 Dec", description: "Office supplies", mappedLabel: "Office expenses", amount: -2500 },
  { date: "13 Dec", description: "Client payment", mappedLabel: "Receivables", amount: 45000 },
  { date: "14 Dec", description: "NET / 619", mappedLabel: null, amount: -999 },
] as const;

const LEDGER_OPTIONS = ["Internet expenses", "Office expenses", "Utilities"] as const;

const DEMO_STEPS = ["Upload", "Extract", "Validate", "Export"] as const;

const PREVIEW_SCREENS = [
  "Dashboard",
  "Statement processing",
  "Transaction review",
  "Ledger mapping",
  "Export preview",
] as const;

const STORY_MILESTONES = [
  {
    label: "01  Problem",
    note: "I watched accountants copy rows from statements into accounting software. I wanted to make that repeated work easier.",
  },
  {
    label: "02  Prototype",
    note: "I started with one question. Can someone trace each extracted amount back to the statement before accepting it?",
  },
  {
    label: "03  Building",
    note: "I’m developing SOZO Connects around extraction, ledger review, and export preparation — formerly named Tally Connector.",
  },
  {
    label: "04  Release plan",
    note: "Public release is planned. For now, you can explore the proposed workflow here with fictional entries.",
  },
] as const;

const STUDIO_SERVICES = [
  {
    name: "SOZO Launch",
    badge: "↗",
    copy: "Start with a website, a Google Business Profile, and photographs that show customers what to expect.",
    comingSoon: false,
  },
  {
    name: "SOZO Care",
    badge: "↗",
    copy: "Keep opening hours, photos, and website information current as your business changes.",
    comingSoon: false,
  },
  {
    name: "SOZO Growth",
    badge: "Coming soon",
    copy: "Coming soon. Help more people discover your business through local search.",
    comingSoon: true,
  },
  {
    name: "SOZO Automation",
    badge: "Coming soon",
    copy: "Coming soon. Organize incoming enquiries and follow up on routine requests.",
    comingSoon: true,
  },
] as const;

const CONCEPTS = [
  {
    index: "01",
    title: "Kettle\nHouse",
    caption: "Café · Menu & directions",
    bg: "#522913",
    fg: "#ffcd94",
    id: "kettle",
  },
  {
    index: "02",
    title: "Aster\nDental",
    caption: "Clinic · Appointment requests",
    bg: "#bcdad9",
    fg: "#174542",
    id: "aster",
  },
  {
    index: "03",
    title: "Form\nWorks",
    caption: "Local services · Request a quote",
    bg: "#d6c6aa",
    fg: "#3d3626",
    id: "form",
  },
  {
    index: "04",
    title: "Grain\nSupply",
    caption: "Wholesale · Product enquiries",
    bg: "#242b24",
    fg: "#dfef93",
    id: "grain",
  },
] as const;

const TOUR_CUES = [
  { at: 0, id: "intro", label: "Ventures" },
  { at: 5, id: "connect", label: "SOZO Connects" },
  { at: 10, id: "demo", label: "Statement" },
  { at: 17, id: "demo", label: "Extraction" },
  { at: 25, id: "demo", label: "Validation" },
  { at: 30, id: "demo", label: "Ledger mapped" },
  { at: 33, id: "demo", label: "Export" },
  { at: 38, id: "preview", label: "App concept" },
  { at: 46, id: "story", label: "Product journey" },
  { at: 52, id: "bridge", label: "Studio reveal" },
  { at: 58, id: "studio", label: "SOZO" },
  { at: 65, id: "services", label: "Services" },
  { at: 73, id: "concepts", label: "Concepts" },
  { at: 78, id: "end", label: "Contact" },
] as const;

function formatSignedINR(val: number): string {
  const prefix = val < 0 ? "−" : "";
  return `${prefix}₹${Math.abs(val).toLocaleString("en-IN")}`;
}

function formatClock(sec: number): string {
  const clamped = Math.max(0, Math.min(80, Math.floor(sec)));
  return `${Math.floor(clamped / 60)}:${String(clamped % 60).padStart(2, "0")}`;
}

function ServicePosterArt({ index }: { index: number }) {
  return (
    <svg
      key={index}
      viewBox="0 0 400 300"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className="ed-v-up h-[88%] w-[86%]"
    >
      {Array.from({ length: 32 }, (_, j) => {
        if (index === 0) {
          return (
            <rect
              key={j}
              x={69 + j * 2}
              y={49 + j}
              width={262 - j * 4}
              height={177 - j * 2}
              rx="10"
              transform={`rotate(${j - 16} 200 140)`}
            />
          );
        }
        if (index === 1) {
          return (
            <path
              key={j}
              d="M200 30L315 78Q314 210 200 263Q86 210 85 78Z"
              transform={`translate(200 145) scale(${1 - j * 0.023}) translate(-200 -145)`}
            />
          );
        }
        if (index === 2) {
          return (
            <path
              key={j}
              d={`M60 ${245 - j * 4}L163 ${140 - j}L207 ${185 - j * 2}L335 ${58 - j}`}
            />
          );
        }
        return (
          <ellipse
            key={j}
            cx="200"
            cy="140"
            rx="134"
            ry="50"
            transform={`rotate(${j * 5.6} 200 140)`}
          />
        );
      })}
    </svg>
  );
}

function ConceptArtwork({ id }: { id: (typeof CONCEPTS)[number]["id"] }) {
  if (id === "kettle") {
    return (
      <>
        <path d="M44 112H236Q224 260 140 260T44 112M45 277H250" fill="currentColor" />
        <path
          d="M228 130Q314 139 223 205M89 90Q62 55 110 30M155 85Q123 48 160 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="10"
        />
      </>
    );
  }
  if (id === "aster") {
    return (
      <>
        {Array.from({ length: 12 }, (_, j) => (
          <ellipse
            key={j}
            cx="175"
            cy="90"
            rx="38"
            ry="83"
            transform={`rotate(${j * 30} 175 155)`}
          />
        ))}
      </>
    );
  }
  if (id === "form") {
    return (
      <>
        {Array.from({ length: 8 }, (_, j) => (
          <path key={j} d={`M${45 + j * 30} 300v-170l26 -55v225Z`} />
        ))}
      </>
    );
  }
  return (
    <>
      {Array.from({ length: 15 }, (_, j) => (
        <circle
          key={j}
          cx="150"
          cy="170"
          r={j * 9 + 5}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
      ))}
    </>
  );
}

export function VenturesExperience() {
  const prefersReduced = useReducedMotion();

  // Refs for IntersectionObserver off-screen loop pausing & scroll bridge
  const heroRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const demoSectionRef = useRef<HTMLElement>(null);
  const demoCardRef = useRef<HTMLDivElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);
  const bridgeRef = useRef<HTMLDivElement>(null);
  const studioRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const startTourBtnRef = useRef<HTMLButtonElement>(null);
  const tourRafRef = useRef<number | null>(null);
  const tourBaseRef = useRef<number>(0);
  const lastCueSecondRef = useRef<number>(-1);
  const lastBridgeSecRef = useRef<number>(-1);
  const savedManualRef = useRef<{ step: number; ledger: string; screen: number } | null>(null);
  const dragStartRef = useRef<number | null>(null);

  // Off-screen animation pause flags
  const [heroVisible, setHeroVisible] = useState(true);
  const [demoVisible, setDemoVisible] = useState(true);
  const [studioVisible, setStudioVisible] = useState(true);

  // Core interactive states (separate from tour)
  const [step, setStep] = useState<number>(0);
  const [ledger, setLedger] = useState<string>("");
  const [screen, setScreen] = useState<number>(0);
  const [storyIdx, setStoryIdx] = useState<number>(0);
  const [serviceIdx, setServiceIdx] = useState<number>(0);

  // Opt-in guided tour (hidden until clicked!)
  const [tourOpen, setTourOpen] = useState(false);
  const [tourPlaying, setTourPlaying] = useState(false);
  const [tourSec, setTourSec] = useState(0);

  // Cream paper scroll bridge (native sticky + Framer Motion useScroll, zero scroll hijacking)
  const { scrollYProgress: bridgeProgress } = useScroll({
    target: bridgeRef,
    offset: ["start start", "end end"],
  });
  const bridgeRotate = useTransform(bridgeProgress, [0, 1], [-11, 0]);
  const bridgeScaleX = useTransform(bridgeProgress, [0, 1], [0.62, 1.05]);
  const bridgeScaleY = useTransform(bridgeProgress, [0, 1], [0.29, 1.05]);

  // Verified arithmetic constants: ₹45,000 − ₹2,500 − ₹999 = ₹41,501
  const totals = useMemo(() => {
    const inflow = SAMPLE_ROWS.filter((r) => r.amount > 0).reduce((s, r) => s + r.amount, 0);
    const outflow = SAMPLE_ROWS.filter((r) => r.amount < 0).reduce(
      (s, r) => s + Math.abs(r.amount),
      0
    );
    return { inflow, outflow, net: inflow - outflow };
  }, []);

  // Pause offscreen CSS keyframe loops (ribbon, statement scan/float, rosette)
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const observers: IntersectionObserver[] = [];

    const watch = (el: HTMLElement | null, cb: (visible: boolean) => void) => {
      if (!el) return;
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) cb(entry.isIntersecting);
        },
        { threshold: 0 }
      );
      io.observe(el);
      observers.push(io);
    };

    watch(heroRef.current, setHeroVisible);
    watch(demoSectionRef.current, setDemoVisible);
    watch(studioRef.current, setStudioVisible);

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Mouse-only parallax on the hero fanned card stack
  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType !== "mouse" || !stackRef.current) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 19;
    const y = (e.clientY / window.innerHeight - 0.5) * 15;
    stackRef.current.style.setProperty("--v-x", `${x.toFixed(1)}px`);
    stackRef.current.style.setProperty("--v-y", `${y.toFixed(1)}px`);
  };

  // Safe smooth/instant jump helper
  const jumpToEl = useCallback((el: HTMLElement | null, instant = false, block: ScrollLogicalPosition = "center") => {
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: instant || reduced ? "instant" : "smooth", block });
  }, []);

  // Manual workflow helpers (enforcing the ledger validation gate!)
  const selectStep = (n: number) => {
    if (n === 3 && !ledger) return; // Gate: cannot jump to Export without choosing a ledger
    setStep(n);
  };

  const handleNextStep = () => {
    if (step === 2 && !ledger) return;
    if (step === 3) {
      setLedger("");
      setStep(0);
    } else {
      setStep(step + 1);
    }
  };

  const handleTrySample = () => {
    setLedger("");
    setStep(0);
    jumpToEl(demoCardRef.current);
    nextBtnRef.current?.focus({ preventScroll: true });
  };

  // Gallery navigation & keyboard/drag support
  const scrollGalleryByIndex = (nextIdx: number) => {
    const rail = railRef.current;
    if (!rail || !rail.firstElementChild) return;
    const cardW = (rail.firstElementChild as HTMLElement).offsetWidth + 22;
    const target = Math.max(0, Math.min(CONCEPTS.length - 1, nextIdx));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollTo({ left: target * cardW, behavior: reduced ? "instant" : "smooth" });
  };

  const stepGallery = (delta: number) => {
    const rail = railRef.current;
    if (!rail || !rail.firstElementChild) return;
    const cardW = (rail.firstElementChild as HTMLElement).offsetWidth + 22;
    const current = Math.round(rail.scrollLeft / cardW);
    scrollGalleryByIndex(current + delta);
  };

  const handleRailKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepGallery(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepGallery(-1);
    }
  };

  const handleRailPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !railRef.current) return;
    dragStartRef.current = e.clientX + railRef.current.scrollLeft;
    railRef.current.setPointerCapture(e.pointerId);
    railRef.current.classList.add("cursor-grabbing", "snap-none");
  };

  const handleRailPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current === null || !railRef.current) return;
    railRef.current.scrollLeft = dragStartRef.current - e.clientX;
  };

  const handleRailPointerEnd = () => {
    dragStartRef.current = null;
    railRef.current?.classList.remove("cursor-grabbing", "snap-none");
  };

  // Opt-in guided tour engine
  const pauseTour = useCallback(() => {
    setTourPlaying(false);
    if (tourRafRef.current !== null) {
      cancelAnimationFrame(tourRafRef.current);
      tourRafRef.current = null;
    }
  }, []);

  const applyTourFrame = useCallback(
    (s: number, force = false) => {
      setTourSec(s);
      const cue = [...TOUR_CUES].reverse().find((c) => s >= c.at) ?? TOUR_CUES[0];
      const n = Math.floor(s);
      const mobile = window.innerWidth <= 820;

      if (force || n !== lastCueSecondRef.current) {
        const fresh = force || n === cue.at;
        if (fresh && cue.at <= 33) {
          if (cue.at >= 30) setLedger("Internet expenses");
          else setLedger("");
          setStep(cue.at < 17 ? 0 : cue.at < 25 ? 1 : cue.at < 33 ? 2 : 3);
        }
        if (cue.id === "preview") {
          setLedger("Internet expenses");
          setStep(3);
          const k = Math.min(4, Math.max(0, Math.floor(((s - cue.at) * 5) / 8)));
          setScreen(k);
        }
        if (cue.id === "story") {
          setStoryIdx(Math.min(3, Math.max(0, Math.floor((n - cue.at) / 1.5))));
        }
        if (cue.id === "services" && (force || n % 2 === 1)) {
          setServiceIdx(Math.min(3, Math.max(0, Math.floor((n - cue.at) / 2))));
        }
        if (cue.id === "concepts") {
          const idx = Math.min(3, Math.max(0, Math.floor((n - cue.at) * 0.8)));
          const rail = railRef.current;
          if (rail && rail.firstElementChild) {
            const cardW = (rail.firstElementChild as HTMLElement).offsetWidth + 22;
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            rail.scrollTo({
              left: idx * cardW,
              behavior: force || reduced ? "instant" : "smooth",
            });
          }
        }
        if (fresh && cue.id !== "bridge") {
          const targetId =
            mobile && cue.id === "preview"
              ? "view"
              : mobile && cue.id === "services"
                ? "options"
                : cue.id;
          const el = document.getElementById(targetId);
          if (el) {
            jumpToEl(
              el,
              force,
              cue.id === "intro" || el.offsetHeight > window.innerHeight - 130
                ? "start"
                : "center"
            );
          }
        }
        lastCueSecondRef.current = n;
      }

      if (cue.id === "bridge" && bridgeRef.current) {
        const headerH = document.querySelector("header")?.offsetHeight ?? 74;
        const top = bridgeRef.current.offsetTop - headerH;
        const amount = Math.max(0, bridgeRef.current.offsetHeight - window.innerHeight + headerH);
        if (force || (n === 52 && lastBridgeSecRef.current !== 52) || s - cue.at > 1) {
          const progress = Math.max(0, Math.min(1, (s - cue.at - 1) / 5));
          window.scrollTo({
            top: top + amount * progress,
            behavior: !force && s - cue.at < 0.06 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "smooth"
              : "instant",
          });
        }
      }
      lastBridgeSecRef.current = n;

      if (s >= 80) {
        pauseTour();
      }
    },
    [jumpToEl, pauseTour]
  );

  const startTour = useCallback(
    (fromSec = 0) => {
      pauseTour();
      if (!tourOpen) {
        savedManualRef.current = { step, ledger, screen };
      }
      const startAt = fromSec >= 80 ? 0 : fromSec;
      setTourOpen(true);
      setTourPlaying(true);
      lastCueSecondRef.current = -1;
      applyTourFrame(startAt, true);
      tourBaseRef.current = performance.now() - startAt * 1000;

      const tick = () => {
        const elapsed = Math.min(80, (performance.now() - tourBaseRef.current) / 1000);
        applyTourFrame(elapsed, false);
        if (elapsed < 80) {
          tourRafRef.current = requestAnimationFrame(tick);
        } else {
          tourRafRef.current = null;
        }
      };
      tourRafRef.current = requestAnimationFrame(tick);
    },
    [applyTourFrame, ledger, pauseTour, screen, step, tourOpen]
  );

  const closeTour = useCallback(() => {
    pauseTour();
    setTourOpen(false);
    if (savedManualRef.current) {
      setStep(savedManualRef.current.step);
      setLedger(savedManualRef.current.ledger);
      setScreen(savedManualRef.current.screen);
      savedManualRef.current = null;
    }
    startTourBtnRef.current?.focus({ preventScroll: true });
  }, [pauseTour]);

  // Auto-pause on manual takeover, Escape to close, background tab pause
  useEffect(() => {
    if (!tourOpen) return undefined;

    const onInteract = (e: Event) => {
      if (e instanceof KeyboardEvent && e.key === "Escape") {
        closeTour();
        return;
      }
      const target = e.target as HTMLElement | null;
      if (tourPlaying && !target?.closest?.("[data-tour-dock]")) {
        pauseTour();
      }
    };

    const onVis = () => {
      if (document.hidden && tourPlaying) pauseTour();
    };

    window.addEventListener("wheel", onInteract, { passive: true });
    window.addEventListener("touchstart", onInteract, { passive: true });
    window.addEventListener("pointerdown", onInteract, { passive: true });
    window.addEventListener("keydown", onInteract);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      window.removeEventListener("wheel", onInteract);
      window.removeEventListener("touchstart", onInteract);
      window.removeEventListener("pointerdown", onInteract);
      window.removeEventListener("keydown", onInteract);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [closeTour, pauseTour, tourOpen, tourPlaying]);

  // Cleanup rAF on unmount
  useEffect(() => {
    return () => {
      if (tourRafRef.current !== null) cancelAnimationFrame(tourRafRef.current);
    };
  }, []);

  const activeTourLabel = useMemo(() => {
    const rev = [...TOUR_CUES].reverse().find((c) => tourSec >= c.at);
    return rev?.label ?? "Ventures";
  }, [tourSec]);

  // Reusable transaction rows
  const renderTxRows = (mapped = false) =>
    SAMPLE_ROWS.map((row, idx) => (
      <div
        key={row.description}
        style={{ animationDelay: `${idx * 120}ms` }}
        className="ed-v-up grid grid-cols-[1fr_auto] items-baseline gap-3 border-b border-current/20 py-3 text-sm"
      >
        <span className="min-w-0 break-words">
          {mapped
            ? row.mappedLabel ?? (ledger || "Review needed")
            : `${row.date}  ${row.description}`}
        </span>
        <span className="font-mono tabular-nums whitespace-nowrap">
          {formatSignedINR(row.amount)}
        </span>
      </div>
    ));

  return (
    <main id="main-content" className="bg-[#090909] text-[#f6f2e9]">
      {/* 00 · HERO — Fanned cards + opt-in guided tour trigger */}
      <section
        id="intro"
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        className={`relative flex min-h-[calc(100svh-74px)] flex-col justify-between overflow-hidden border-b border-white/15 bg-[radial-gradient(ellipse_at_76%_48%,#47191c_0%,#1c1011_28%,transparent_56%),#090909] px-[clamp(20px,5.5vw,84px)] pt-8 md:pt-10 ${tourOpen ? "pb-24 md:pb-24" : "pb-8 md:pb-10"}`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Ventures" }]} />
            <span className="hidden font-mono text-xs tracking-[0.1em] text-[#b8b4ad] uppercase sm:inline">
              {PROFILE.displayName}
            </span>
          </div>

          <div className="my-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-6">
              <h1 className="font-display ed-v-up text-[clamp(3.3rem,7.8vw,7.8rem)] leading-[0.94] font-bold tracking-[-0.065em] text-[#f6f2e9]">
                From ideas
                <br />
                to{" "}
                <span className="font-serif font-normal italic tracking-[-0.06em] text-[#ff625f]">
                  impact.
                </span>
              </h1>
              <p
                style={{ animationDelay: "160ms" }}
                className="ed-v-up mt-6 max-w-[38ch] text-[clamp(1rem,1.3vw,1.3rem)] leading-[1.58] text-[#c4c0b9]"
              >
                I’m building software for accountants and helping local businesses find their
                customers online.
              </p>
              <button
                ref={startTourBtnRef}
                type="button"
                onClick={() => startTour(0)}
                className="mt-8 inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-white/25 bg-[#f5f1e9] px-6 text-sm font-semibold text-[#090909] transition-colors hover:border-[#ff625f] hover:bg-[#ff625f] hover:text-[#090909] cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Play tour · 1:20</span>
              </button>
            </div>

            {/* Fanned interactive card stack */}
            <div className="flex justify-center lg:col-span-6">
              <div
                ref={stackRef}
                style={{
                  transform: "translate(var(--v-x, 0px), var(--v-y, 0px))",
                }}
                className="group/stack relative isolate aspect-[1.2] w-full max-w-[540px] transition-transform duration-300 ease-out"
              >
                {/* Cream SOZO Studio card */}
                <a
                  href="#studio"
                  style={{ animationDelay: "60ms" }}
                  className="ed-v-card-in absolute top-[4%] right-[3%] flex aspect-[1.75] w-[72%] rotate-[13deg] flex-col justify-between overflow-hidden rounded-[10px] bg-[linear-gradient(110deg,#e5ddcb,#fffdf6)] p-[4.5%] text-[#161513] shadow-[inset_0_1px_#ffffff99,0_2px_0_#635757,0_17px_38px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-[16deg] hover:-translate-y-3 group-hover/stack:rotate-[16deg] group-hover/stack:-translate-y-2 focus-visible:rotate-[16deg]"
                >
                  <span className="font-mono text-[clamp(8px,0.75vw,12px)] tracking-[0.12em] uppercase">
                    02 / Digital studio
                  </span>
                  <strong className="font-serif text-[clamp(2.4rem,5.4vw,4.6rem)] leading-none font-normal tracking-[-0.07em]">
                    SOZO
                  </strong>
                  <span className="font-mono text-[clamp(8px,0.75vw,12px)] tracking-[0.12em] uppercase">
                    The Art of Creation
                  </span>
                </a>

                {/* Middle crimson accent card */}
                <div
                  aria-hidden="true"
                  style={{ animationDelay: "120ms" }}
                  className="ed-v-card-in pointer-events-none absolute top-[32%] left-[15%] aspect-[1.75] w-[73%] rotate-[6deg] rounded-[10px] bg-[#da302c] shadow-[inset_0_1px_#ffffff60,0_14px_34px_rgba(0,0,0,0.5)]"
                />

                {/* Front black SOZO Connects card */}
                <a
                  href="#connect"
                  style={{ animationDelay: "180ms" }}
                  className="ed-v-card-in absolute bottom-[5%] left-[3%] flex aspect-[1.75] w-[72%] -rotate-[10deg] flex-col justify-between overflow-hidden rounded-[10px] border border-white/20 bg-[linear-gradient(130deg,#2e292a,#110f10_60%)] p-[4.5%] text-white shadow-[inset_0_1px_#ffffff50,0_2px_0_#635757,0_18px_40px_rgba(0,0,0,0.65)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-rotate-[14deg] hover:translate-y-2 group-hover/stack:-rotate-[13deg] group-hover/stack:translate-y-2 focus-visible:-rotate-[14deg]"
                >
                  <span className="relative z-10 font-mono text-[clamp(8px,0.75vw,12px)] tracking-[0.12em] text-[#e5e0d8] uppercase">
                    01 / Software
                  </span>
                  <strong className="font-display relative z-10 text-[clamp(1.4rem,3vw,2.7rem)] leading-[0.98] font-bold tracking-[-0.055em]">
                    SOZO
                    <br />
                    Connects
                    <span aria-hidden="true" className="text-[#ff625f]">
                      ●
                    </span>
                  </strong>
                  <span className="relative z-10 font-mono text-[clamp(8px,0.75vw,12px)] tracking-[0.12em] text-[#d5cfc7] uppercase">
                    In development
                  </span>

                  <svg
                    viewBox="0 0 400 400"
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-[20%] -right-[38%] h-[140%] w-[88%] -rotate-[30deg]"
                  >
                    <g
                      className={`ed-v-spin-fast ${!heroVisible || prefersReduced ? "ed-v-paused" : ""}`}
                    >
                      {Array.from({ length: 40 }, (_, i) => (
                        <ellipse
                          key={i}
                          cx="242"
                          cy="196"
                          rx={85 + i}
                          ry="159"
                          transform={`rotate(${i * 4} 200 200)`}
                          fill="none"
                          stroke="#ff4742"
                          strokeWidth="1.5"
                        />
                      ))}
                    </g>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-10">
            <a
              href="#connect"
              className="group flex items-center gap-4 border-t border-white/25 pt-4 pb-2 transition-colors hover:text-[#ff625f]"
            >
              <span className="font-mono text-[11px] tracking-[0.1em] text-[#b8b4ad] uppercase">
                01 / Product
              </span>
              <span className="font-display text-[clamp(1.1rem,1.65vw,1.7rem)] font-medium tracking-[-0.03em]">
                SOZO Connects
              </span>
              <ArrowDown
                className="ml-auto h-4 w-4 transition-transform group-hover:translate-y-1"
                aria-hidden="true"
              />
            </a>
            <a
              href="#studio"
              className="group flex items-center gap-4 border-t border-white/25 pt-4 pb-2 transition-colors hover:text-[#ff625f]"
            >
              <span className="font-mono text-[11px] tracking-[0.1em] text-[#b8b4ad] uppercase">
                02 / Studio
              </span>
              <span className="font-display text-[clamp(1.1rem,1.65vw,1.7rem)] font-medium tracking-[-0.03em]">
                SOZO
              </span>
              <ArrowDown
                className="ml-auto h-4 w-4 transition-transform group-hover:translate-y-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>

      {/* 01 · SOZO CONNECTS — Paper scan, extraction & manual ledger validation gate */}
      <section
        id="connect"
        ref={demoSectionRef}
        className="border-b border-white/15 bg-[radial-gradient(ellipse_at_66%_60%,#310d12,transparent_58%)] px-[clamp(20px,5.5vw,84px)] py-16 md:py-24"
      >
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold tracking-[0.1em] text-[#ff625f] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#ff625f]" aria-hidden="true" />
              <span>01 / Flagship product · In development</span>
            </p>
            <h2 className="font-display mt-5 text-[clamp(2.8rem,5.8vw,5.8rem)] leading-[0.94] font-bold tracking-[-0.06em]">
              SOZO
              <br />
              <span className="text-[#ff625f]">CONNECTS.</span>
            </h2>
            <p className="mt-5 max-w-[42ch] text-[1.02rem] leading-[1.65] text-[#c4c0b9]">
              Turn a bank statement into entries an accountant can review. Try three fictional
              transactions and decide where one of them belongs.
            </p>
            <p className="mt-3 max-w-[42ch] text-xs leading-[1.55] text-[#b4afa7]">
              Formerly Tally Connector — presented as one product preparing for public release.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={handleTrySample}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#f5f1e9] px-5 text-sm font-semibold text-[#090909] transition-colors hover:bg-[#ff625f] hover:text-[#090909] cursor-pointer"
              >
                <span>Try sample statement</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#story"
                className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-current pb-0.5 text-sm font-medium text-[#e9e4db] hover:text-[#ff625f]"
              >
                <span>Product journey</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div
            id="demo"
            ref={demoCardRef}
            className="scroll-mt-[90px] overflow-hidden rounded-[14px] border border-white/20 bg-[#101012] p-5 shadow-[0_36px_70px_rgba(0,0,0,0.45)] sm:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="font-display text-xl font-bold tracking-[-0.03em] text-[#f6f2e9]">
                SOZO Connects<span className="text-[#ff625f]">.</span>
              </strong>
              <span className="font-mono text-xs tracking-[0.08em] text-[#b8b4ad] uppercase">
                Fictional data
              </span>
            </div>

            {/* 4 workflow tabs with Export gated behind ledger choice */}
            <div
              role="group"
              aria-label="SOZO Connects workflow stages"
              className="mt-6 grid grid-cols-4 gap-1.5"
            >
              {DEMO_STEPS.map((label, idx) => {
                const active = idx === step;
                const locked = idx === 3 && !ledger;
                return (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={active}
                    disabled={locked}
                    onClick={() => selectStep(idx)}
                    className={[
                      "min-h-[44px] border-b-2 px-1 py-2.5 text-xs font-medium transition-colors sm:text-sm",
                      active
                        ? "border-[#ff625f] text-[#ff625f] font-semibold"
                        : locked
                          ? "cursor-not-allowed border-white/15 text-[#7a7672]"
                          : "cursor-pointer border-white/20 text-[#c4c0b9] hover:border-white/50 hover:text-white",
                    ].join(" ")}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Dynamic stage content */}
            <div className="grid min-h-[325px] content-center py-6" aria-live="polite">
              {step === 0 && (
                <div className="ed-v-up">
                  <div
                    className={`ed-v-float relative mx-auto w-[92%] max-w-[440px] -rotate-[2deg] bg-[#f6f2e9] p-5 text-[#181819] shadow-[7px_7px_#b4a9a6,-6px_-6px_#514346] sm:p-6 ${!demoVisible || prefersReduced ? "ed-v-paused" : ""}`}
                  >
                    <p className="font-mono text-[11px] tracking-[0.08em] text-[#554946] uppercase">
                      Sample bank / December
                    </p>
                    <h3 className="font-display mt-1 text-2xl font-bold tracking-[-0.04em] sm:text-3xl">
                      Statement
                    </h3>
                    <div className="mt-3 font-mono text-xs">{renderTxRows(false)}</div>
                    {!prefersReduced && (
                      <div
                        aria-hidden="true"
                        className={`ed-v-scan pointer-events-none absolute -left-[2%] h-[2px] w-[104%] bg-[#ff554e] shadow-[0_0_14px_3px_rgba(250,57,57,0.46)] ${!demoVisible ? "ed-v-paused" : ""}`}
                      />
                    )}
                  </div>
                  <p className="mt-6 text-center text-xs text-[#b8b4ad]">
                    Sample PDF · No file upload or parsing service
                  </p>
                </div>
              )}

              {step === 1 && (
                <div className="ed-v-up">
                  <p className="font-mono text-xs tracking-[0.08em] text-[#b8b4ad] uppercase">
                    03 / 03 rows extracted
                  </p>
                  <div className="mt-2">{renderTxRows(false)}</div>
                  <div className="mt-5 grid grid-cols-2 gap-4">
                    <div>
                      <span className="font-mono text-[11px] tracking-[0.08em] text-[#b8b4ad] uppercase">
                        Money in
                      </span>
                      <p className="font-display mt-1 text-2xl font-bold tabular-nums text-[#f6f2e9]">
                        {formatSignedINR(totals.inflow)}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[11px] tracking-[0.08em] text-[#b8b4ad] uppercase">
                        Money out
                      </span>
                      <p className="font-display mt-1 text-2xl font-bold tabular-nums text-[#f6f2e9]">
                        {formatSignedINR(totals.outflow)}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="ed-v-up space-y-3">
                  <p className="font-mono text-xs font-semibold tracking-[0.08em] text-[#ff625f] uppercase">
                    Review transaction 03
                  </p>
                  <h3 className="font-display text-2xl font-bold tracking-[-0.04em] sm:text-3xl">
                    NET / 619 &nbsp; −₹999
                  </h3>
                  <p className="text-sm text-[#c4c0b9]">
                    14 Dec · Monthly broadband bill. Which ledger should record this payment?
                  </p>
                  <label htmlFor="sozo-ledger-select" className="block pt-1 text-xs font-medium text-[#e9e4db]">
                    Ledger category
                  </label>
                  <select
                    id="sozo-ledger-select"
                    value={ledger}
                    onChange={(e) => setLedger(e.target.value)}
                    className="min-h-[46px] w-full rounded-[4px] border border-white/25 bg-[#1c1919] px-3.5 text-sm text-[#f6f2e9] focus-visible:border-[#ff625f]"
                  >
                    <option value="">Choose a ledger</option>
                    {LEDGER_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <p className="font-mono text-xs font-medium text-[#8ddbb5]">
                    {ledger ? "✓ Review complete" : "2 of 3 reviewed — choose a ledger to unlock Export"}
                  </p>
                </div>
              )}

              {step === 3 && (
                <div className="ed-v-up">
                  <p className="font-display text-lg font-bold text-[#8ddbb5]">
                    ✓ 3 transactions reviewed
                  </p>
                  <div className="mt-3">{renderTxRows(true)}</div>
                  <p className="mt-4 text-sm text-[#e9e4db]">
                    Net movement{" "}
                    <strong className="font-mono text-base font-bold tabular-nums text-[#f6f2e9]">
                      +{formatSignedINR(totals.net)}
                    </strong>
                  </p>
                  <p className="mt-1 font-mono text-[11px] tracking-[0.06em] text-[#b8b4ad] uppercase">
                    Export preview only · Nothing sent to Tally
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-white/25 px-4 text-sm font-medium text-[#f6f2e9] transition-colors hover:border-[#ff625f] hover:text-[#ff625f] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back</span>
              </button>

              <button
                ref={nextBtnRef}
                type="button"
                disabled={step === 2 && !ledger}
                onClick={handleNextStep}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#ff615b] px-5 text-sm font-semibold text-[#110807] transition-colors hover:bg-[#ff8a84] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
              >
                <span>
                  {step === 0
                    ? "Extract rows →"
                    : step === 1
                      ? "Review entries →"
                      : step === 2
                        ? "Preview export →"
                        : "Restart ↻"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · INTERFACE CONCEPT ("Inside Connects.") — synced with selected ledger */}
      <section
        id="preview"
        className="border-b border-white/15 bg-[#111113] px-[clamp(20px,5.5vw,84px)] py-16 md:py-24"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#ff625f] uppercase">
            Interface concept / sample data
          </p>
          <h2 className="font-display mt-3 text-[clamp(2.6rem,5.2vw,5.2rem)] leading-[0.98] font-bold tracking-[-0.055em]">
            Inside{" "}
            <span className="font-serif font-normal italic text-[#f6f2e9]">Connects.</span>
          </h2>

          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div
              role="group"
              aria-label="Interface concept views"
              className="flex flex-wrap gap-2 lg:col-span-4 lg:flex-col lg:gap-0 lg:border-b lg:border-white/20"
            >
              {PREVIEW_SCREENS.map((label, idx) => {
                const active = idx === screen;
                return (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setScreen(idx)}
                    className={[
                      "flex min-h-[48px] items-center justify-between gap-3 px-3 py-2 text-left text-sm transition-colors cursor-pointer lg:w-full lg:border-t lg:border-white/20 lg:px-0 lg:py-4 lg:text-base",
                      active
                        ? "text-[#ff625f] font-semibold"
                        : "text-[#d5d0c7] hover:text-[#ff625f]",
                    ].join(" ")}
                  >
                    <span>
                      <span className="mr-3 hidden font-mono text-xs text-[#b8b4ad] lg:inline">
                        0{idx + 1}
                      </span>
                      {label}
                    </span>
                    <ArrowUpRight className="hidden h-4 w-4 shrink-0 lg:inline" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <div
              id="view"
              aria-live="polite"
              className="min-h-[340px] scroll-mt-[90px] rounded-[14px] border border-white/20 bg-[#101012] p-5 shadow-[0_32px_64px_rgba(0,0,0,0.4)] sm:p-8 lg:col-span-8"
            >
              <div key={screen} className="ed-v-up">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4">
                  <strong className="font-display text-xl font-bold tracking-[-0.03em]">
                    {PREVIEW_SCREENS[screen]}
                  </strong>
                  <span className="font-mono text-xs tracking-[0.08em] text-[#b8b4ad] uppercase">
                    Dec / Sample
                  </span>
                </div>

                {screen === 0 && (
                  <div className="mt-6">
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <span className="font-mono text-[11px] text-[#b8b4ad] uppercase">Inflow</span>
                        <p className="font-display mt-1 text-xl font-bold tabular-nums sm:text-2xl">
                          {formatSignedINR(totals.inflow)}
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[11px] text-[#b8b4ad] uppercase">Outflow</span>
                        <p className="font-display mt-1 text-xl font-bold tabular-nums sm:text-2xl">
                          {formatSignedINR(totals.outflow)}
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[11px] text-[#b8b4ad] uppercase">Net</span>
                        <p className="font-display mt-1 text-xl font-bold tabular-nums text-[#8ddbb5] sm:text-2xl">
                          {formatSignedINR(totals.net)}
                        </p>
                      </div>
                    </div>
                    <div className="mt-7 border-t border-white/15 pt-5">
                      <p className="mb-3 font-mono text-[11px] tracking-[0.08em] text-[#b8b4ad] uppercase">
                        Daily transaction size (absolute amounts)
                      </p>
                      <div
                        aria-hidden="true"
                        className="flex h-[112px] items-end gap-[4%] bg-[repeating-linear-gradient(rgba(255,255,255,0.08)_0_1px,transparent_1px_33%)]"
                      >
                        {[
                          { h: 6, label: "12 Dec" },
                          { h: 100, label: "13 Dec" },
                          { h: 3, label: "14 Dec" },
                        ].map((bar) => (
                          <div key={bar.label} className="flex h-full flex-1 flex-col justify-end">
                            <div
                              style={{ height: `${bar.h}%` }}
                              className="ed-v-grow w-full bg-gradient-to-b from-[#ff706d] to-[#8e222f]"
                            />
                          </div>
                        ))}
                      </div>
                      <div className="mt-2.5 flex gap-[4%] font-mono text-[11px] tracking-[0.06em] text-[#c4c0b9] uppercase">
                        <span className="flex-1 text-center">12 Dec · ₹2,500</span>
                        <span className="flex-1 text-center">13 Dec · ₹45,000</span>
                        <span className="flex-1 text-center">14 Dec · ₹999</span>
                      </div>
                    </div>
                  </div>
                )}

                {screen === 1 && (
                  <div className="mt-6">
                    <h3 className="font-display text-2xl font-bold">December.pdf</h3>
                    <p className="mt-1 text-sm text-[#c4c0b9]">1 page · 3 rows recognized (sample)</p>
                    <div className="mt-4">{renderTxRows(false)}</div>
                  </div>
                )}

                {screen === 2 && (
                  <div className="mt-6">
                    {renderTxRows(false)}
                    <p className="mt-4 text-sm text-[#c4c0b9]">
                      {ledger
                        ? `All rows reviewed (NET / 619 → ${ledger}).`
                        : "NET / 619 still needs a ledger category."}
                    </p>
                  </div>
                )}

                {screen === 3 && (
                  <div className="mt-6">
                    {renderTxRows(true)}
                    <p className="mt-4 text-sm text-[#c4c0b9]">
                      Categories follow your selection in the interactive statement demo above.
                    </p>
                  </div>
                )}

                {screen === 4 && (
                  <div className="mt-6">
                    {ledger ? (
                      <>
                        {renderTxRows(true)}
                        <p className="mt-4 font-mono text-xs text-[#8ddbb5] uppercase">
                          3 entries ready for review · Preview only
                        </p>
                      </>
                    ) : (
                      <div className="space-y-4">
                        <p className="text-sm text-[#e9e4db]">
                          One entry still needs a ledger before export preview is unlocked.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setStep(2);
                            jumpToEl(demoCardRef.current);
                          }}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[#ff625f] px-4 text-sm font-semibold text-[#ff625f] hover:bg-[#ff625f] hover:text-[#110807] cursor-pointer"
                        >
                          <span>Review entry ↑</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · PRODUCT JOURNEY ("4 milestones") */}
      <section
        id="story"
        className="border-b border-white/15 bg-[#090909] px-[clamp(20px,5.5vw,84px)] py-16 md:py-24"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#ff625f] uppercase">
            Product journey
          </p>
          <h2 className="font-display mt-5 max-w-[20ch] text-[clamp(2rem,4.4vw,4.5rem)] leading-[1.1] font-bold tracking-[-0.05em]">
            Why should an accountant have to type the{" "}
            <span className="font-serif font-normal italic text-[#ff625f]">
              same transaction
            </span>{" "}
            twice?
          </h2>

          <div
            role="group"
            aria-label="SOZO Connects product journey milestones"
            className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5"
          >
            {STORY_MILESTONES.map((m, idx) => {
              const active = idx === storyIdx;
              return (
                <button
                  key={m.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setStoryIdx(idx)}
                  className={[
                    "min-h-[52px] border-t-2 py-4 text-left font-mono text-xs tracking-[0.06em] uppercase transition-colors cursor-pointer sm:text-sm",
                    active
                      ? "border-[#ff625f] text-[#ff625f] font-semibold"
                      : "border-white/25 text-[#c4c0b9] hover:border-white/60 hover:text-white",
                  ].join(" ")}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="mt-6 min-h-[72px] max-w-[54ch] text-[1.05rem] leading-[1.65] text-[#c4c0b9]"
          >
            {STORY_MILESTONES[storyIdx].note}
          </p>

          <Link
            href="/ventures/sozo-connects"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 border-b border-[#f6f2e9] pb-1 text-sm font-semibold text-[#f6f2e9] transition-colors hover:border-[#ff625f] hover:text-[#ff625f]"
          >
            <span>Explore SOZO Connects</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 04 · STICKY CREAM PAPER SCROLL BRIDGE (native scroll, zero interception!) */}
      <div
        id="bridge"
        ref={bridgeRef}
        aria-hidden="true"
        className={[
          "relative bg-[#090909]",
          prefersReduced ? "h-[34svh]" : "h-[112svh] md:h-[125svh]",
        ].join(" ")}
      >
        <div
          className={[
            "grid place-items-center overflow-hidden",
            prefersReduced
              ? "h-full"
              : "sticky top-[68px] h-[calc(100svh-68px)] md:top-[74px] md:h-[calc(100svh-74px)]",
          ].join(" ")}
        >
          <motion.div
            style={
              prefersReduced
                ? undefined
                : { rotate: bridgeRotate, scaleX: bridgeScaleX, scaleY: bridgeScaleY }
            }
            className="absolute inset-0 bg-[#f1ede2]"
          />
          <motion.span
            style={prefersReduced ? undefined : { rotate: bridgeRotate }}
            className="relative font-serif text-[clamp(3.2rem,10vw,11rem)] leading-none tracking-[-0.07em] text-[#111111]"
          >
            SOZO
          </motion.span>
        </div>
      </div>

      {/* Cream studio wrapper so SiteHeader stays inverted across all 4 cream chapters */}
      <div data-theme-chapter="cream" className="theme-cream bg-[#f1ede2] text-[#1b1815]">
      {/* 05 · SOZO DIGITAL STUDIO CREAM CHAPTER */}
      <section
        id="studio"
        ref={studioRef}
        className="relative overflow-hidden border-b border-[#20160b]/25 bg-[#f1ede2] px-[clamp(20px,5.5vw,84px)] py-20 text-[#1b1815] md:py-28"
      >
        <div className="relative mx-auto w-full max-w-[1440px]">
          <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#504a42] uppercase">
            02 / Digital studio · Hyderabad, India
          </p>
          <h2 className="mt-6 font-serif text-[clamp(4.4rem,16vw,13rem)] leading-[0.86] font-normal tracking-[-0.08em] text-[#1b1815]">
            SOZO
          </h2>
          <h3 className="mt-2 font-serif text-[clamp(1.9rem,4.2vw,3.6rem)] leading-[1.2] font-normal italic tracking-[-0.05em] text-[#1b1815]">
            The Art of Creation.
          </h3>
          <p className="relative z-10 mt-6 max-w-[44ch] text-[1.05rem] leading-[1.68] text-[#504a42]">
            We help people find a local business, see what it offers, and get in touch. Our team
            brings websites, Google Business Profiles, and photography together.
          </p>
          <div className="relative z-10 mt-8 flex flex-wrap items-center gap-5">
            <a
              href="https://www.workwithsozo.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#191815] px-6 text-sm font-semibold text-[#f1ede2] transition-colors hover:bg-[#96231e]"
            >
              <span>Visit the studio</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#1b1815] pb-0.5 text-sm font-semibold text-[#1b1815] hover:border-[#96231e] hover:text-[#96231e]"
            >
              <span>Our services</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <Link
              href="/ventures/sozo"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#504a42] hover:text-[#96231e]"
            >
              <span>Studio overview</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* 88-ellipse fine crimson rosette */}
          <svg
            viewBox="0 0 400 400"
            aria-hidden="true"
            className="pointer-events-none mx-auto mt-10 block w-[72%] max-w-[460px] text-[#aa2c24] md:absolute md:top-1/2 md:right-0 md:mt-0 md:w-[40%] md:-translate-y-1/2"
          >
            <g
              className={`ed-v-spin-slow ${!studioVisible || prefersReduced ? "ed-v-paused" : ""}`}
            >
              {Array.from({ length: 88 }, (_, i) => (
                <ellipse
                  key={i}
                  cx="200"
                  cy="129"
                  rx="60"
                  ry="121"
                  transform={`rotate(${(i * 360) / 88} 200 200)`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.8"
                />
              ))}
            </g>
          </svg>
        </div>
      </section>

      {/* 06 · STUDIO SERVICES ("How we help.") */}
      <section
        id="services"
        className="theme-cream border-b border-[#20160b]/25 bg-[#f1ede2] px-[clamp(20px,5.5vw,84px)] py-20 text-[#1b1815] md:py-28"
      >
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#504a42] uppercase">
              Studio / Services
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.6rem,5.2vw,5.2rem)] leading-[0.98] font-bold tracking-[-0.055em]">
              How we{" "}
              <span className="font-serif font-normal italic text-[#1b1815]">help.</span>
            </h2>

            <div
              id="options"
              role="group"
              aria-label="SOZO studio services"
              className="mt-8 border-b border-[#20160b]/25"
            >
              {STUDIO_SERVICES.map((svc, idx) => {
                const active = idx === serviceIdx;
                return (
                  <button
                    key={svc.name}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setServiceIdx(idx)}
                    className={[
                      "flex min-h-[56px] w-full items-center justify-between gap-4 border-t border-[#20160b]/25 py-4 text-left text-base font-medium transition-colors cursor-pointer sm:text-lg",
                      active ? "text-[#96231e] font-semibold" : "text-[#1b1815] hover:text-[#96231e]",
                    ].join(" ")}
                  >
                    <span>{svc.name}</span>
                    <span className="font-mono text-xs tracking-[0.06em] uppercase text-[#504a42]">
                      {svc.badge}
                    </span>
                  </button>
                );
              })}
            </div>

            <p aria-live="polite" className="mt-6 min-h-[72px] max-w-[44ch] text-[1rem] leading-[1.65] text-[#504a42]">
              {STUDIO_SERVICES[serviceIdx].copy}
            </p>
          </div>

          <div className="relative grid aspect-[1.45] place-items-center overflow-hidden bg-[#e5decf] text-[#a32a20] lg:col-span-7">
            <ServicePosterArt index={serviceIdx} />
            <span className="absolute bottom-4 left-5 font-mono text-xs tracking-[0.1em] text-[#504a42] uppercase">
              0{serviceIdx + 1} / {STUDIO_SERVICES[serviceIdx].name}
            </span>
          </div>
        </div>
      </section>

      {/* 07 · FICTIONAL CONCEPT GALLERY ("Local stories.") */}
      <section
        id="concepts"
        className="theme-cream border-b border-[#20160b]/25 bg-[#f1ede2] px-[clamp(20px,5.5vw,84px)] py-20 text-[#1b1815] md:py-28"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#504a42] uppercase">
              Studio concepts / Fictional businesses
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous concept"
                onClick={() => stepGallery(-1)}
                className="grid h-11 w-11 place-items-center rounded-[4px] border border-[#20160b]/30 text-[#1b1815] transition-colors hover:border-[#96231e] hover:text-[#96231e] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next concept"
                onClick={() => stepGallery(1)}
                className="grid h-11 w-11 place-items-center rounded-[4px] border border-[#20160b]/30 text-[#1b1815] transition-colors hover:border-[#96231e] hover:text-[#96231e] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <h2 className="font-display mt-4 text-[clamp(2.6rem,5.2vw,5.2rem)] leading-[0.98] font-bold tracking-[-0.055em]">
            Local{" "}
            <span className="font-serif font-normal italic text-[#1b1815]">stories.</span>
          </h2>

          <div
            ref={railRef}
            tabIndex={0}
            aria-label="Studio concept gallery"
            onKeyDown={handleRailKeyDown}
            onPointerDown={handleRailPointerDown}
            onPointerMove={handleRailPointerMove}
            onLostPointerCapture={handleRailPointerEnd}
            className="ed-v-scrollbar-none mt-10 flex cursor-grab snap-x snap-mandatory gap-[22px] overflow-x-auto pb-2 touch-pan-x"
          >
            {CONCEPTS.map((c) => (
              <div
                key={c.id}
                className="w-[88%] shrink-0 snap-start select-none sm:w-[46%]"
              >
                <div
                  style={{ backgroundColor: c.bg, color: c.fg }}
                  className="relative flex aspect-[1.62] flex-col justify-between overflow-hidden p-[6%]"
                >
                  <span className="relative z-10 font-mono text-xs tracking-[0.1em] uppercase">
                    {c.index} / Concept
                  </span>
                  <strong className="relative z-10 whitespace-pre-line font-serif text-[clamp(2.2rem,4.3vw,4.3rem)] leading-[1.06] font-normal tracking-[-0.05em]">
                    {c.title}
                  </strong>
                  <svg
                    viewBox="0 0 300 300"
                    fill="currentColor"
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-[4%] bottom-0 w-[56%] opacity-90"
                  >
                    <ConceptArtwork id={c.id} />
                  </svg>
                </div>
                <p className="mt-3 text-sm text-[#504a42]">{c.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 08 · CLOSING */}
      <section
        id="end"
        className={`theme-cream bg-[#f1ede2] px-[clamp(20px,5.5vw,84px)] py-20 text-center text-[#1b1815] md:py-28 ${tourOpen ? "pb-32" : ""}`}
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <h2 className="font-display text-[clamp(2.8rem,9vw,8.5rem)] leading-[0.95] font-bold tracking-[-0.06em]">
            Have an{" "}
            <span className="font-serif font-normal italic text-[#96231e]">idea?</span>
          </h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
            <a
              href="https://www.workwithsozo.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#191815] px-6 text-sm font-semibold text-[#f1ede2] transition-colors hover:bg-[#96231e]"
            >
              <span>Visit SOZO</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#1b1815] pb-0.5 text-sm font-semibold text-[#1b1815] hover:border-[#96231e] hover:text-[#96231e]"
            >
              <span>Start a conversation</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <a
              href="#intro"
              className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#1b1815]/50 pb-0.5 text-sm font-medium text-[#504a42] hover:border-[#96231e] hover:text-[#96231e]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      </div>

      {/* OPT-IN GUIDED TOUR DOCK (hidden until user clicks "Play tour · 1:20") */}
      {tourOpen && (
        <div
          data-tour-dock
          role="region"
          aria-label="Guided Ventures tour controls"
          className="fixed inset-x-0 bottom-0 z-50 flex select-none items-center gap-3 border-t border-white/25 bg-[#101012]/95 px-[clamp(12px,4vw,48px)] py-3 text-white backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => (tourPlaying ? pauseTour() : startTour(tourSec))}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-[4px] border border-white/25 px-3 text-xs font-semibold hover:border-[#ff625f] hover:text-[#ff625f] cursor-pointer"
          >
            {tourPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>{tourSec >= 80 ? "Replay" : "Play"}</span>
              </>
            )}
          </button>

          <span className="hidden min-w-[128px] font-mono text-[11px] tracking-[0.08em] text-[#b8b4ad] uppercase md:inline">
            {activeTourLabel}
          </span>

          <input
            type="range"
            aria-label="Tour time in seconds"
            min={0}
            max={80}
            value={Math.floor(tourSec)}
            onChange={(e) => {
              pauseTour();
              applyTourFrame(Number(e.target.value), true);
            }}
            className="min-w-[32px] flex-1 accent-[#ff625f] cursor-pointer"
          />

          <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#e9e4db]">
            {formatClock(tourSec)} / 1:20
          </span>

          <button
            type="button"
            aria-label="Restart tour"
            onClick={() => startTour(0)}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-[4px] border border-white/25 hover:border-[#ff625f] hover:text-[#ff625f] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Close tour"
            onClick={closeTour}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-[4px] border border-white/25 hover:border-[#ff625f] hover:text-[#ff625f] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </main>
  );
}
