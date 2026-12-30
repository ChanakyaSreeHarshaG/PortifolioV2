"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const STUDIO_SERVICES = [
  {
    title: "Web development",
    description:
      "Responsive websites that help customers explore a business clearly, trust the brand, and get in touch effortlessly.",
  },
  {
    title: "App development",
    description:
      "Applications designed around the tasks people need to complete, from clear onboarding to dependable everyday use.",
  },
  {
    title: "UI/UX design",
    description:
      "User flows, wireframes, and editorial interface systems that let teams test an idea thoughtfully before development.",
  },
] as const;

export function SozoStudioInteractive() {
  const [selected, setSelected] = useState(0);
  const reduced = useReducedMotion();

  return (
    <div>
      <div className="divide-y divide-[#c2bbad] border-b border-[#c2bbad]">
        {STUDIO_SERVICES.map((service, idx) => {
          const active = idx === selected;
          return (
            <button
              key={service.title}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(idx)}
              className={[
                "flex min-h-[60px] w-full items-center justify-between py-5 text-left font-serif text-[clamp(1.45rem,2.4vw,2.5rem)] tracking-[-0.04em] transition-colors cursor-pointer",
                active ? "text-[#15120d]" : "text-[#5f5b52] hover:text-[#15120d]",
              ].join(" ")}
            >
              <span>{service.title}</span>
              <span aria-hidden="true" className="text-2xl">
                {active ? "↘" : "+"}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 min-h-[5.5rem]" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.p
            key={STUDIO_SERVICES[selected].title}
            initial={reduced ? false : { opacity: 0.25, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: reduced ? 0 : 0.25, ease: [0.2, 0.8, 0.2, 1] }}
            className="max-w-[44ch] text-[1.02rem] leading-[1.65] text-[#45423c]"
          >
            {STUDIO_SERVICES[selected].description}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
