"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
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

const PORTRAIT_BASE_W = 800;
const PORTRAIT_BASE_H = 1200;

type StageMetrics = {
  stageW: number;
  stageH: number;
  isPhone: boolean;
  startX: number;
  startY: number;
  startH: number;
  endX: number;
  endY: number;
  endH: number;
};

function smoothstep(p: number, a: number, b: number): number {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

function mix(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function computeMetrics(stageW: number, stageH: number, bioH: number): StageMetrics {
  const isPhone = stageW <= 760 && stageH > 460;
  const startH = Math.min(
    stageH - 8,
    stageW * (isPhone ? 1.38 : 0.92),
    stageH * (isPhone ? 0.72 : 0.91)
  );
  const startX = stageW * 0.5;
  const rawStartY = stageH * (isPhone ? 0.91 : 1.0) - startH;
  const startY = isPhone ? Math.max(stageH * 0.23, rawStartY) : rawStartY;

  if (isPhone) {
    const safeBioSpace = Math.max(250, bioH + 28);
    const availH = Math.max(176, stageH - safeBioSpace - 18);
    const endH = Math.min(stageW * 0.9, availH);
    const endW = (endH * 2) / 3;
    const desiredEndX = stageW * (stageW <= 360 ? 0.515 : 0.535);
    const endX = Math.min(stageW - endW * 0.5 - 8, Math.max(endW * 0.5 + 8, desiredEndX));
    const endY = Math.max(12, (stageH - safeBioSpace - endH) * 0.5 + 6);
    return { stageW, stageH, isPhone, startX, startY, startH, endX, endY, endH };
  }

  const endH = Math.min(stageH * 0.84, stageW * 0.63, stageH - 22);
  const endX = stageW * 0.742;
  const endY = Math.max(18, (stageH - endH) * 0.5 + stageH * 0.032);
  return { stageW, stageH, isPhone, startX, startY, startH, endX, endY, endH };
}

const DEFAULT_METRICS = computeMetrics(1440, 826, 360);

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function HeroAboutScrollStage() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const typeWrapRef = useRef<HTMLDivElement>(null);
  const portraitParallaxRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const introParallaxRef = useRef<HTMLDivElement>(null);
  const footParallaxRef = useRef<HTMLDivElement>(null);

  const [metrics, setMetrics] = useState<StageMetrics>(DEFAULT_METRICS);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isBioInteractive, setIsBioInteractive] = useState(false);
  const [isHeroInteractive, setIsHeroInteractive] = useState(true);
  const [hasMounted, setHasMounted] = useState(false);

  const metricsRef = useRef<StageMetrics>(DEFAULT_METRICS);
  useEffect(() => {
    metricsRef.current = metrics;
  }, [metrics]);

  useIsoLayoutEffect(() => {
    setHasMounted(true);
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);

    const measure = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const stageW = stage.clientWidth || window.innerWidth;
      const stageH = stage.clientHeight || window.innerHeight - (window.innerWidth >= 768 ? 74 : 68);
      const bioH = bioRef.current?.offsetHeight || 310;
      const next = computeMetrics(stageW, stageH, bioH);
      metricsRef.current = next;
      setMetrics(next);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (stageRef.current) ro.observe(stageRef.current);
    if (bioRef.current) ro.observe(bioRef.current);

    const onMotion = () => setReducedMotion(motionQuery.matches);
    motionQuery.addEventListener("change", onMotion);
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      ro.disconnect();
      motionQuery.removeEventListener("change", onMotion);
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Shorter, tighter scroll wrapper: 178svh desktop (~86svh effective travel), 162svh mobile
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 74px", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const p = Math.min(1, Math.max(0, latest));
    const heroActive = p < 0.15;
    const bioActive = p > 0.68;
    setIsHeroInteractive((prev) => (prev === heroActive ? prev : heroActive));
    setIsBioInteractive((prev) => (prev === bioActive ? prev : bioActive));
  });

  // STAGE A (0–15%): Hero corner text & Explore work fade out immediately
  const cornersOpacity = useTransform(scrollYProgress, (p) =>
    1 - smoothstep(p, 0, 0.15)
  );
  const cornersVisibility = useTransform(scrollYProgress, (p) =>
    p >= 0.15 ? "hidden" : "visible"
  );

  // STAGE A–B (0–40%): Background CHANAKYA shifts subtly upward & left, scales slightly, fades 1→0
  const nameOpacity = useTransform(scrollYProgress, (p) =>
    1 - smoothstep(p, 0.08, 0.39)
  );
  const nameY = useTransform(
    scrollYProgress,
    (p) => `${(-22 * smoothstep(p, 0, 0.4)).toFixed(3)}%`
  );
  const nameX = useTransform(
    scrollYProgress,
    (p) => `${(-3.2 * smoothstep(p, 0.05, 0.4)).toFixed(3)}%`
  );
  const nameScale = useTransform(scrollYProgress, (p) =>
    mix(1, 0.955, smoothstep(p, 0.04, 0.4))
  );

  // STAGE A–F (0–85%): Portrait starts moving IMMEDIATELY (no dead scroll!) → settles at 74.2%
  const portraitTransform = useTransform(scrollYProgress, (p) => {
    const m = metricsRef.current;
    const t = smoothstep(p, 0.0, 0.72);
    const x = mix(m.startX, m.endX, t);
    const y = mix(m.startY, m.endY, t);
    const z = mix(m.startH, m.endH, t);
    const tx = x - z / 3;
    const scale = z / PORTRAIT_BASE_H;
    return `translate3d(${tx.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(5)})`;
  });

  // STAGE B–C (10–62%): Smooth color → monochrome transformation
  const portraitFilter = useTransform(scrollYProgress, (p) => {
    const g = smoothstep(p, 0.1, 0.62);
    const sat = mix(0.86, 0, g);
    const con = mix(1.04, 1.08, g);
    return `grayscale(${g.toFixed(3)}) saturate(${sat.toFixed(3)}) contrast(${con.toFixed(3)})`;
  });

  // STAGE C (25–65%): Crimson circle scales 0.55 → 1 and fades in behind portrait head & shoulders
  const discOpacity = useTransform(scrollYProgress, (p) =>
    smoothstep(p, 0.24, 0.62)
  );
  const discTransform = useTransform(scrollYProgress, (p) => {
    const m = metricsRef.current;
    const t = smoothstep(p, 0.0, 0.72);
    const x = mix(m.startX, m.endX, t);
    const y = mix(m.startY, m.endY, t);
    const z = mix(m.startH, m.endH, t);
    const grow = smoothstep(p, 0.24, 0.68);
    const diam = z * 0.484 * mix(0.55, 1, grow);
    const dx = x - diam / 2;
    const dy = y + 0.246 * z - diam / 2;
    return `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${(diam / 100).toFixed(5)})`;
  });

  // Ambient crimson light develops gently behind right side during transition
  const ambientOpacity = useTransform(scrollYProgress, (p) =>
    mix(0.35, 1, smoothstep(p, 0.12, 0.6))
  );

  // STAGE C–E (25–85%): Overlapping About reveals — NO prolonged empty left side!
  const bioVisibility = useTransform(scrollYProgress, (p) =>
    p > 0.22 ? "visible" : "hidden"
  );

  // Eyebrow appears at 25–45%
  const bioEyebrowOpacity = useTransform(scrollYProgress, (p) =>
    smoothstep(p, 0.25, 0.45)
  );
  const bioEyebrowY = useTransform(
    scrollYProgress,
    (p) => (1 - smoothstep(p, 0.25, 0.45)) * 14
  );

  // Masked vertical heading reveals (35–75%) — readable BEFORE portrait stops moving!
  const bioLine1Opacity = useTransform(scrollYProgress, (p) =>
    smoothstep(p, 0.34, 0.56)
  );
  const bioLine1Y = useTransform(
    scrollYProgress,
    (p) => (1 - smoothstep(p, 0.34, 0.56)) * 30
  );

  const bioLine2Opacity = useTransform(scrollYProgress, (p) =>
    smoothstep(p, 0.43, 0.67)
  );
  const bioLine2Y = useTransform(
    scrollYProgress,
    (p) => (1 - smoothstep(p, 0.43, 0.67)) * 30
  );

  // Description, Currently building line, and Discover my journey (55–85%)
  const bioCopyOpacity = useTransform(scrollYProgress, (p) =>
    smoothstep(p, 0.53, 0.76)
  );
  const bioCopyY = useTransform(
    scrollYProgress,
    (p) => (1 - smoothstep(p, 0.53, 0.76)) * 16
  );

  const bioBuildingOpacity = useTransform(scrollYProgress, (p) =>
    smoothstep(p, 0.6, 0.8)
  );
  const bioBuildingY = useTransform(
    scrollYProgress,
    (p) => (1 - smoothstep(p, 0.6, 0.8)) * 14
  );

  const bioCtaOpacity = useTransform(scrollYProgress, (p) =>
    smoothstep(p, 0.66, 0.85)
  );
  const bioCtaY = useTransform(
    scrollYProgress,
    (p) => (1 - smoothstep(p, 0.66, 0.85)) * 14
  );

  // Entrance choreography & pointer parallax strictly isolated on inner wrappers
  useEffect(() => {
    if (reducedMotion || !hasMounted) return undefined;
    const stage = stageRef.current;
    const typeWrap = typeWrapRef.current;
    const portraitParallax = portraitParallaxRef.current;
    const portraitImg = portraitImgRef.current;
    const introParallax = introParallaxRef.current;
    const footParallax = footParallaxRef.current;
    if (!stage || !typeWrap || !portraitParallax || !portraitImg || !introParallax || !footParallax) {
      return undefined;
    }

    const ease = "cubic-bezier(.22,1,.36,1)";
    const activeAnimations: Animation[] = [];
    const runAnim = (el: Element, keyframes: Keyframe[], duration: number, delay = 0) => {
      if (typeof el.animate !== "function") return;
      activeAnimations.push(
        el.animate(keyframes, { duration, delay, easing: ease, fill: "backwards" })
      );
    };

    if (window.scrollY < 16) {
      const letters = Array.from(typeWrap.querySelectorAll<SVGPathElement>("path"));
      letters.forEach((pathEl, i) => {
        runAnim(
          pathEl,
          [{ transform: "translateY(106%)" }, { transform: "translateY(0)" }],
          740,
          i * 52
        );
      });

      runAnim(
        portraitImg,
        [
          { transform: "translateY(38px) scale(0.97)", opacity: 0, filter: "brightness(0.18)" },
          { transform: "translateY(0) scale(1)", opacity: 1, filter: "brightness(1)" },
        ],
        1040,
        240
      );

      runAnim(
        introParallax,
        [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
        520,
        520
      );
      runAnim(
        footParallax,
        [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
        520,
        740
      );
    }

    // Pointer parallax smoothly fades to zero as scroll progresses (0–18%)
    let targetX = 0;
    let targetY = 0;
    let currX = 0;
    let currY = 0;
    let rafId = 0;

    const tick = () => {
      rafId = 0;
      currX += (targetX - currX) * 0.14;
      currY += (targetY - currY) * 0.14;

      const p = scrollYProgress.get();
      const fadeOut = 1 - smoothstep(p, 0, 0.18);
      const damp = Math.min(1, window.innerWidth / 1050) * fadeOut;

      typeWrap.style.transform = `translate3d(${(-currX * 13 * damp).toFixed(2)}px, ${(-currY * 6 * damp).toFixed(2)}px, 0)`;
      portraitParallax.style.transform = `translate3d(${(currX * 9 * damp).toFixed(2)}px, ${(currY * 4.5 * damp).toFixed(2)}px, 0)`;

      if (Math.abs(targetX - currX) + Math.abs(targetY - currY) > 0.004 && fadeOut > 0.01) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const requestTick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || scrollYProgress.get() > 0.2) return;
      targetX = (2 * e.clientX) / window.innerWidth - 1;
      targetY = (2 * e.clientY) / window.innerHeight - 1;
      requestTick();
    };
    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      requestTick();
    };
    const unsubScroll = scrollYProgress.on("change", () => requestTick());

    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerleave", onPointerLeave);

    return () => {
      activeAnimations.forEach((a) => a.cancel());
      if (rafId) cancelAnimationFrame(rafId);
      unsubScroll();
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [hasMounted, reducedMotion, scrollYProgress]);

  if (reducedMotion) {
    return (
      <section
        id="hero"
        aria-labelledby="hero-heading"
        className="relative isolate bg-[#050505] text-[#faf8f4]"
      >
        <div className="ed-wrap grid min-h-[calc(100svh-74px)] grid-cols-1 items-center gap-10 py-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h1 id="hero-heading" className="font-display text-sm font-semibold tracking-[0.06em] text-[#dedad2] uppercase">
              {PROFILE.displayName} · Data Engineer &amp; Product Builder
            </h1>
            <p className="mt-4 font-mono text-xs font-semibold tracking-[0.14em] text-[#c5c0bc] uppercase">
              01 / Introduction
            </p>
            <h2
              id="about"
              className="font-display mt-3 text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.9] font-bold tracking-[-0.06em] text-[#f5f1e9]"
            >
              Behind <br />
              the{" "}
              <span className="font-serif font-normal italic text-[#f05656]">
                name.
              </span>
            </h2>
            <p className="mt-6 max-w-[44ch] text-[1.06rem] leading-[1.6] text-[#c7c3c0]">
              I’m Chanakya Sree Harsha, a data engineer and product builder based in Telangana,
              India. I enjoy turning complex data into reliable systems and building software that
              solves everyday problems.
            </p>
            <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-[#c7c3c0]">
              <span className="h-2 w-2 rounded-full bg-[#ff545a]" aria-hidden="true" />
              <span>Currently building</span>
              <Link
                href="/ventures/sozo-connects"
                className="inline-flex items-center gap-1 font-semibold text-[#f5f1e9] underline decoration-[#f5f1e9]/40 underline-offset-4 hover:text-[#ff545a] hover:decoration-[#ff545a]"
              >
                <span>SOZO Connects</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <span className="text-[#9b9892]">· In development</span>
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Link href="/about" className="ed-inline-link group text-[#f5f1e9]">
                <span>Discover my journey</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href="#two-worlds" className="ed-inline-link text-[#c7c3c0]">
                <span>Explore work</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="relative flex justify-center lg:col-span-6">
            <div
              aria-hidden="true"
              className="absolute top-[11%] h-[52%] aspect-square rounded-full bg-[#c53639]"
            />
            <Image
              src="/images/chanakya-hero-v2-portrait.webp"
              alt="Monochrome editorial portrait of Guddanti Chanakya Sree Harsha in a black suit"
              width={PORTRAIT_BASE_W}
              height={PORTRAIT_BASE_H}
              priority
              sizes="(max-width: 768px) 80vw, 440px"
              className="relative z-10 h-auto max-h-[70svh] w-auto object-contain grayscale contrast-105 [mask-image:linear-gradient(to_bottom,#000_0%,#000_84%,transparent_99%)]"
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <div
      ref={trackRef}
      id="hero"
      className="relative h-[162svh] w-full bg-[#020202] md:h-[178svh]"
    >
      {/* Semantic #about anchor targeting settled composition */}
      <div
        id="about"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0"
        style={{ top: "calc(100% - 100svh)", height: "1px" }}
      />

      <section
        ref={stageRef}
        aria-labelledby="hero-heading"
        className="sticky top-[68px] isolate h-[calc(100svh-68px)] w-full overflow-hidden bg-[#020202] text-[#faf8f4] md:top-[74px] md:h-[calc(100svh-74px)]"
      >
        {/* Ambient crimson lighting developing smoothly during transition */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: ambientOpacity }}
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_70%_55%,rgba(84,15,20,0.42)_0%,rgba(12,4,5,0.2)_45%,transparent_75%)]"
        />

        {/* Subtle static film grain */}
        <div
          aria-hidden="true"
          className="ed-hero-v2-grain pointer-events-none absolute inset-0 z-0"
        />

        {/* STAGE A (0–15%): Hero upper-corner labels */}
        <motion.div
          style={{
            opacity: cornersOpacity,
            visibility: cornersVisibility,
            pointerEvents: isHeroInteractive ? "auto" : "none",
          }}
          className="ed-hero-v2-intro z-40"
        >
          <div ref={introParallaxRef} className="flex w-full items-start justify-between gap-4">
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
        </motion.div>

        {/* STAGE A–B (0–40%): Full-width crimson CHANAKYA SVG */}
        <motion.div
          style={{ opacity: nameOpacity, y: nameY, x: nameX, scale: nameScale }}
          aria-hidden="true"
          className="ed-hero-v2-type z-10"
        >
          <div ref={typeWrapRef} className="h-full w-full will-change-transform">
            <svg viewBox="0 0 842 256" fill="currentColor" preserveAspectRatio="none">
              {LETTER_PATHS.map((letter, idx) => (
                <g key={idx} transform={`translate(${letter.x} 0)`}>
                  <path fillRule="evenodd" d={letter.d} />
                </g>
              ))}
            </svg>
          </div>
        </motion.div>

        {/* STAGE C (25–65%): Solid crimson circle expanding behind portrait */}
        <motion.div
          aria-hidden="true"
          style={{
            opacity: discOpacity,
            transform: discTransform,
            transformOrigin: "0 0",
          }}
          className="pointer-events-none absolute top-0 left-0 z-10 h-[100px] w-[100px] rounded-full bg-[#c53639] will-change-transform"
        />

        {/* ONE persistent portrait traveling immediately from 0% → 72% */}
        <motion.div
          style={{
            transform: portraitTransform,
            filter: portraitFilter,
            transformOrigin: "0 0",
            width: `${PORTRAIT_BASE_W}px`,
            height: `${PORTRAIT_BASE_H}px`,
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 0%, #000 84%, transparent 99%)",
            maskImage:
              "linear-gradient(to bottom, #000 0%, #000 84%, transparent 99%)",
          }}
          className="pointer-events-none absolute top-0 left-0 z-20 will-change-transform"
        >
          <div ref={portraitParallaxRef} className="h-full w-full will-change-transform">
            <Image
              ref={portraitImgRef}
              src="/images/chanakya-hero-v2-portrait.webp"
              alt="Editorial portrait of Guddanti Chanakya Sree Harsha in a black suit"
              width={PORTRAIT_BASE_W}
              height={PORTRAIT_BASE_H}
              priority
              sizes="(max-width: 760px) 88vw, (max-width: 1200px) 52vw, 480px"
              className="block h-full w-full object-contain object-bottom"
            />
          </div>
        </motion.div>

        {/* Smooth bottom vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-20 bg-gradient-to-t from-[#090909] via-[#060606]/65 to-transparent"
        />

        {/* STAGE A (0–15%): Hero lower corners */}
        <motion.div
          style={{
            opacity: cornersOpacity,
            visibility: cornersVisibility,
            pointerEvents: isHeroInteractive ? "auto" : "none",
          }}
          className="ed-hero-v2-footer z-40"
        >
          <div ref={footParallaxRef} className="flex w-full items-center justify-between">
            <a
              href="#two-worlds"
              tabIndex={isHeroInteractive ? 0 : -1}
              className="ed-hero-v2-explore group"
            >
              <span>Explore work</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <span className="text-[#dedad2]">{PROFILE.location}</span>
          </div>
        </motion.div>

        {/* STAGE C–E (25–85%): Overlapping About introduction */}
        <motion.div
          ref={bioRef}
          aria-labelledby="about-heading"
          style={{
            visibility: bioVisibility,
            pointerEvents: isBioInteractive ? "auto" : "none",
          }}
          className="absolute z-40 max-w-[44vw] left-[6.5vw] top-[52%] -translate-y-1/2 max-[760px]:left-[5.5vw] max-[760px]:right-[5.5vw] max-[760px]:top-auto max-[760px]:bottom-[3.5%] max-[760px]:max-w-none max-[760px]:translate-y-0"
        >
          <motion.p
            style={{ opacity: bioEyebrowOpacity, y: bioEyebrowY }}
            className="font-mono text-[clamp(10px,0.85vw,14px)] font-semibold tracking-[0.14em] text-[#c5c0bc] uppercase max-[760px]:text-[11px]"
          >
            01 &nbsp;/&nbsp; Introduction
          </motion.p>

          <h2
            id="about-heading"
            className="font-display mt-3 text-[clamp(2.35rem,min(8.4vw,14svh),7.8rem)] leading-[0.88] font-bold tracking-[-0.065em] text-[#f5f1e9] max-[760px]:mt-1.5 max-[760px]:text-[min(11vw,6.4svh)]"
          >
            <span className="block overflow-hidden max-[760px]:inline-block max-[760px]:align-bottom">
              <motion.span
                style={{ opacity: bioLine1Opacity, y: bioLine1Y }}
                className="block max-[760px]:inline-block"
              >
                Behind&nbsp;
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1 max-[760px]:inline-block max-[760px]:align-bottom">
              <motion.span
                style={{ opacity: bioLine2Opacity, y: bioLine2Y }}
                className="block max-[760px]:inline-block"
              >
                the{" "}
                <span className="font-serif font-normal italic text-[#f05656]">
                  name.
                </span>
              </motion.span>
            </span>
          </h2>

          <motion.p
            style={{ opacity: bioCopyOpacity, y: bioCopyY }}
            className="mt-5 max-w-[42ch] text-[clamp(0.95rem,1.24vw,1.28rem)] leading-[1.58] text-[#c7c3c0] max-[760px]:mt-2.5 max-[760px]:text-[clamp(0.86rem,1.9svh,0.98rem)] max-[760px]:leading-[1.42]"
          >
            I’m Chanakya Sree Harsha, a data engineer and product builder based in Telangana,
            India. I enjoy turning complex data into reliable systems and building software that
            solves everyday problems.
          </motion.p>

          {/* Subtle Currently building line */}
          <motion.p
            style={{ opacity: bioBuildingOpacity, y: bioBuildingY }}
            className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.9rem] text-[#cfcbc4] max-[760px]:mt-2.5 max-[760px]:text-[0.82rem]"
          >
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-[#e23a39]"
              aria-hidden="true"
            />
            <span>Currently building</span>
            <Link
              href="/ventures/sozo-connects"
              tabIndex={isBioInteractive ? 0 : -1}
              className="group inline-flex items-center gap-1 font-semibold text-[#f5f1e9] underline decoration-[#f5f1e9]/35 underline-offset-4 transition-colors duration-200 hover:text-[#ff6067] hover:decoration-[#ff6067]"
            >
              <span>SOZO Connects</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
            <span className="text-[#9b9892]">· In development</span>
          </motion.p>

          <motion.div
            style={{ opacity: bioCtaOpacity, y: bioCtaY }}
            className="mt-6 max-[760px]:mt-3"
          >
            <Link
              href="/about"
              tabIndex={isBioInteractive ? 0 : -1}
              className="group inline-flex min-h-[44px] items-center gap-2.5 border-b border-[#f5f1e9] pb-1.5 text-[0.95rem] font-semibold text-[#f5f1e9] transition-colors duration-200 hover:border-[#f05656] hover:text-[#f05656]"
            >
              <span>Discover my journey</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </motion.div>

        <noscript>
          <div className="absolute inset-0 z-50 flex flex-col justify-end bg-[#050505]/90 p-8 text-[#f5f1e9]">
            <p className="font-mono text-xs tracking-[0.14em] uppercase text-[#c5c0bc]">
              01 / Introduction
            </p>
            <h2 className="font-display mt-2 text-4xl font-bold">Behind the name.</h2>
            <p className="mt-3 max-w-xl text-base text-[#c7c3c0]">
              I’m Chanakya Sree Harsha, a data engineer and product builder based in Telangana,
              India. Currently building SOZO Connects (in development).
            </p>
            <Link href="/about" className="mt-4 inline-block underline">
              Discover my journey ↗
            </Link>
          </div>
        </noscript>
      </section>
    </div>
  );
}
