"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { PROFILE } from "@/data/profile";

const LETTER_PATHS = [
  { x: 0, d: "M100 99H62V48Q62 31 50 31T38 48V208Q38 225 50 225T62 208V153H100V204Q100 256 50 256T0 204V52Q0 0 50 0T100 52Z" },
  { x: 106, d: "M0 3H38V109H62V3H100V253H62V143H38V253H0Z" },
  { x: 212, d: "M0 253L22 3H78L100 253H62L59 205H41L38 253ZM42 174H58L50 45Z" },
  { x: 318, d: "M0 253V3H39L68 158L64 3H100V253H62L32 100L36 253Z" },
  { x: 424, d: "M0 253L22 3H78L100 253H62L59 205H41L38 253ZM42 174H58L50 45Z" },
  { x: 530, d: "M0 253V3H38V105L64 3H102L70 118L104 253H64L43 153L38 170V253Z" },
  { x: 636, d: "M0 3H39L51 111L65 3H101L70 157V253H32V157Z" },
  { x: 742, d: "M0 253L22 3H78L100 253H62L59 205H41L38 253ZM42 174H58L50 45Z" },
] as const;

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const artImgRef = useRef<HTMLImageElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const footRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const type = typeRef.current;
    const art = artRef.current;
    const artImg = artImgRef.current;
    const intro = introRef.current;
    const foot = footRef.current;

    if (!hero || !type || !art || !artImg || !intro || !foot) {
      return undefined;
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const ease = "cubic-bezier(.2,.8,.2,1)";
    const letters = Array.from(type.querySelectorAll<SVGPathElement>("path"));
    const activeAnimations: Animation[] = [];

    const reveal = (
      el: Element,
      keyframes: Keyframe[],
      duration: number,
      delay = 0
    ) => {
      if (motionQuery.matches || typeof el.animate !== "function") return;
      activeAnimations.push(
        el.animate(keyframes, { duration, delay, easing: ease, fill: "backwards" })
      );
    };

    // Entrance choreography matching Chanakya-Hero-V2.html
    letters.forEach((pathEl, i) => {
      reveal(
        pathEl,
        [{ transform: "translateY(106%)" }, { transform: "translateY(0)" }],
        740,
        i * 52
      );
    });

    reveal(
      artImg,
      [
        { transform: "translateY(38px) scale(0.97)", opacity: 0, filter: "brightness(0.15) saturate(0.86)" },
        { transform: "translateY(0) scale(1)", opacity: 1, filter: "brightness(1) saturate(0.86)" },
      ],
      1040,
      265
    );

    reveal(
      intro,
      [
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      520,
      530
    );

    reveal(
      foot,
      [
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      520,
      760
    );

    // Independent mouse-responsive & scroll-driven parallax (rAF lerped, stops when settled)
    let targetX = 0;
    let targetY = 0;
    let currX = 0;
    let currY = 0;
    let rafId = 0;

    const applyParallax = () => {
      rafId = 0;
      currX += (targetX - currX) * 0.13;
      currY += (targetY - currY) * 0.13;

      const heroHeight = hero.offsetHeight || 1;
      const progress = motionQuery.matches
        ? 0
        : Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / heroHeight));
      const damp = Math.min(1, window.innerWidth / 1050);

      if (motionQuery.matches) {
        type.style.transform = "";
        art.style.transform = "translateX(-50%)";
        return;
      }

      type.style.transform = `translate3d(${(-currX * 13 * damp).toFixed(2)}px, ${(
        -currY * 6 -
        progress * heroHeight * 0.105
      ).toFixed(2)}px, 0)`;

      art.style.transform = `translateX(-50%) translate3d(${(
        currX * 8 * damp
      ).toFixed(2)}px, ${(currY * 4 + progress * heroHeight * 0.06).toFixed(
        2
      )}px, 0) scale(${(1 + progress * 0.085).toFixed(4)})`;

      if (Math.abs(targetX - currX) + Math.abs(targetY - currY) > 0.004) {
        rafId = window.requestAnimationFrame(applyParallax);
      }
    };

    const requestTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyParallax);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || motionQuery.matches) return;
      targetX = (2 * e.clientX) / window.innerWidth - 1;
      targetY = (2 * e.clientY) / window.innerHeight - 1;
      requestTick();
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      requestTick();
    };

    const handleMotionChange = () => {
      targetX = 0;
      targetY = 0;
      currX = 0;
      currY = 0;
      if (motionQuery.matches) {
        activeAnimations.forEach((anim) => anim.cancel());
      }
      requestTick();
    };

    hero.addEventListener("pointermove", handlePointerMove);
    hero.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", requestTick, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    // Initialize transforms immediately for consistent hydration/scroll state
    requestTick();

    return () => {
      activeAnimations.forEach((anim) => anim.cancel());
      if (rafId) window.cancelAnimationFrame(rafId);
      hero.removeEventListener("pointermove", handlePointerMove);
      hero.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", requestTick);
      window.removeEventListener("resize", requestTick);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="ed-hero-v2 relative isolate w-full overflow-hidden"
    >
      {/* Subtle static film grain (GPU-light, pointer-events-none) */}
      <div aria-hidden="true" className="ed-hero-v2-grain pointer-events-none absolute inset-0 z-0" />

      {/* Upper-corner intro (left: name & role, right: concise positioning) */}
      <div ref={introRef} className="ed-hero-v2-intro z-40">
        <div className="ed-hero-v2-intro-left">
          <h1 id="hero-heading" className="ed-hero-v2-h1">
            {PROFILE.displayName}
          </h1>
          <span className="block text-[#dcd8d0]">Data Engineer &amp; Product Builder</span>
        </div>
        <p className="ed-hero-v2-intro-right text-right text-[#f2efe8]">
          Engineer by curiosity.
          <br />
          Builder by choice.
        </p>
      </div>

      {/* Independent full-width tall condensed crimson CHANAKYA SVG (~5% reduced height) */}
      <div ref={typeRef} className="ed-hero-v2-type z-10" aria-hidden="true">
        <svg viewBox="0 0 842 256" fill="currentColor" preserveAspectRatio="none">
          {LETTER_PATHS.map((letter, idx) => (
            <g key={idx} transform={`translate(${letter.x} 0)`}>
              <path fillRule="evenodd" d={letter.d} />
            </g>
          ))}
        </svg>
      </div>

      {/* Independent centered transparent foreground portrait (no container, no bg) */}
      <div ref={artRef} className="ed-hero-v2-art z-20">
        <Image
          ref={artImgRef}
          src="/images/chanakya-hero-v2-portrait.webp"
          alt="Centered editorial portrait of Guddanti Chanakya Sree Harsha in a black suit"
          width={800}
          height={1200}
          priority
          sizes="(max-width: 680px) 88vw, (max-width: 1200px) 61vw, 62svh"
          className="ed-hero-v2-img"
        />
      </div>

      {/* Smooth transition gradient into the #0a0a0a About section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-24 bg-gradient-to-t from-[#0a0a0a] via-[#050505]/70 to-transparent"
      />

      {/* Lower corners (left: Explore work, right: Location) */}
      <div ref={footRef} className="ed-hero-v2-footer z-40">
        <a href="#two-worlds" className="ed-hero-v2-explore group">
          <span>Explore work</span>
          <ArrowDown
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>
        <span className="text-[#dedad2]">{PROFILE.location}</span>
      </div>
    </section>
  );
}
