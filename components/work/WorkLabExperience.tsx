"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, ArrowUpRight, Pause, Play, RotateCcw, X } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/EditorialPrimitives";
import { runSampleSql, type SqlResult } from "@/lib/sql-sample-engine";

const FILTERS = [
  "All work",
  "Data engineering",
  "Analytics",
  "Applications",
  "AI & ML",
] as const;

type FilterCat = (typeof FILTERS)[number];

const CITIES = [
  { name: "Hyderabad", temp: 29, rh: 42 },
  { name: "Bengaluru", temp: 24, rh: 47 },
  { name: "Chennai", temp: 32, rh: 52 },
  { name: "Mumbai", temp: 30, rh: 57 },
  { name: "Delhi", temp: 27, rh: 62 },
  { name: "Pune", temp: 26, rh: 67 },
  { name: "Kochi", temp: 31, rh: 72 },
  { name: "Kolkata", temp: 28, rh: 77 },
  { name: "Ahmedabad", temp: 33, rh: 82 },
  { name: "Jaipur", temp: 30, rh: 87 },
] as const;

const WEATHER_STAGES = [
  {
    short: "API",
    title: "01 / 08 · Weather API",
    desc: "Receive a city forecast payload from public weather and air quality feeds.",
  },
  {
    short: "Python",
    title: "02 / 08 · Python producer",
    desc: "Attach city metadata and observation timestamp to the raw JSON.",
  },
  {
    short: "Kafka",
    title: "03 / 08 · Kafka topic",
    desc: "Publish the structured event for downstream consumers.",
  },
  {
    short: "Bronze",
    title: "04 / 08 · Bronze · raw",
    desc: "Persist the original payload intact for replay and auditing.",
  },
  {
    short: "Silver",
    title: "05 / 08 · Silver · cleaned",
    desc: "Validate numeric bounds, types, and normalize city names.",
  },
  {
    short: "Gold",
    title: "06 / 08 · Gold · aggregated",
    desc: "Compute city-level daily averages across hourly readings.",
  },
  {
    short: "Postgres",
    title: "07 / 08 · PostgreSQL",
    desc: "Store curated city summaries for fast analytical SQL queries.",
  },
  {
    short: "Streamlit",
    title: "08 / 08 · Streamlit",
    desc: "Serve the live dashboard comparing weather and air quality trends.",
  },
] as const;

const LAKE_LAYERS = [
  {
    name: "Bronze",
    sub: "Bronze / raw JSON",
    body: '{"id": 12, "amount": "480"}\n{"id": 12, "amount": "480"}\n{"id": 13, "amount": "320"}',
    color: "#c27545",
    top: "58%",
  },
  {
    name: "Silver",
    sub: "Silver / unique orders",
    body: "Order 12   ₹480\nOrder 13   ₹320\n1 duplicate removed",
    color: "#93afc4",
    top: "33%",
  },
  {
    name: "Gold",
    sub: "Gold / sales total",
    body: "2 valid orders   ₹800 revenue\n₹400 average order value",
    color: "#e5ae43",
    top: "8%",
  },
] as const;

const SQL_EXAMPLES = [
  "SELECT city, COUNT(*) AS orders\nFROM orders\nGROUP BY city\nORDER BY orders DESC;",
  "SELECT city, SUM(amount) AS sales\nFROM orders\nGROUP BY city\nORDER BY sales DESC;",
  "SELECT * FROM orders\nORDER BY amount DESC LIMIT 5;",
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_INITIALS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

const SCHEMA_RELS = [
  { name: "Sales", detail: "fact_sales → customer_key, product_key, order_date, amount" },
  { name: "Customers", detail: "dim_customers.customer_key ← fact_sales.customer_key" },
  { name: "Products", detail: "dim_products.product_key ← fact_sales.product_key" },
] as const;

const NLP_STAGES = [
  "Input → City opens new library",
  "Tokens → city / opens / new / library",
  "Encoding → token IDs → embeddings",
  "LSTM → classification score → review",
] as const;

const TOUR_SCENES = [
  { start: 0, id: "work-top", label: "Overview" },
  { start: 4, id: "weather", label: "WeatherStream" },
  { start: 16, id: "lake", label: "DineDash" },
  { start: 25, id: "sql", label: "SQL Terminal" },
  { start: 34, id: "bi", label: "Financials" },
  { start: 42, id: "ai", label: "Edge AI" },
  { start: 50, id: "archive", label: "Archive" },
  { start: 57, id: "work-end", label: "Contact" },
] as const;

const formatINR = (val: number) => `₹${val.toLocaleString("en-IN")}`;

export function WorkLabExperience() {
  const heroRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pipeTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const visionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tourTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const savedUserSqlRef = useRef<string | null>(null);

  const [filter, setFilter] = useState<FilterCat>("All work");

  // WeatherStream
  const [cityIdx, setCityIdx] = useState(0);
  const [weatherStage, setWeatherStage] = useState(0);

  // DineDash
  const [lakeIdx, setLakeIdx] = useState(0);

  // SQL Terminal Pro (CSP-safe disposable 36-row engine)
  const [sqlText, setSqlText] = useState(SQL_EXAMPLES[0]);
  const [sqlExIdx, setSqlExIdx] = useState(0);
  const [sqlResult, setSqlResult] = useState<SqlResult>(() => runSampleSql(SQL_EXAMPLES[0]));

  // Financial Performance
  const [biYearIdx, setBiYearIdx] = useState(0); // 0=2026, 1=2025
  const [biRegionIdx, setBiRegionIdx] = useState(0); // 0=All, 1=South, 2=North
  const [selectedMonth, setSelectedMonth] = useState(0);

  // Wildlife Detection
  const [visionStage, setVisionStage] = useState<0 | 1 | 2>(0);

  // Archive mini-demos
  const [schemaIdx, setSchemaIdx] = useState(0);
  const [nlpIdx, setNlpIdx] = useState(0);
  const [audIdx, setAudIdx] = useState(0);

  // Optional guided tour dock (hidden by default)
  const [tourOpen, setTourOpen] = useState(false);
  const [tourPlaying, setTourPlaying] = useState(false);
  const [tourSecond, setTourSecond] = useState(0);
  const lastTourSceneRef = useRef<string>("");

  const isVisible = (cat: Exclude<FilterCat, "All work">) =>
    filter === "All work" || filter === cat;

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (pipeTimerRef.current) clearInterval(pipeTimerRef.current);
      if (visionTimerRef.current) clearTimeout(visionTimerRef.current);
      if (tourTimerRef.current) clearInterval(tourTimerRef.current);
    };
  }, []);

  // Interactive 68-strand canvas particle wave behind Work hero
  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = heroRef.current;
    if (!canvas || !hero) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let mx = 0;
    let my = 0;
    let lastDraw = 0;
    let visible = true;
    let rafId = 0;

    const resize = () => {
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * 1.4));
      canvas.height = Math.max(1, Math.floor(canvas.clientHeight * 1.4));
      draw(0);
    };

    const draw = (ms: number) => {
      const w = canvas.width;
      const h = canvas.height;
      const mobile = window.innerWidth <= 850;
      ctx.clearRect(0, 0, w, h);

      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(mobile ? 0 : 0.27, "rgba(69,148,224,0)");
      grad.addColorStop(0.67, "#6bbcff");
      grad.addColorStop(0.85, "#b5f7ff");
      grad.addColorStop(1, "#438be8");
      ctx.strokeStyle = grad;
      ctx.fillStyle = grad;

      const phase = ms * 0.0006;
      const amp = mobile ? 0.12 : 0.28;

      for (let j = 0; j < 68; j++) {
        const z = j / 67 - 0.5;
        ctx.beginPath();
        ctx.lineWidth = j % 8 ? 1 : 2;
        ctx.globalAlpha = 0.22 + 0.5 * (1 - Math.abs(z * 2));
        for (let k = 0; k <= 140; k++) {
          const x = k / 140;
          const y =
            (mobile ? 0.8 : 0.53) +
            amp *
              (Math.sin(x * 10 + phase + z * 2 + mx) * 0.68 +
                Math.sin(x * 5 - phase * 0.65 + z * 4) * 0.47 +
                z * 0.75 +
                my * 0.5);
          ctx.lineTo(w * x, h * y);
          if ((k + j * 53) % 73 === 0) ctx.fillRect(w * x, h * y, 3, 3);
        }
        ctx.stroke();
      }

      for (let i = 0; i < 160; i++) {
        const x = (i * 0.618 + ms * 0.000013) % 1;
        ctx.globalAlpha = 0.55 + 0.35 * Math.sin(i + phase);
        ctx.fillRect(x * w, (mobile ? 0.68 : 0) * h + ((i * 0.317) % 1) * h * (mobile ? 0.32 : 1), (i % 3) + 1, 2);
      }
      ctx.globalAlpha = 1;
    };

    const loop = (ms: number) => {
      if (visible && !motionQuery.matches && ms - lastDraw > 32) {
        draw(ms);
        lastDraw = ms;
      }
      rafId = requestAnimationFrame(loop);
    };

    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    io.observe(canvas);

    resize();
    window.addEventListener("resize", resize, { passive: true });
    hero.addEventListener("pointermove", onPointerMove);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
      hero.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  // WeatherStream computed sparkline & payload
  const city = CITIES[cityIdx];
  const weatherPoints = useMemo(
    () =>
      Array.from({ length: 24 }, (_, k) => [
        k * 26,
        Math.round(70 + 36 * Math.cos((k - 3) * 0.29) + Math.sin(k * 1.3 + cityIdx) * 10 - cityIdx),
      ]),
    [cityIdx]
  );
  const weatherLine = `M${weatherPoints.map((pt) => pt.join(",")).join(" L")}`;
  const markerPt = weatherPoints[Math.round((weatherStage * 23) / 7)];
  const weatherPayloads = [
    JSON.stringify({ temp_c: city.temp, humidity: city.rh }),
    `${city.name} · 14:00 · ${city.temp} °C`,
    "weather.forecasts → consumer",
    `raw / ${city.name.toLowerCase()} / 14.json`,
    `${city.name} | ${city.temp}.0 °C | ${city.rh}%`,
    `AVG(temp_c) = ${(city.temp - 3.2).toFixed(1)} °C`,
    "daily_weather → 1 row",
    `${city.name} · daily mean ${(city.temp - 3.2).toFixed(1)} °C`,
  ];

  const runWeatherPipeline = () => {
    if (pipeTimerRef.current) clearInterval(pipeTimerRef.current);
    setWeatherStage(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setWeatherStage(7);
      return;
    }
    let s = 0;
    pipeTimerRef.current = setInterval(() => {
      s += 1;
      setWeatherStage(s);
      if (s >= 7 && pipeTimerRef.current) {
        clearInterval(pipeTimerRef.current);
        pipeTimerRef.current = null;
      }
    }, 950);
  };

  // Financial Performance chart calculation (illustrative)
  const chartData = useMemo(() => {
    const bars = MONTHS.map((label, i) => {
      const south = 41000 + Math.round(14000 * Math.sin(i * 2 + biYearIdx)) + i * 2700 - biYearIdx * 7000;
      const north = 32000 + Math.round(10000 * Math.cos(i + biYearIdx)) + i * 1400 - biYearIdx * 3000;
      const sales = biRegionIdx === 0 ? south + north : biRegionIdx === 1 ? south : north;
      const p = Math.round(sales * (0.15 + ((i + biRegionIdx + biYearIdx) % 5) * 0.02));
      return {
        label,
        initial: MONTH_INITIALS[i],
        sales,
        profit: p,
        pctHeight: Math.max(8, Math.round((sales / 150000) * 100)),
      };
    });
    const rev = bars.reduce((sum, b) => sum + b.sales, 0);
    const profit = bars.reduce((sum, b) => sum + b.profit, 0);
    return { bars, rev, profit, margin: ((100 * profit) / rev).toFixed(1) };
  }, [biYearIdx, biRegionIdx]);

  const activeBar = chartData.bars[selectedMonth];

  const executeSql = (query = sqlText) => {
    setSqlResult(runSampleSql(query));
  };

  const cycleSqlExample = (idx: number) => {
    setSqlExIdx(idx);
    const nextQ = SQL_EXAMPLES[idx];
    setSqlText(nextQ);
    setSqlResult(runSampleSql(nextQ));
  };

  const runScan = () => {
    if (visionTimerRef.current) clearTimeout(visionTimerRef.current);
    setVisionStage(1);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisionStage(2);
      return;
    }
    visionTimerRef.current = setTimeout(() => setVisionStage(2), 2100);
  };

  // Optional Guided Tour helpers
  const stopTour = useCallback(() => {
    setTourPlaying(false);
    if (tourTimerRef.current) {
      clearInterval(tourTimerRef.current);
      tourTimerRef.current = null;
    }
  }, []);

  const closeTour = useCallback(() => {
    stopTour();
    setTourOpen(false);
    if (savedUserSqlRef.current !== null) {
      setSqlText(savedUserSqlRef.current);
      setSqlResult(runSampleSql(savedUserSqlRef.current));
      savedUserSqlRef.current = null;
    }
  }, [stopTour]);

  const applyTourFrame = useCallback((s: number, instant = false) => {
    setTourSecond(s);
    const sceneIdx = [...TOUR_SCENES].reverse().findIndex((sc) => s >= sc.start);
    const scene =
      TOUR_SCENES[sceneIdx === -1 ? 0 : TOUR_SCENES.length - 1 - sceneIdx];

    if (instant || scene.id !== lastTourSceneRef.current) {
      lastTourSceneRef.current = scene.id;
      setFilter("All work");
      const el = document.getElementById(scene.id);
      if (el) {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollIntoView({ block: "start", behavior: reduced || instant ? "instant" : "smooth" });
      }
    }

    if (scene.id === "weather") {
      setWeatherStage(Math.min(7, Math.floor((s - 4) * 0.72)));
    } else if (scene.id === "lake") {
      setLakeIdx(Math.min(2, Math.floor((s - 16) / 3)));
    } else if (scene.id === "sql") {
      if (savedUserSqlRef.current === null) savedUserSqlRef.current = sqlText;
      const ex = Math.min(2, Math.floor((s - 25) / 3));
      if (instant || s % 3 === 1) {
        setSqlExIdx(ex);
        setSqlText(SQL_EXAMPLES[ex]);
        setSqlResult(runSampleSql(SQL_EXAMPLES[ex]));
      }
    } else if (scene.id === "bi") {
      setBiRegionIdx(Math.min(2, Math.floor((s - 34) / 3)));
    } else if (scene.id === "ai") {
      setVisionStage(s < 44 ? 0 : s < 48 ? 1 : 2);
    }

    if (s >= 60) {
      stopTour();
    }
  }, [sqlText, stopTour]);

  const startTour = useCallback(() => {
    if (pipeTimerRef.current) clearInterval(pipeTimerRef.current);
    if (visionTimerRef.current) clearTimeout(visionTimerRef.current);
    setTourOpen(true);
    setTourPlaying(true);
    const startSec = tourSecond >= 60 ? 0 : tourSecond;
    applyTourFrame(startSec, true);
    let cur = startSec;
    if (tourTimerRef.current) clearInterval(tourTimerRef.current);
    tourTimerRef.current = setInterval(() => {
      cur += 1;
      applyTourFrame(cur, false);
      if (cur >= 60 && tourTimerRef.current) {
        clearInterval(tourTimerRef.current);
        tourTimerRef.current = null;
      }
    }, 1000);
  }, [applyTourFrame, tourSecond]);

  const activeTourScene = useMemo(() => {
    const rev = [...TOUR_SCENES].reverse().find((sc) => tourSecond >= sc.start);
    return rev?.label ?? "Overview";
  }, [tourSecond]);

  // Pause tour automatically on manual wheel/touch/visibility change
  useEffect(() => {
    if (!tourPlaying) return undefined;
    const onManual = (e: Event) => {
      if ((e.target as HTMLElement | null)?.closest?.("[data-tour-dock]")) return;
      stopTour();
    };
    const onVis = () => {
      if (document.hidden) stopTour();
    };
    window.addEventListener("wheel", onManual, { passive: true });
    window.addEventListener("touchstart", onManual, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener("wheel", onManual);
      window.removeEventListener("touchstart", onManual);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [stopTour, tourPlaying]);

  return (
    <main id="main-content" className="bg-[#080a0d] text-[#f5f4ee]">
      {/* Hero with animated 68-strand canvas wave */}
      <div
        id="work-top"
        ref={heroRef}
        className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_80%_54%,#102d44,transparent_58%),#070a0f] px-[clamp(20px,5.5vw,84px)] pt-10 pb-14 md:pt-14 md:pb-16"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        />

        <div className="mx-auto w-full max-w-[1440px]">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Work" }]} />

          <h1 className="font-display mt-4 text-[clamp(3.2rem,8.4vw,8.6rem)] leading-[0.93] font-bold tracking-[-0.06em] text-[#f5f4ee]">
            Engineering
            <br />
            <span className="font-serif font-normal italic tracking-[-0.06em] text-[#99ddff]">
              in motion.
            </span>
          </h1>

          <p className="mt-6 max-w-[44ch] text-[clamp(1rem,1.3vw,1.28rem)] leading-[1.58] text-[#c5ccd6]">
            Follow a weather reading across ten Indian cities, query a local sample order book,
            or step through how an Edge AI model runs on K210 embedded hardware.
          </p>

          <div className="relative mt-8 flex flex-wrap items-center gap-5">
            {/* Subtle localized dark gradient behind mobile CTAs for legibility over cyan wave */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-4 -inset-y-3 -z-10 rounded-full bg-[radial-gradient(ellipse_at_left,rgba(7,10,15,0.88)_0%,rgba(7,10,15,0.58)_55%,transparent_100%)] md:hidden"
            />
            <button
              type="button"
              onClick={startTour}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-[4px] border border-[#99ddff] bg-[#99ddff] px-5 text-sm font-semibold text-[#071018] transition-all hover:brightness-110 focus-visible:text-[#071018] cursor-pointer"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Play guided tour</span>
            </button>

            <a
              href="#filters"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[3px] bg-[#070a0f]/75 px-3 pb-1 text-sm font-semibold text-[#f5f4ee] shadow-[0_0_24px_rgba(7,10,15,0.8)] backdrop-blur-[2px] border-b border-[#f5f4ee] transition-colors hover:border-[#99ddff] hover:text-[#99ddff] md:rounded-none md:bg-transparent md:px-0 md:shadow-none md:backdrop-blur-none"
            >
              <span>Explore work</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Category filter pills */}
      <div
        id="filters"
        role="group"
        aria-label="Filter projects by category"
        className="border-y border-white/15 bg-[#0a0d12] px-[clamp(20px,5.5vw,84px)] py-4 scroll-mt-[74px]"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center gap-2">
          {FILTERS.map((cat) => {
            const active = cat === filter;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(cat)}
                className={[
                  "min-h-[40px] rounded-full px-4 text-sm font-medium transition-colors cursor-pointer",
                  active
                    ? "bg-[#f3f1ea] text-[#101012]"
                    : "text-[#c3c9d3] hover:bg-white/10 hover:text-white",
                ].join(" ")}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* 01 · WeatherStream (ice cyan #99ddff) */}
      {isVisible("Data engineering") && (
        <section
          id="weather"
          style={{ ["--lab-accent" as string]: "#99ddff" }}
          className="scroll-mt-[74px] border-b border-white/15 bg-[radial-gradient(ellipse_at_75%_45%,rgba(153,221,255,0.08),transparent_62%)] px-[clamp(20px,5.5vw,84px)] py-16 md:py-24"
        >
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#99ddff] uppercase">
                01 / Streaming data
              </p>
              <h2 className="font-display mt-3 text-[clamp(2.4rem,4.6vw,4.8rem)] leading-[0.98] font-bold tracking-[-0.055em]">
                WeatherStream
                <span className="font-serif font-normal italic text-[#99ddff]">.</span>
              </h2>
              <p className="mt-4 max-w-[44ch] text-[1rem] leading-[1.6] text-[#b8c0ca]">
                Pick one of ten Indian cities and follow a single illustrative reading from the
                API through Kafka, Medallion stages, PostgreSQL, and Streamlit.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <select
                  aria-label="Select city"
                  value={cityIdx}
                  onChange={(e) => {
                    if (pipeTimerRef.current) clearInterval(pipeTimerRef.current);
                    setCityIdx(Number(e.target.value));
                    setWeatherStage(0);
                  }}
                  className="min-h-[46px] rounded-[4px] border border-white/25 bg-[#101419] px-4 text-sm text-[#f5f4ee] focus-visible:border-[#99ddff]"
                >
                  {CITIES.map((c, idx) => (
                    <option key={c.name} value={idx}>
                      {c.name}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={runWeatherPipeline}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-[4px] border border-[#99ddff] bg-[#99ddff] px-5 text-sm font-semibold text-[#071018] hover:brightness-110 focus-visible:text-[#071018] cursor-pointer"
                >
                  <span>{weatherStage === 7 ? "Replay pipeline" : "Run pipeline"}</span>
                  {weatherStage === 7 ? (
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <span aria-hidden="true">→</span>
                  )}
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-semibold">
                <Link
                  href="/work/weatherstream"
                  className="inline-flex items-center gap-1.5 border-b border-current pb-1 hover:text-[#99ddff]"
                >
                  <span>Case study</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="https://github.com/ChanakyaSreeHarshaG/WeatherStream"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-current pb-1 hover:text-[#99ddff]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://weatherstreamapi.streamlit.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-current pb-1 hover:text-[#99ddff]"
                >
                  <span>Live dashboard</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-[10px] border border-white/15 bg-[radial-gradient(ellipse_at_85%_20%,#18364a,transparent_68%),#0b1118] p-5 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tracking-[0.08em] uppercase">
                <span className="text-[#99ddff]">{city.name} / IN</span>
                <span className="text-[#b0bac5]">Sample · 24 hours</span>
              </div>

              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
                <strong className="font-display text-[clamp(2.8rem,5vw,4.8rem)] leading-none font-bold text-[#99ddff]">
                  {city.temp}°C
                </strong>
                <span className="text-sm text-[#c5ccd6]">{city.rh}% relative humidity</span>
              </div>

              <svg
                viewBox="0 0 600 135"
                role="img"
                aria-label={`Illustrative 24-hour temperature curve for ${city.name}`}
                className="mt-4 block w-full"
              >
                <defs>
                  <linearGradient id="ws-fade" x2="0" y2="1">
                    <stop stopColor="#8edfff" stopOpacity="0.42" />
                    <stop offset="1" stopColor="#8edfff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path stroke="rgba(255,255,255,0.14)" d="M0 25H600M0 70H600M0 115H600" />
                <path fill="url(#ws-fade)" d={`${weatherLine} V135H0Z`} />
                <path fill="none" stroke="#92dcff" strokeWidth="2" d={weatherLine} />
                <circle fill="#ffffff" r="6" cx={markerPt[0]} cy={markerPt[1]} />
              </svg>

              {/* 8 clickable pipeline stages with progress rail (extra mobile clearance) */}
              <div
                className="relative mt-6 pt-8 sm:pt-6"
                style={{
                  backgroundImage: "linear-gradient(90deg, #99ddff, #99ddff)",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "left top",
                  backgroundSize: `${2 + (weatherStage * 96) / 7}% 2px`,
                }}
              >
                <span
                  aria-hidden="true"
                  style={{ left: `${2 + (weatherStage * 96) / 7}%` }}
                  className="absolute -top-[3px] h-2 w-2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_#99ddff] transition-[left] duration-500"
                />
                <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
                  {WEATHER_STAGES.map((st, idx) => {
                    const active = idx === weatherStage;
                    return (
                      <button
                        key={st.short}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          if (pipeTimerRef.current) clearInterval(pipeTimerRef.current);
                          setWeatherStage(idx);
                        }}
                        className={[
                          "min-h-[42px] rounded-[4px] border px-1 text-[11px] font-medium transition-colors cursor-pointer sm:text-xs",
                          active
                            ? "border-[#99ddff] bg-[#99ddff] text-[#071018] font-semibold"
                            : "border-white/25 bg-[#101419] text-[#d5dce6] hover:border-[#99ddff] hover:text-[#99ddff]",
                        ].join(" ")}
                      >
                        {st.short}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 min-h-[96px]" aria-live="polite">
                <p className="font-mono text-xs font-semibold tracking-[0.08em] text-[#99ddff] uppercase">
                  {WEATHER_STAGES[weatherStage].title}
                </p>
                <p className="mt-1.5 text-sm text-[#c5ccd6]">{WEATHER_STAGES[weatherStage].desc}</p>
                <code className="mt-2 block break-words font-mono text-xs text-[#99ddff] sm:text-sm">
                  {weatherPayloads[weatherStage]}
                </code>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 02 · DineDash (warm amber #f3c47e) */}
      {isVisible("Data engineering") && (
        <section
          id="lake"
          className="scroll-mt-[74px] border-b border-white/15 bg-[radial-gradient(ellipse_at_75%_45%,rgba(243,196,126,0.07),transparent_62%)] px-[clamp(20px,5.5vw,84px)] py-16 md:py-24"
        >
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#f3c47e] uppercase">
                02 / Databricks
              </p>
              <h2 className="font-display mt-3 text-[clamp(2.6rem,5vw,5.2rem)] leading-[0.98] font-bold tracking-[-0.055em]">
                DineDash
                <span className="font-serif font-normal italic text-[#f3c47e]">.</span>
              </h2>
              <p className="mt-4 max-w-[44ch] text-[1rem] leading-[1.6] text-[#b8c0ca]">
                Two fictional orders, one duplicate record, and a question about revenue. Select a
                layer to see which records survive and how the total changes.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => setLakeIdx((i) => (i + 1) % LAKE_LAYERS.length)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-[4px] border border-[#f3c47e] bg-[#f3c47e] px-5 text-sm font-semibold text-[#171108] hover:brightness-110 focus-visible:text-[#171108] cursor-pointer"
                >
                  <span>Next layer</span>
                  <span aria-hidden="true">→</span>
                </button>
                <a
                  href="https://github.com/ChanakyaSreeHarshaG/DineDash-End-to-End-Data-Engineering-Power-BI-Analytics"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-current pb-1 text-sm font-semibold hover:text-[#f3c47e]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-[10px] border border-white/15 bg-[#0c1015] p-5 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tracking-[0.08em] uppercase">
                <span className="text-[#f3c47e]">Medallion architecture</span>
                <span className="text-[#b0bac5]">Sample orders</span>
              </div>

              {/* Cleanly spaced 3D isometric layers (no overlapping text!) */}
              <div className="relative my-6 h-[290px] bg-[radial-gradient(ellipse,rgba(66,50,37,0.35),transparent_70%)] sm:h-[310px]">
                {LAKE_LAYERS.map((layer, idx) => {
                  const active = idx === lakeIdx;
                  return (
                    <button
                      key={layer.name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setLakeIdx(idx)}
                      style={{
                        top: layer.top,
                        borderColor: layer.color,
                        background: `linear-gradient(145deg, #171719, ${layer.color})`,
                        boxShadow: active
                          ? `8px 9px #090a0c, 10px 11px ${layer.color}, 0 14px 44px rgba(243,196,126,0.35)`
                          : `6px 7px #090a0c, 8px 9px ${layer.color}`,
                        transform: `rotateX(56deg) rotateZ(-30deg) skewX(20deg) ${
                          active ? "translateY(-14px)" : ""
                        }`,
                      }}
                      className={[
                        "font-display absolute left-[24%] flex h-[34%] w-[52%] items-center justify-center rounded-[4px] border-2 text-base font-bold text-white [text-shadow:0_1px_6px_#000] transition-all duration-300 cursor-pointer sm:text-xl",
                        active ? "brightness-125" : "opacity-85 hover:brightness-110",
                      ].join(" ")}
                    >
                      {layer.name}
                    </button>
                  );
                })}
              </div>

              {/* Layer selection fallback pills for easy keyboard/touch */}
              <div className="mb-4 flex flex-wrap gap-2">
                {LAKE_LAYERS.map((layer, idx) => (
                  <button
                    key={`tab-${layer.name}`}
                    type="button"
                    aria-pressed={idx === lakeIdx}
                    onClick={() => setLakeIdx(idx)}
                    className={[
                      "min-h-[38px] rounded-[4px] border px-3.5 text-xs font-semibold transition-colors cursor-pointer",
                      idx === lakeIdx
                        ? "border-[#f3c47e] bg-[#f3c47e] text-[#171108]"
                        : "border-white/25 text-[#d5dce6] hover:border-[#f3c47e]",
                    ].join(" ")}
                  >
                    {layer.name}
                  </button>
                ))}
              </div>

              <div className="min-h-[96px]" aria-live="polite">
                <p className="font-mono text-xs font-semibold tracking-[0.08em] text-[#f3c47e] uppercase">
                  {LAKE_LAYERS[lakeIdx].sub}
                </p>
                <pre className="mt-2 whitespace-pre-wrap break-words font-mono text-xs leading-[1.65] text-[#f3c47e] sm:text-sm">
                  {LAKE_LAYERS[lakeIdx].body}
                </pre>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 03 · SQL Terminal Pro (mint green #92edb6, CSP-safe read-only 36-row engine) */}
      {isVisible("Applications") && (
        <section
          id="sql"
          className="scroll-mt-[74px] border-b border-white/15 bg-[radial-gradient(ellipse_at_75%_45%,rgba(146,237,182,0.06),transparent_62%)] px-[clamp(20px,5.5vw,84px)] py-16 md:py-24"
        >
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#92edb6] uppercase">
                03 / Browser application
              </p>
              <h2 className="font-display mt-3 text-[clamp(2.5rem,4.8vw,5rem)] leading-[0.98] font-bold tracking-[-0.055em]">
                SQL Terminal{" "}
                <span className="font-serif font-normal italic text-[#92edb6]">Pro.</span>
              </h2>
              <p className="mt-4 max-w-[44ch] text-[1rem] leading-[1.6] text-[#b8c0ca]">
                Edit the query and run it against a read-only sample dataset of 36 fictional
                orders. Try grouping by city, filtering with WHERE, or sorting by amount.
              </p>
              <code className="mt-3 block font-mono text-xs text-[#92edb6] sm:text-sm">
                orders (id, city, amount)
              </code>
              <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-semibold">
                <Link
                  href="/work/sql-terminal-pro"
                  className="inline-flex items-center gap-1.5 border-b border-current pb-1 hover:text-[#92edb6]"
                >
                  <span>Case study</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="https://sql-terminal-pro.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-current pb-1 hover:text-[#92edb6]"
                >
                  <span>Open full SQL Terminal Pro</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-[10px] border border-white/15 bg-[#0c1015] p-5 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tracking-[0.08em] uppercase">
                <span className="text-[#92edb6]">● Interactive SQL preview · Sample data</span>
                <span className="text-[#b0bac5]">36 rows · 100 max</span>
              </div>

              <textarea
                aria-label="SQL query editor"
                rows={4}
                spellCheck={false}
                value={sqlText}
                onChange={(e) => {
                  savedUserSqlRef.current = e.target.value;
                  setSqlText(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                    executeSql();
                  }
                }}
                className="mt-4 w-full resize-y rounded-[4px] border border-[#34423c] bg-[#070a09] p-4 font-mono text-sm leading-[1.6] text-[#92edb6] focus-visible:border-[#92edb6]"
              />

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => executeSql()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[#92edb6] bg-[#92edb6] px-5 text-sm font-semibold text-[#06140c] hover:brightness-110 focus-visible:text-[#06140c] cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Run query</span>
                </button>
                <button
                  type="button"
                  onClick={() => cycleSqlExample((sqlExIdx + 1) % SQL_EXAMPLES.length)}
                  className="min-h-[44px] rounded-[4px] border border-white/25 bg-[#101419] px-4 text-sm font-medium text-[#f5f4ee] hover:border-[#92edb6] hover:text-[#92edb6] cursor-pointer"
                >
                  Next example
                </button>
              </div>

              <div className="mt-5 max-h-[240px] overflow-auto" aria-live="polite">
                {!sqlResult.ok ? (
                  <p className="rounded-[4px] border border-[#ff6875]/50 bg-[#2a1216] p-3 font-mono text-xs text-[#ffb4bc]">
                    {sqlResult.error}
                  </p>
                ) : (
                  <>
                    <p className="mb-2 font-mono text-xs text-[#b0bac5]">
                      {sqlResult.rows.length} rows{sqlResult.truncated ? " (capped at 100)" : ""}
                    </p>
                    <table className="w-full border-collapse text-left font-mono text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-white/20 text-[#92edb6]">
                          {sqlResult.columns.map((col) => (
                            <th key={col} className="px-2 py-2 font-semibold">
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sqlResult.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="border-b border-white/10 text-[#f5f4ee]">
                            {row.map((val, cIdx) => (
                              <td key={cIdx} className="px-2 py-2 tabular-nums">
                                {val === null ? "NULL" : String(val)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </>
                )}
              </div>

              <details className="mt-5 border-t border-white/15 pt-4 text-xs text-[#c5ccd6]">
                <summary className="cursor-pointer font-mono tracking-[0.08em] text-[#92edb6] uppercase hover:underline">
                  Supported syntax
                </summary>
                <div className="mt-3 space-y-2 leading-[1.6] text-[#b8c0ca]">
                  <p>
                    This lightweight browser preview supports read-only{" "}
                    <code className="text-[#92edb6]">SELECT</code> queries over the sample{" "}
                    <code className="text-[#92edb6]">orders (id, city, amount)</code> table:
                  </p>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>
                      Projections: <code className="text-[#f5f4ee]">*</code>, columns{" "}
                      <code className="text-[#f5f4ee]">id, city, amount</code>, aliases with{" "}
                      <code className="text-[#f5f4ee]">AS</code>
                    </li>
                    <li>
                      Aggregates:{" "}
                      <code className="text-[#f5f4ee]">COUNT, SUM, AVG, MIN, MAX</code>
                    </li>
                    <li>
                      Clauses: single <code className="text-[#f5f4ee]">WHERE</code> comparison (
                      <code className="text-[#f5f4ee]">=, !=, &lt;&gt;, &lt;, &lt;=, &gt;, &gt;=</code>
                      ), <code className="text-[#f5f4ee]">GROUP BY</code>,{" "}
                      <code className="text-[#f5f4ee]">ORDER BY ASC|DESC</code>,{" "}
                      <code className="text-[#f5f4ee]">LIMIT</code> (capped at 100 rows)
                    </li>
                  </ul>
                  <p>
                    Joins, subqueries, compound <code className="text-[#f5f4ee]">WHERE</code>{" "}
                    conditions, <code className="text-[#f5f4ee]">HAVING</code>, and write statements
                    are unsupported in this preview. For full browser query execution, open{" "}
                    <a
                      href="https://sql-terminal-pro.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#92edb6] underline"
                    >
                      SQL Terminal Pro ↗
                    </a>
                    .
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>
      )}

      {/* 04 · Financial Performance (warm gold #ffbc54) */}
      {isVisible("Analytics") && (
        <section
          id="bi"
          className="scroll-mt-[74px] border-b border-white/15 bg-[radial-gradient(ellipse_at_75%_45%,rgba(255,188,84,0.06),transparent_62%)] px-[clamp(20px,5.5vw,84px)] py-16 md:py-24"
        >
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#ffbc54] uppercase">
                04 / Power BI
              </p>
              <h2 className="font-display mt-3 text-[clamp(2.5rem,4.8vw,5rem)] leading-[0.98] font-bold tracking-[-0.055em]">
                Financial
                <br />
                <span className="font-serif font-normal italic text-[#ffbc54]">
                  performance.
                </span>
              </h2>
              <p className="mt-4 max-w-[44ch] text-[1rem] leading-[1.6] text-[#b8c0ca]">
                Filter illustrative revenue and profit across regions and years. Focus or select
                any month bar to inspect the underlying figures.
              </p>
              <p className="mt-2 font-mono text-xs tracking-[0.08em] text-[#b0bac5] uppercase">
                Illustrative dashboard · fictional figures
              </p>
              <div className="mt-6">
                <Link
                  href="/work/financial-performance-dashboard"
                  className="inline-flex items-center gap-1.5 border-b border-current pb-1 text-sm font-semibold hover:text-[#ffbc54]"
                >
                  <span>Case study</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-[10px] border border-white/15 bg-[#0c1015] p-5 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <select
                  aria-label="Year"
                  value={biYearIdx}
                  onChange={(e) => setBiYearIdx(Number(e.target.value))}
                  className="min-h-[44px] rounded-[4px] border border-white/25 bg-[#101419] px-4 text-sm text-[#f5f4ee]"
                >
                  <option value={0}>2026</option>
                  <option value={1}>2025</option>
                </select>
                <select
                  aria-label="Region"
                  value={biRegionIdx}
                  onChange={(e) => setBiRegionIdx(Number(e.target.value))}
                  className="min-h-[44px] rounded-[4px] border border-white/25 bg-[#101419] px-4 text-sm text-[#f5f4ee]"
                >
                  <option value={0}>All regions</option>
                  <option value={1}>South</option>
                  <option value={2}>North</option>
                </select>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4">
                <div>
                  <span className="font-mono text-[11px] tracking-[0.08em] text-[#b0bac5] uppercase">
                    Revenue
                  </span>
                  <p className="font-display mt-1 text-[clamp(1.25rem,2.4vw,2.15rem)] font-bold tabular-nums text-[#f5f4ee]">
                    {formatINR(chartData.rev)}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[11px] tracking-[0.08em] text-[#b0bac5] uppercase">
                    Profit
                  </span>
                  <p className="font-display mt-1 text-[clamp(1.25rem,2.4vw,2.15rem)] font-bold tabular-nums text-[#f5f4ee]">
                    {formatINR(chartData.profit)}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[11px] tracking-[0.08em] text-[#b0bac5] uppercase">
                    Margin
                  </span>
                  <p className="font-display mt-1 text-[clamp(1.25rem,2.4vw,2.15rem)] font-bold tabular-nums text-[#ffbc54]">
                    {chartData.margin}%
                  </p>
                </div>
              </div>

              <div className="mt-7 mb-9 flex h-[185px] items-end gap-[2%] bg-[repeating-linear-gradient(rgba(255,255,255,0.08)_0_1px,transparent_1px_25%)]">
                {chartData.bars.map((bar, idx) => {
                  const active = idx === selectedMonth;
                  return (
                    <button
                      key={bar.label}
                      type="button"
                      onClick={() => setSelectedMonth(idx)}
                      onFocus={() => setSelectedMonth(idx)}
                      onMouseEnter={() => setSelectedMonth(idx)}
                      aria-label={`${bar.label}: ${formatINR(bar.sales)} sales, ${formatINR(bar.profit)} profit`}
                      aria-pressed={active}
                      style={{ height: `${bar.pctHeight}%` }}
                      className={[
                        "relative w-[7%] transition-all duration-300 cursor-pointer",
                        active
                          ? "bg-white"
                          : "bg-gradient-to-b from-[#ffbc54] to-[#59320d] hover:bg-white",
                      ].join(" ")}
                    >
                      <span className="absolute top-full left-1/2 -translate-x-1/2 pt-2 font-mono text-[11px] text-[#f5f4ee]">
                        {bar.initial}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p aria-live="polite" className="font-mono text-xs tracking-[0.08em] text-[#ffbc54] uppercase">
                {activeBar.label} · {formatINR(activeBar.sales)} sales · {formatINR(activeBar.profit)} profit
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 05 · Wildlife Detection Simulation (crimson coral #ff6875) */}
      {isVisible("AI & ML") && (
        <section
          id="ai"
          className="scroll-mt-[74px] border-b border-white/15 bg-[radial-gradient(ellipse_at_75%_45%,rgba(255,104,117,0.07),transparent_62%)] px-[clamp(20px,5.5vw,84px)] py-16 md:py-24"
        >
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#ff6875] uppercase">
                05 / Automotive Robotics India
              </p>
              <h2 className="font-display mt-3 text-[clamp(2.5rem,4.8vw,5rem)] leading-[0.98] font-bold tracking-[-0.055em]">
                Wildlife
                <br />
                <span className="font-serif font-normal italic text-[#ff6875]">detection.</span>
              </h2>
              <p className="mt-4 max-w-[44ch] text-[1rem] leading-[1.6] text-[#b8c0ca]">
                During my Software Developer Internship, I developed and tested a real-time
                wildlife detection pipeline using Python, TensorFlow, and NNCase on K210 embedded
                hardware. Step through how an image moves through constrained memory and compute.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={runScan}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-[4px] border border-[#ff6875] bg-[#ff6875] px-5 text-sm font-semibold text-[#180709] hover:brightness-110 focus-visible:text-[#180709] cursor-pointer"
                >
                  <span>Scan scene</span>
                  <span aria-hidden="true">→</span>
                </button>
                <Link
                  href="/work/wildlife-detection"
                  className="inline-flex items-center gap-1.5 border-b border-current pb-1 text-sm font-semibold hover:text-[#ff6875]"
                >
                  <span>Case study</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-[10px] border border-white/15 bg-[#0c1015] p-5 sm:p-8 lg:col-span-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs font-mono tracking-[0.08em] uppercase">
                <span className="text-[#ff6875]">Edge AI / K210</span>
                <span className="text-[#b0bac5]">Illustrated simulation</span>
              </div>

              <div className="relative overflow-hidden rounded-[6px]">
                <svg viewBox="0 0 600 340" aria-hidden="true" className="block w-full">
                  <defs>
                    <linearGradient id="wl-sky" x2="0" y2="1">
                      <stop stopColor="#532638" />
                      <stop offset="1" stopColor="#ffb179" />
                    </linearGradient>
                    <path
                      id="wl-pine"
                      d="M0 0l-19 53 9-5-19 43 13-5-24 46h80L16 86l13 5-19-43 9 5Z"
                    />
                  </defs>
                  <path fill="url(#wl-sky)" d="M0 0h600v340H0z" />
                  <circle cx="410" cy="113" r="68" fill="#ffdbaf" />
                  <path fill="#7d4245" d="M0 105L70 46 260 161 376 114 441 151 600 55V340H0Z" />
                  <g>
                    {Array.from({ length: 44 }, (_, i) => {
                      const x = (i * 47) % 620;
                      const s = 0.3 + (i % 7) / 14 + Math.abs(x - 300) / 360;
                      return (
                        <use
                          key={i}
                          href="#wl-pine"
                          transform={`translate(${x} ${281 - s * 132}) scale(${s})`}
                          fill={i < 22 ? "#502a32" : "#281a24"}
                        />
                      );
                    })}
                  </g>
                  <path fill="#110f17" d="M0 240Q140 305 600 237V340H0Z" />
                  <g fill="#120e16">
                    <path d="M222 168L203 147 228 155Q254 145 304 158L335 121 330 107 315 98 338 100 351 93 360 103 386 113 382 120 358 120 342 169 319 194 329 274 322 274 301 199 286 270 280 270 284 196 249 191 226 221 234 276 226 276 211 220 222 191 207 270 201 270Z" />
                    <path
                      stroke="#120e16"
                      fill="none"
                      strokeWidth="4"
                      d="M349 104Q310 83 310 59M331 92L321 64M345 99Q380 71 366 52M359 84L354 61M368 74L381 60"
                    />
                  </g>
                </svg>

                {visionStage === 1 && (
                  <div
                    aria-hidden="true"
                    className="ed-wl-scan pointer-events-none absolute inset-0 bg-[linear-gradient(transparent_90%,rgba(255,57,68,0.38)_99%,#ff2d3c)]"
                  />
                )}
                {visionStage >= 1 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[15%] left-[32%] h-[69%] w-[38%] border-2 border-[#ff6875]"
                  >
                    <span className="absolute bottom-full left-0 bg-[#ff6875] px-2 py-0.5 font-mono text-[11px] font-semibold text-black">
                      DEER
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-4 min-h-[76px]" aria-live="polite">
                <p className="font-mono text-xs font-semibold tracking-[0.08em] text-[#ff6875] uppercase">
                  {["01 / Preprocess", "02 / Inference", "03 / Hardware validation"][visionStage]}
                </p>
                <p className="mt-1.5 text-sm text-[#c5ccd6]">
                  {
                    [
                      "Resize the frame and normalize pixel values for Python and TensorFlow model input.",
                      "Running the NNCase-optimized model on K210 embedded hardware. Bounding box shown for walkthrough illustration.",
                      "Compare predicted detection against reference coordinates and validate on K210 hardware constraints.",
                    ][visionStage]
                  }
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 06 · Expandable Project Archive ("More work.") */}
      <article
        id="archive"
        className="scroll-mt-[74px] border-b border-white/15 px-[clamp(20px,5.5vw,84px)] py-16 md:py-24"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <p className="font-mono text-xs font-semibold tracking-[0.1em] text-[#99ddff] uppercase">
            06 / Project index
          </p>
          <h2 className="font-display mt-3 text-[clamp(2.5rem,5vw,5.4rem)] leading-[0.98] font-bold tracking-[-0.055em]">
            More{" "}
            <span className="font-serif font-normal italic text-[#99ddff]">work.</span>
          </h2>

          <div className="mt-10 border-b border-white/20">
            {isVisible("Data engineering") && (
              <details className="border-t border-white/20 py-6">
                <summary className="font-display cursor-pointer text-[clamp(1.3rem,2.1vw,2.2rem)] font-semibold tracking-[-0.04em] hover:text-[#99ddff]">
                  SQL Data Warehouse
                </summary>
                <p className="mt-3 max-w-[56ch] text-sm leading-[1.6] text-[#b8c0ca]">
                  Explore a sample star schema. Choose a table to inspect how it relates to sales.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {SCHEMA_RELS.map((item, idx) => (
                    <button
                      key={item.name}
                      type="button"
                      aria-pressed={idx === schemaIdx}
                      onClick={() => setSchemaIdx(idx)}
                      className={[
                        "min-h-[40px] rounded-[4px] border px-4 text-sm font-medium cursor-pointer",
                        idx === schemaIdx
                          ? "border-[#99ddff] bg-[#99ddff] text-[#071018] font-semibold"
                          : "border-white/25 text-[#d5dce6] hover:border-[#99ddff]",
                      ].join(" ")}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
                <pre className="mt-4 font-mono text-xs text-[#99ddff] sm:text-sm">
                  {SCHEMA_RELS[schemaIdx].detail}
                </pre>
                <a
                  href="https://github.com/ChanakyaSreeHarshaG/SQl-Data_Warehouse_Project"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 border-b border-current pb-1 text-sm font-semibold hover:text-[#99ddff]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </details>
            )}

            {isVisible("AI & ML") && (
              <details className="border-t border-white/20 py-6">
                <summary className="font-display cursor-pointer text-[clamp(1.3rem,2.1vw,2.2rem)] font-semibold tracking-[-0.04em] hover:text-[#99ddff]">
                  Fake News Detection
                </summary>
                <p className="mt-3 max-w-[56ch] text-sm leading-[1.6] text-[#b8c0ca]">
                  Step through an illustrative NLP/LSTM classification workflow. Dataset
                  experiments only — makes no general claim about headline truth.
                </p>
                <button
                  type="button"
                  onClick={() => setNlpIdx((i) => (i + 1) % NLP_STAGES.length)}
                  className="mt-4 min-h-[40px] rounded-[4px] border border-white/25 bg-[#101419] px-4 text-sm font-medium hover:border-[#99ddff] hover:text-[#99ddff] cursor-pointer"
                >
                  Next stage →
                </button>
                <pre className="mt-4 font-mono text-xs text-[#99ddff] sm:text-sm">
                  {NLP_STAGES[nlpIdx]}
                </pre>
                <Link
                  href="/work/fake-news-detection"
                  className="mt-4 inline-flex items-center gap-1.5 border-b border-current pb-1 text-sm font-semibold hover:text-[#99ddff]"
                >
                  <span>Case study</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </details>
            )}

            {isVisible("Analytics") && (
              <details className="border-t border-white/20 py-6">
                <summary className="font-display cursor-pointer text-[clamp(1.3rem,2.1vw,2.2rem)] font-semibold tracking-[-0.04em] hover:text-[#99ddff]">
                  Social Media Campaign Dashboard
                </summary>
                <p className="mt-3 max-w-[56ch] text-sm leading-[1.6] text-[#b8c0ca]">
                  Illustrative campaign funnel. Switch audience segment to compare reach and
                  engagement.
                </p>
                <select
                  aria-label="Audience segment"
                  value={audIdx}
                  onChange={(e) => setAudIdx(Number(e.target.value))}
                  className="mt-4 min-h-[42px] rounded-[4px] border border-white/25 bg-[#101419] px-4 text-sm text-[#f5f4ee]"
                >
                  <option value={0}>New visitors</option>
                  <option value={1}>Returning visitors</option>
                </select>
                <pre className="mt-4 font-mono text-xs text-[#99ddff] sm:text-sm">
                  {audIdx === 0
                    ? "8,000 views → 320 clicks → 16 signups (sample)"
                    : "2,000 views → 180 clicks → 24 signups (sample)"}
                </pre>
                <a
                  href="https://github.com/ChanakyaSreeHarshaG/Social_Media_Ad_Campaign_Dashboard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 border-b border-current pb-1 text-sm font-semibold hover:text-[#99ddff]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </details>
            )}

            {isVisible("Analytics") && (
              <details className="border-t border-white/20 py-6">
                <summary className="font-display cursor-pointer text-[clamp(1.3rem,2.1vw,2.2rem)] font-semibold tracking-[-0.04em] hover:text-[#99ddff]">
                  Customer Shopping &amp; Retention Analytics
                </summary>
                <p className="mt-3 max-w-[56ch] text-sm leading-[1.6] text-[#b8c0ca]">
                  Exploratory SQL analysis across 3,900 customer shopping records examining
                  purchase segments, discounts, and repeat behavior.
                </p>
                <a
                  href="https://github.com/ChanakyaSreeHarshaG/customer_chrun_prediction"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 border-b border-current pb-1 text-sm font-semibold hover:text-[#99ddff]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </details>
            )}
          </div>
        </div>
      </article>

      {/* Contact strip */}
      <div
        id="work-end"
        className={`px-[clamp(20px,5.5vw,84px)] py-16 md:py-20 ${tourOpen ? "pb-28" : ""}`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-6">
          <h2 className="font-display text-[clamp(2.2rem,5vw,4.8rem)] leading-[0.95] font-bold tracking-[-0.055em]">
            Let’s build{" "}
            <span className="font-serif font-normal italic text-[#99ddff]">something.</span>
          </h2>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-current pb-1 text-sm font-semibold hover:text-[#99ddff]"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="#work-top"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#b8c0ca] hover:text-[#f5f4ee]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* OPTIONAL Guided Tour Dock (hidden until user clicks "Play guided tour") */}
      {tourOpen && (
        <div
          data-tour-dock
          role="region"
          aria-label="Guided engineering lab tour controls"
          className="fixed inset-x-0 bottom-0 z-50 flex items-center gap-3 border-t border-white/20 bg-[#080a0d]/95 px-[clamp(14px,4vw,48px)] py-2.5 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => (tourPlaying ? stopTour() : startTour())}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-[4px] border border-white/25 bg-[#101419] px-3 text-xs font-semibold text-[#f5f4ee] hover:border-[#99ddff] hover:text-[#99ddff] cursor-pointer"
          >
            {tourPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>{tourSecond >= 60 ? "Replay" : "Resume"}</span>
              </>
            )}
          </button>

          <span className="hidden min-w-[116px] font-mono text-[11px] tracking-[0.08em] text-[#99ddff] uppercase md:inline">
            {activeTourScene}
          </span>

          <input
            type="range"
            aria-label="Tour timeline"
            min={0}
            max={60}
            value={tourSecond}
            onChange={(e) => {
              stopTour();
              applyTourFrame(Number(e.target.value), true);
            }}
            className="min-w-[40px] flex-1 accent-[#99ddff] cursor-pointer"
          />

          <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#c5ccd6]">
            {tourSecond === 60 ? "1:00" : `0:${String(tourSecond).padStart(2, "0")}`} / 1:00
          </span>

          <button
            type="button"
            aria-label="Restart tour"
            onClick={() => {
              stopTour();
              setTourSecond(0);
              applyTourFrame(0, true);
            }}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-[4px] border border-white/25 text-[#f5f4ee] hover:border-[#99ddff] hover:text-[#99ddff] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Close guided tour"
            onClick={closeTour}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-[4px] border border-white/25 text-[#f5f4ee] hover:border-[#ff6875] hover:text-[#ff6875] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </main>
  );
}
