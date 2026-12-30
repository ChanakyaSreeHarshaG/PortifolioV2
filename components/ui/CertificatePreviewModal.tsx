"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Minus, Plus, RotateCcw, ShieldCheck, X } from "lucide-react";
import type { CredentialItem } from "@/data/types";

interface CertificatePreviewModalProps {
  credential: CredentialItem | null;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLElement | null>;
}

export function CertificatePreviewModal({
  credential,
  onClose,
  triggerRef,
}: CertificatePreviewModalProps) {
  const prefersReduced = useReducedMotion();
  const [zoom, setZoom] = useState(1);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusedRef = useRef<HTMLElement | null>(null);
  const isOpen = Boolean(credential && credential.previewImage);

  // Manage zoom reset, scroll lock, initial focus, Escape key, focus trap, and focus restoration
  useEffect(() => {
    if (!isOpen) return undefined;

    const triggerEl = triggerRef?.current ?? null;
    prevFocusedRef.current =
      (document.activeElement instanceof HTMLElement ? document.activeElement : null) ??
      triggerEl;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);

        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      const restoreTarget = triggerEl ?? prevFocusedRef.current;
      if (restoreTarget && typeof restoreTarget.focus === "function") {
        restoreTarget.focus();
      }
    };
  }, [isOpen, onClose, triggerRef]);

  const handleOpenCloseZoom = () => setZoom(1);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence onExitComplete={handleOpenCloseZoom}>
      {isOpen && credential && credential.previewImage && (
        <motion.div
          key="cert-modal-backdrop"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.01 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/82 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            aria-describedby="cert-modal-desc"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-h-[92svh] w-full max-w-[1040px] flex-col overflow-hidden rounded-[6px] border border-white/20 bg-[#111111] text-[#f2efe6] shadow-2xl"
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/15 px-4 py-4 sm:px-6">
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#aca9a4] uppercase">
                  {credential.issuerFull} &nbsp;·&nbsp; {credential.code}
                </p>
                <h3
                  id="cert-modal-title"
                  className="font-display mt-1 text-lg leading-snug font-bold tracking-[-0.025em] text-[#f2efe6] sm:text-xl"
                >
                  {credential.shortTitle}
                </h3>
                <p id="cert-modal-desc" className="mt-1 font-mono text-xs text-[#c5c2be]">
                  {credential.dateLabel}
                  {credential.expiryDate ? ` · Expires ${credential.expiryDate}` : ""}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {/* Optional zoom controls */}
                <div
                  role="group"
                  aria-label="Preview zoom controls"
                  className="hidden items-center rounded-[4px] border border-white/15 bg-[#191919] sm:flex"
                >
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                    disabled={zoom <= 1}
                    aria-label="Zoom out"
                    className="grid h-9 w-9 place-items-center text-[#f2efe6] transition-colors hover:text-[#ff6067] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="min-w-[46px] text-center font-mono text-[11px] tabular-nums text-[#c5c2be]">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))))}
                    disabled={zoom >= 2}
                    aria-label="Zoom in"
                    className="grid h-9 w-9 place-items-center text-[#f2efe6] transition-colors hover:text-[#ff6067] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    disabled={zoom === 1}
                    aria-label="Reset zoom"
                    className="grid h-9 w-9 place-items-center border-l border-white/15 text-[#f2efe6] transition-colors hover:text-[#ff6067] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-[4px] border border-white/25 bg-[#1b1b1b] text-[#f2efe6] transition-colors hover:border-[#ff6067] hover:text-[#ff6067] cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Responsive sanitized certificate preview viewport */}
            <div className="flex-1 overflow-auto bg-[#090909] p-3 sm:p-6">
              <div className="mx-auto flex min-h-[220px] items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={credential.previewImage}
                  alt={credential.previewAlt ?? `${credential.title} certificate preview`}
                  style={{
                    width: zoom === 1 ? "auto" : `${Math.round(zoom * 100)}%`,
                    maxWidth: zoom === 1 ? "100%" : "none",
                    maxHeight: zoom === 1 ? "64svh" : "none",
                  }}
                  className="block h-auto rounded-[3px] border border-white/10 bg-white shadow-lg transition-[width] duration-200 select-none"
                  draggable={false}
                />
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 bg-[#141414] px-4 py-3 sm:px-6">
              <p className="flex items-center gap-2 text-xs text-[#b8b4ad]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#ff6067]" aria-hidden="true" />
                <span>
                  {credential.privacyNote ?? "Personal identifiers removed for privacy."}
                </span>
              </p>

              <div className="flex items-center gap-3">
                {credential.verifyUrl && (
                  <a
                    href={credential.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[4px] border border-[#ff6067] bg-[#ff6067] px-3.5 text-xs font-semibold text-[#0a0a0a] transition-opacity hover:opacity-90"
                  >
                    <span>Verify credential</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[38px] items-center rounded-[4px] border border-white/25 px-3.5 text-xs font-semibold text-[#f2efe6] transition-colors hover:border-white hover:bg-white/10 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
