"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { RESUME_URL } from "@/lib/site";
import { ExternalEditorialLink } from "@/components/ui/EditorialPrimitives";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function ContactSection() {
  const reduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked — fallback stays accessible via mailto link
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="ed-section border-t border-[#242424] bg-[#0a0a0a]"
    >
      <div className="ed-wrap">
        <p className="ed-eyebrow">Contact</p>
        <h2
          id="contact-heading"
          className="font-display mt-5 text-[clamp(2.85rem,9.2vw,8.8rem)] leading-[0.88] font-bold tracking-[-0.055em]"
        >
          <span className="block overflow-hidden">
            <motion.span
              className="block text-[#f2efe8]"
              initial={reduced ? false : { y: "100%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: reduced ? 0 : 0.55, ease: EASE_EDITORIAL }}
            >
              LET&apos;S BUILD
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <motion.span
              className="block text-[#d62839]"
              initial={reduced ? false : { y: "100%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: reduced ? 0 : 0.58, delay: reduced ? 0 : 0.08, ease: EASE_EDITORIAL }}
            >
              SOMETHING.
            </motion.span>
          </span>
        </h2>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : 0.16, ease: EASE_EDITORIAL }}
          className="mt-6 max-w-[52ch] text-[1.08rem] leading-[1.6] text-[#b4b0a8]"
        >
          {PROFILE.contactLead}
        </motion.p>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: reduced ? 0 : 0.35, delay: reduced ? 0 : 0.2, ease: EASE_EDITORIAL }}
            className="flex flex-wrap items-center gap-3"
          >
            <a
              href={`mailto:${PROFILE.email}`}
              className="ed-inline-link text-[#f2efe8]"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#444] px-3 text-xs font-semibold text-[#dedad1] transition-colors duration-200 hover:border-[#ff6067] hover:text-[#ff6067] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#a9e5bb]" aria-hidden="true" />
                  <span>Email copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </motion.div>

          {[
            { href: PROFILE.githubUrl, label: "GitHub" },
            { href: PROFILE.linkedinUrl, label: "LinkedIn" },
            { href: PROFILE.sozoUrl, label: "SOZO" },
            { href: RESUME_URL, label: "Résumé (PDF)" },
          ].map((link, idx) => (
            <motion.div
              key={link.label}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: reduced ? 0 : 0.32,
                delay: reduced ? 0 : 0.25 + idx * 0.05,
                ease: EASE_EDITORIAL,
              }}
            >
              <ExternalEditorialLink href={link.href} label={link.label} />
            </motion.div>
          ))}

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: reduced ? 0 : 0.32, delay: reduced ? 0 : 0.45, ease: EASE_EDITORIAL }}
            className="sm:ml-auto"
          >
            <a
              href="#hero"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#b4b0a8] transition-colors duration-200 hover:text-[#f2efe8]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
