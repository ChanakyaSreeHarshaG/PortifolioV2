import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { RESUME_URL } from "@/lib/site";
import { LineMaskReveal, RevealBlock } from "@/components/motion/MotionPrimitives";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(92svh-74px)] items-center overflow-x-clip border-b border-[#242424] bg-[#0a0a0a]"
    >
      {/* Subtle crimson ambient light positioned behind portrait side */}
      <div
        aria-hidden="true"
        className="ed-hero-halo pointer-events-none absolute inset-0 -z-10"
      />

      <div className="ed-wrap grid w-full grid-cols-1 items-center gap-10 py-10 md:py-14 lg:grid-cols-[minmax(0,1.18fr)_minmax(300px,0.78fr)] lg:gap-8 lg:py-12">
        {/* Left column: display name + positioning + CTAs */}
        <div className="relative z-10 flex flex-col">
          <p className="ed-eyebrow text-[#c2beb6]">{PROFILE.eyebrow}</p>

          <h1 id="hero-heading" className="ed-hero-title mt-5 sm:mt-7">
            <LineMaskReveal delay={0.04} className="text-[#f2efe8]">
              {PROFILE.firstLine}
            </LineMaskReveal>
            <LineMaskReveal delay={0.14} className="text-[#d62839]">
              {PROFILE.secondLine}
            </LineMaskReveal>
          </h1>

          {/* Mobile portrait placed cleanly between display name and intro */}
          <div className="relative mx-auto mt-8 aspect-[3/4] w-full max-w-[300px] overflow-hidden border border-[#3a1f24] bg-[#0a0a0a] lg:hidden">
            <Image
              src="/images/chanakya-portrait.webp"
              alt="Cinematic studio portrait of Guddanti Chanakya Sree Harsha"
              width={750}
              height={1000}
              priority
              sizes="(max-width: 1024px) 300px, 460px"
              className="h-full w-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0a0a0a] to-transparent"
            />
          </div>

          <RevealBlock delay={0.22} y={14} className="mt-8 max-w-[460px] lg:mt-11">
            <p className="font-display text-[1.25rem] font-semibold leading-[1.22] tracking-[-0.02em] text-[#f2efe8] sm:text-[1.5rem]">
              {PROFILE.tagline}
            </p>
            <p className="mt-3 text-[0.98rem] leading-[1.58] text-[#b4b0a8]">
              {PROFILE.subcopy}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link href="#work" className="ed-btn ed-btn-primary group">
                <span>Explore my work</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-btn"
              >
                <span>Résumé (PDF)</span>
                <span className="sr-only"> (opens in a new tab)</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </RevealBlock>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#1e1e1e] pt-5 text-xs tracking-[0.1em] text-[#a5a5a5] uppercase lg:mt-12">
            <span>{PROFILE.location}</span>
            <a
              href="#about"
              className="inline-flex min-h-[44px] items-center gap-2 hover:text-[#f2efe8] transition-colors"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Desktop layered cinematic portrait — unobstructed face */}
        <RevealBlock
          delay={0.12}
          y={22}
          className="relative hidden justify-self-end lg:block lg:w-full lg:max-w-[460px]"
        >
          <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#3a1f24] bg-[#0a0a0a] shadow-[0_32px_90px_rgba(0,0,0,0.75)]">
            <Image
              src="/images/chanakya-portrait.webp"
              alt="Cinematic studio portrait of Guddanti Chanakya Sree Harsha"
              width={750}
              height={1000}
              priority
              sizes="(min-width: 1024px) 460px, 300px"
              className="h-full w-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/45 to-transparent"
            />
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
