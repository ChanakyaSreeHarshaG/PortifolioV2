"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, RotateCcw } from "lucide-react";

const TONES = ["#93e9fa", "#ffce82", "#b4b8ff", "#ade5b0"] as const;

const PROJECT_TABS = [
  {
    id: "weatherstream",
    name: "WeatherStream",
    headline: "Follow a weather event.",
    description:
      "Choose a city and send a sample observation through ingestion, validation, and storage. Clearly labeled illustrative values reflecting the real pipeline stages.",
    linkLabel: "View source",
    href: "https://github.com/ChanakyaSreeHarshaG/WeatherStream",
  },
  {
    id: "dinedash",
    name: "DineDash",
    headline: "From orders to insights.",
    description:
      "Transform four fictional delivery records — one duplicate order ID and one missing amount — through a simplified Bronze → Silver → Gold Medallion workflow.",
    linkLabel: "View source",
    href: "https://github.com/ChanakyaSreeHarshaG/DineDash-End-to-End-Data-Engineering-Power-BI-Analytics",
  },
  {
    id: "warehouse",
    name: "SQL Warehouse",
    headline: "Trace a sale.",
    description:
      "Explore how CRM and ERP sources feed a Gold Star Schema. Select a dimension to inspect the joining key and the business question it supports.",
    linkLabel: "View source",
    href: "https://github.com/ChanakyaSreeHarshaG/SQl-Data_Warehouse_Project",
  },
  {
    id: "sql-terminal",
    name: "SQL Terminal Pro",
    headline: "Query the results.",
    description:
      "Run the preset calculation against the two cleaned fictional orders from DineDash. Open the live playground to write your own SQL in WebAssembly.",
    linkLabel: "Open SQL playground",
    href: "https://sql-terminal-pro.vercel.app/",
  },
] as const;

const CITIES = [
  { name: "Hyderabad", temp: 29.4, rh: 68 },
  { name: "Bengaluru", temp: 23.6, rh: 74 },
  { name: "Mumbai", temp: 30.1, rh: 82 },
] as const;

const DINE_RECORDS = [
  { id: 101, restaurant: "Burger Hub", amount: 450, flag: "dup" as const },
  { id: 102, restaurant: "Pizza House", amount: null, flag: "missing" as const },
  { id: 101, restaurant: "Burger Hub", amount: 450, flag: "dup" as const },
  { id: 103, restaurant: "Spice Kitchen", amount: 800, flag: "ok" as const },
];
const VALID_ORDERS = DINE_RECORDS.filter(
  (r, i) => r.amount !== null && DINE_RECORDS.findIndex((a) => a.id === r.id) === i
);
const TOTAL_REVENUE = VALID_ORDERS.reduce((sum, r) => sum + (r.amount ?? 0), 0);

const SCHEMA_DIMS = [
  {
    key: "customer",
    label: "Customer",
    fk: "fact_sales.customer_key",
    pk: "dim_customers.customer_key",
    question: "Which customers returned and drove repeat sales?",
  },
  {
    key: "product",
    label: "Product",
    fk: "fact_sales.product_key",
    pk: "dim_products.product_key",
    question: "Which products and categories led overall revenue?",
  },
  {
    key: "date",
    label: "Date",
    fk: "fact_sales.order_date",
    pk: "dim_date.date_key",
    question: "How did revenue and order volumes shift month over month?",
  },
] as const;

export function WorkInteractiveLab() {
  const reduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState(0);
  const [cityIdx, setCityIdx] = useState(0);
  const [weatherStage, setWeatherStage] = useState(0);
  const [dineStage, setDineStage] = useState(0);
  const [schemaIdx, setSchemaIdx] = useState(0);
  const [sqlRan, setSqlRan] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const currentProject = PROJECT_TABS[activeTab];
  const tone = TONES[activeTab];
  const currentCity = CITIES[cityIdx];

  const selectTab = (idx: number) => {
    clearTimers();
    setActiveTab(idx);
  };

  const runWeatherPacket = (overrideCityIdx?: number) => {
    clearTimers();
    if (overrideCityIdx !== undefined) setCityIdx(overrideCityIdx);
    if (reduced) {
      setWeatherStage(3);
      return;
    }
    setWeatherStage(0);
    for (let j = 1; j <= 3; j++) {
      timersRef.current.push(setTimeout(() => setWeatherStage(j), j * 620));
    }
  };

  const weatherReadouts = [
    `${currentCity.name} · Sample API payload\n${JSON.stringify({ temp_c: currentCity.temp, humidity: currentCity.rh })}`,
    `${currentCity.name} → Kafka\nMessage queued for the consumer partition.`,
    `${currentCity.name} → Validation\nTemperature is numeric. Humidity is within valid bounds.`,
    `${currentCity.name} → Dashboard\n${currentCity.temp} °C   /   ${currentCity.rh}% relative humidity`,
  ];

  const stageNames = ["API", "Kafka", "Clean", "Store"];

  return (
    <section
      aria-labelledby="interactive-lab-heading"
      className="border-b border-[#242424] bg-[linear-gradient(150deg,#081218,#0a0b0d_65%)] py-16 md:py-24"
    >
      <div className="ed-wrap">
        <p className="font-mono text-xs font-semibold tracking-[0.12em] uppercase" style={{ color: tone }}>
          Interactive engineering lab · Illustrative sample data
        </p>
        <h2
          id="interactive-lab-heading"
          className="font-display mt-3 text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[0.96] font-bold tracking-[-0.05em] text-[#f2efe8]"
        >
          Inside the data.
        </h2>

        {/* Project selector tabs */}
        <div
          role="tablist"
          aria-label="Interactive engineering demonstrations"
          className="mt-8 grid grid-cols-2 gap-2 border-b border-white/20 sm:flex sm:flex-wrap sm:gap-8"
        >
          {PROJECT_TABS.map((proj, idx) => {
            const active = idx === activeTab;
            return (
              <button
                key={proj.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => selectTab(idx)}
                className="min-h-[48px] border-b-2 px-1 py-2 text-left text-[0.92rem] font-semibold transition-colors cursor-pointer"
                style={{
                  borderColor: active ? tone : "transparent",
                  color: active ? tone : "#c9c6be",
                }}
              >
                {proj.name}
              </button>
            );
          })}
        </div>

        {/* Active interactive panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentProject.id}
            role="tabpanel"
            initial={reduced ? false : { opacity: 0.25, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0.2, y: -8 }}
            transition={{ duration: reduced ? 0 : 0.3, ease: [0.2, 0.8, 0.2, 1] }}
            className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
          >
            {/* Left narrative */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold tracking-[0.12em] uppercase" style={{ color: tone }}>
                {currentProject.name}
              </p>
              <h3 className="font-display mt-3 text-[clamp(1.9rem,3.4vw,3.4rem)] leading-[1.02] font-bold tracking-[-0.045em] text-[#f2efe8]">
                {currentProject.headline}
              </h3>
              <p className="mt-4 max-w-[46ch] text-[1rem] leading-[1.65] text-[#c3c7cb]">
                {currentProject.description}
              </p>
              <a
                href={currentProject.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-inline-link mt-7 text-[#f2efe8]"
              >
                <span>{currentProject.linkLabel}</span>
                <span className="sr-only"> (opens in a new tab)</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Right interactive stage */}
            <div className="rounded-[8px] border border-white/15 bg-[#0d151a] p-5 sm:p-8 lg:col-span-7">
              {/* 0: WeatherStream */}
              {activeTab === 0 && (
                <div>
                  <p className="font-mono text-xs font-semibold tracking-[0.1em] uppercase" style={{ color: tone }}>
                    Simulated event · Sample readings
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {CITIES.map((city, idx) => (
                      <button
                        key={city.name}
                        type="button"
                        aria-pressed={idx === cityIdx}
                        onClick={() => runWeatherPacket(idx)}
                        className="min-h-[44px] border-b-2 px-2 text-sm font-semibold transition-colors cursor-pointer"
                        style={{
                          borderColor: idx === cityIdx ? tone : "transparent",
                          color: idx === cityIdx ? tone : "#c9c6be",
                        }}
                      >
                        {city.name}
                      </button>
                    ))}
                  </div>

                  {/* Selectable pipeline track */}
                  <div className="mt-6 grid grid-cols-4 gap-2">
                    {stageNames.map((label, idx) => {
                      const lit = idx <= weatherStage;
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => {
                            clearTimers();
                            setWeatherStage(idx);
                          }}
                          aria-current={idx === weatherStage ? "step" : undefined}
                          className="relative min-h-[54px] border-t-2 pt-4 pb-2 text-center font-mono text-xs transition-colors cursor-pointer sm:text-sm"
                          style={{
                            borderColor: lit ? tone : "rgba(255,255,255,0.22)",
                            color: lit ? tone : "#9ba6ad",
                          }}
                        >
                          <span
                            aria-hidden="true"
                            className="absolute -top-[5px] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full transition-shadow"
                            style={{
                              backgroundColor: lit ? tone : "#495961",
                              boxShadow: lit ? `0 0 14px ${tone}` : "none",
                            }}
                          />
                          {label}
                        </button>
                      );
                    })}
                  </div>

                  <pre
                    aria-live="polite"
                    className="mt-5 min-h-[110px] whitespace-pre-wrap break-words bg-[#050b0e] p-4 font-mono text-[0.82rem] leading-[1.6] text-[#e7f8ff] sm:text-sm"
                  >
                    {weatherReadouts[weatherStage]}
                  </pre>

                  <button
                    type="button"
                    onClick={() => runWeatherPacket()}
                    className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-[4px] px-5 py-3 text-sm font-semibold text-[#00171d] transition-opacity hover:opacity-90 cursor-pointer"
                    style={{ backgroundColor: tone }}
                  >
                    <span>Send event</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}

              {/* 1: DineDash */}
              {activeTab === 1 && (
                <div>
                  <p className="font-mono text-xs font-semibold tracking-[0.1em] uppercase" style={{ color: tone }}>
                    Sample delivery data · Simplified Medallion flow
                  </p>
                  <div className="mt-4 flex flex-wrap gap-5">
                    {["Bronze", "Silver", "Gold"].map((layer, idx) => (
                      <button
                        key={layer}
                        type="button"
                        aria-pressed={idx === dineStage}
                        onClick={() => setDineStage(idx)}
                        className="min-h-[44px] border-b-2 px-1 text-sm font-semibold transition-colors cursor-pointer"
                        style={{
                          borderColor: idx === dineStage ? tone : "transparent",
                          color: idx === dineStage ? tone : "#c9c6be",
                        }}
                      >
                        {layer}
                      </button>
                    ))}
                  </div>

                  <div className="mt-5 min-h-[185px]" aria-live="polite">
                    {dineStage === 2 ? (
                      <div className="py-4">
                        <p
                          className="font-display text-[clamp(3rem,6vw,5.4rem)] leading-none font-bold tracking-[-0.06em]"
                          style={{ color: tone }}
                        >
                          ₹{TOTAL_REVENUE.toLocaleString("en-IN")}
                        </p>
                        <p className="mt-3 text-sm text-[#c9c6be]">
                          Revenue · {VALID_ORDERS.length} valid orders · ₹
                          {(TOTAL_REVENUE / VALID_ORDERS.length).toLocaleString("en-IN")} average
                          (fictional sample)
                        </p>
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-sm tabular-nums">
                          <thead>
                            <tr className="border-b border-white/20 text-xs text-[#a5b0b6]">
                              <th className="py-2.5 pr-3">ID</th>
                              <th className="py-2.5 pr-3">Restaurant</th>
                              <th className="py-2.5 text-right">Amount</th>
                            </tr>
                          </thead>
                          <tbody>
                            {(dineStage === 1 ? VALID_ORDERS : DINE_RECORDS).map((row, idx) => (
                              <tr
                                key={`${row.id}-${idx}`}
                                className={`border-b border-white/10 ${
                                  dineStage === 0 && (row.flag === "dup" || row.flag === "missing")
                                    ? "text-[#ffad90]"
                                    : "text-[#f2efe8]"
                                }`}
                              >
                                <td className="py-2.5 pr-3 font-mono">{row.id}</td>
                                <td className="py-2.5 pr-3">{row.restaurant}</td>
                                <td className="py-2.5 text-right font-mono">
                                  {row.amount === null ? "Missing" : `₹${row.amount}`}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <p className="mt-3 text-xs text-[#a5b0b6]">
                          {dineStage === 0
                            ? "Four fictional rows · duplicate ID 101 · missing amount on order 102"
                            : "Duplicate 101 removed. Order 102 quarantined for review."}
                        </p>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setDineStage((s) => (s + 1) % 3)}
                    className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-[4px] px-5 py-3 text-sm font-semibold text-[#00171d] transition-opacity hover:opacity-90 cursor-pointer"
                    style={{ backgroundColor: tone }}
                  >
                    <span>
                      {dineStage === 0
                        ? "Clean records"
                        : dineStage === 1
                          ? "Calculate revenue"
                          : "Reset sample"}
                    </span>
                    {dineStage === 2 ? (
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              )}

              {/* 2: SQL Warehouse */}
              {activeTab === 2 && (
                <div>
                  <p className="font-mono text-xs font-semibold tracking-[0.1em] uppercase" style={{ color: tone }}>
                    Illustrative schema · gold.fact_sales
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {SCHEMA_DIMS.map((dim, idx) => {
                      const active = idx === schemaIdx;
                      return (
                        <button
                          key={dim.key}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSchemaIdx(idx)}
                          className="min-h-[44px] rounded-[3px] border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer"
                          style={{
                            borderColor: active ? tone : "rgba(255,255,255,0.28)",
                            backgroundColor: active ? tone : "transparent",
                            color: active ? "#061215" : "#dedad1",
                          }}
                        >
                          {dim.label}
                        </button>
                      );
                    })}
                  </div>

                  <pre
                    aria-live="polite"
                    className="mt-6 min-h-[140px] whitespace-pre-wrap bg-[#050b0e] p-5 font-mono text-sm leading-[1.7] text-[#e7f8ff]"
                  >
                    {`${SCHEMA_DIMS[schemaIdx].fk}\n     ↳ ${SCHEMA_DIMS[schemaIdx].pk}\n\n${SCHEMA_DIMS[schemaIdx].question}`}
                  </pre>
                </div>
              )}

              {/* 3: SQL Terminal Pro */}
              {activeTab === 3 && (
                <div>
                  <p className="font-mono text-xs font-semibold tracking-[0.1em] uppercase" style={{ color: tone }}>
                    Preset query · Sample cleaned orders
                  </p>
                  <pre className="mt-4 whitespace-pre-wrap bg-[#050b0e] p-5 font-mono text-sm leading-[1.65] text-[#e7f8ff]">
                    {`SELECT COUNT(*) AS orders,\n       SUM(amount) AS revenue\nFROM clean_orders;`}
                  </pre>

                  <button
                    type="button"
                    onClick={() => setSqlRan(true)}
                    className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-[4px] px-5 py-3 text-sm font-semibold text-[#00171d] transition-opacity hover:opacity-90 cursor-pointer"
                    style={{ backgroundColor: tone }}
                  >
                    <span>Run example</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <p aria-live="polite" className="mt-4 font-mono text-sm text-[#d6ece0]">
                    {sqlRan
                      ? `Orders: ${VALID_ORDERS.length}   /   Revenue: ₹${TOTAL_REVENUE.toLocaleString("en-IN")}   (fictional sample)`
                      : "Two cleaned fictional rows ready to aggregate."}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
