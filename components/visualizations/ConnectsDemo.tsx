"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, FileSpreadsheet, FileText, RotateCcw } from "lucide-react";
import { FLAGSHIP_DEMO_STAGES } from "@/data/ventures";

export function ConnectsDemo() {
  const [stageIndex, setStageIndex] = useState(0);
  const reduced = useReducedMotion();
  const current = FLAGSHIP_DEMO_STAGES[stageIndex];
  const isFirst = stageIndex === 0;
  const isLast = stageIndex === FLAGSHIP_DEMO_STAGES.length - 1;

  return (
    <div
      id="product-flow"
      className="border border-[#563039] bg-[#111011] shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
    >
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#32272a] px-5 py-4 text-xs sm:text-[0.82rem]">
        <strong className="font-semibold tracking-[0.02em] text-[#f2efe8]">
          SOZO Connects
        </strong>
        <span className="text-[#c9b7bc]">
          Illustrative workflow · Fictional data only
        </span>
      </div>

      {/* Stage controls */}
      <div
        role="group"
        aria-label="SOZO Connects workflow stages"
        className="grid grid-cols-2 gap-2 px-4 pt-4 sm:grid-cols-4 sm:px-5 sm:pt-5"
      >
        {FLAGSHIP_DEMO_STAGES.map((stage, idx) => {
          const active = idx === stageIndex;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setStageIndex(idx)}
              aria-current={active ? "step" : undefined}
              className={[
                "min-h-[48px] border px-2 py-2 text-center text-[0.79rem] font-semibold transition-colors cursor-pointer sm:text-[0.82rem]",
                active
                  ? "border-[#ff6675] bg-[#3b151e] text-[#ffffff]"
                  : "border-[#3c3436] bg-[#191718] text-[#cfcbc4] hover:border-[#786569] hover:text-[#ffffff]",
              ].join(" ")}
            >
              {stage.step}
            </button>
          );
        })}
      </div>

      {/* Stage content area */}
      <div className="min-h-[272px] px-4 py-6 sm:px-5 sm:py-7" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={reduced ? false : { opacity: 0.2, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: reduced ? 0 : 0.22, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <h3 className="font-display text-[1.25rem] font-bold tracking-[-0.02em] text-[#f2efe8]">
          {current.title}
        </h3>
        <p className="mt-2 max-w-[54ch] text-[0.9rem] leading-[1.55] text-[#b8b3ad]">
          {current.description}
        </p>

        {/* Stage 0: Upload */}
        {current.id === "upload" && (
          <div className="mt-5 flex flex-col items-center justify-center gap-2.5 border border-dashed border-[#685a5d] bg-[#181516] px-4 py-8 text-center">
            <FileText className="h-9 w-9 text-[#ff6675]" aria-hidden="true" />
            <strong className="font-mono text-sm text-[#f2efe8]">
              {current.fileName}
            </strong>
            <span className="text-xs text-[#a5a5a5]">{current.note}</span>
          </div>
        )}

        {/* Stage 1: Extract */}
        {current.id === "extract" && (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[300px] border-collapse text-left text-[0.8rem] sm:text-[0.85rem]">
              <thead>
                <tr className="border-b border-[#3a3234] text-[0.72rem] tracking-[0.08em] text-[#a5a5a5] uppercase">
                  <th className="py-2.5 pr-3 font-semibold">Date</th>
                  <th className="py-2.5 pr-3 font-semibold">Description</th>
                  <th className="py-2.5 pr-3 font-semibold">Type</th>
                  <th className="py-2.5 text-right font-semibold">Amount</th>
                </tr>
              </thead>
              <tbody>
                {current.rows.map((row) => (
                  <tr
                    key={`${row.date}-${row.description}`}
                    className="border-b border-[#2b2627] text-[#eae6de]"
                  >
                    <td className="py-3 pr-3 whitespace-nowrap text-[#c9c5be]">
                      {row.date}
                    </td>
                    <td className="py-3 pr-3 font-medium">{row.description}</td>
                    <td className="py-3 pr-3">
                      <span
                        className={
                          row.type === "Credit"
                            ? "text-[#a9e5bb]"
                            : "text-[#f8b8be]"
                        }
                      >
                        {row.type}
                      </span>
                    </td>
                    <td className="py-3 text-right font-mono tabular-nums whitespace-nowrap">
                      {row.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-[#a5a5a5]">{current.note}</p>
          </div>
        )}

        {/* Stage 2: Validate */}
        {current.id === "validate" && (
          <div className="mt-5">
            <ul className="divide-y divide-[#2d2729] border-y border-[#2d2729]">
              {current.checks.map((check) => {
                const needsReview = check.status === "Requires review";
                return (
                  <li
                    key={check.label}
                    className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-sm"
                  >
                    <span className="font-medium text-[#f2efe8]">{check.label}</span>
                    <span
                      className={
                        needsReview
                          ? "font-medium text-[#ffd089]"
                          : "font-medium text-[#c9c5be]"
                      }
                    >
                      {check.status}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-xs text-[#a5a5a5]">{current.note}</p>
          </div>
        )}

        {/* Stage 3: Export */}
        {current.id === "export" && (
          <div className="mt-5">
            <div className="flex items-center gap-3 border border-[#3e3134] bg-[#171314] px-4 py-3">
              <FileSpreadsheet className="h-5 w-5 shrink-0 text-[#ff6675]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-mono text-sm font-semibold text-[#f2efe8]">
                  {current.fileName}
                </p>
                <p className="text-xs text-[#a5a5a5]">{current.note}</p>
              </div>
            </div>
            <pre className="mt-3 overflow-x-auto border border-[#2a2325] bg-[#0b0a0a] p-3.5 font-mono text-[0.73rem] leading-[1.6] text-[#d6d2c9] sm:text-[0.78rem]">
              {current.csvPreview.join("\n")}
            </pre>
          </div>
        )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer step navigation */}
      <div className="flex items-center justify-between gap-3 border-t border-[#32272a] px-4 py-3.5 sm:px-5">
        <button
          type="button"
          onClick={() => setStageIndex((i) => Math.max(0, i - 1))}
          disabled={isFirst}
          className="inline-flex min-h-[44px] items-center gap-2 border border-[#5a4e50] px-4 text-sm font-semibold text-[#f2efe8] transition-colors hover:border-[#f2efe8] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Previous</span>
        </button>

        <span className="text-xs tabular-nums text-[#a5a5a5]">
          Step {stageIndex + 1} of {FLAGSHIP_DEMO_STAGES.length}
        </span>

        <button
          type="button"
          onClick={() =>
            setStageIndex((i) => (isLast ? 0 : Math.min(FLAGSHIP_DEMO_STAGES.length - 1, i + 1)))
          }
          className="inline-flex min-h-[44px] items-center gap-2 border border-[#ff6675] bg-[#3b151e] px-4 text-sm font-semibold text-[#ffffff] transition-colors hover:bg-[#d62839] hover:border-[#d62839] cursor-pointer"
        >
          {isLast ? (
            <>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Restart</span>
            </>
          ) : (
            <>
              <span>Next step</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <noscript>
        <p className="border-t border-[#32272a] px-5 py-4 text-xs text-[#b8b3ad]">
          Static workflow overview: 1. Sample PDF intake (illustration only) → 2. Extract fictional
          transaction rows → 3. Review format &amp; ledger mapping → 4. Preview accounting_export.csv.
          No live file upload or accounting integration.
        </p>
      </noscript>
    </div>
  );
}
