import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { VENTURES } from "@/data/ventures";
import { ExternalEditorialLink } from "@/components/ui/EditorialPrimitives";
import { RevealBlock } from "@/components/motion/MotionPrimitives";

export function SozoCreamSection() {
  const sozo = VENTURES[1];

  return (
    <section
      id="sozo"
      data-theme-chapter="cream"
      aria-labelledby="sozo-heading"
      className="theme-cream ed-section bg-[#f2efe8] text-[#171717]"
    >
      <div className="ed-wrap">
        <RevealBlock>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#56534d] uppercase">
            The venture · Digital services
          </p>
          <h2
            id="sozo-heading"
            className="font-display mt-5 text-[clamp(4.75rem,20vw,16.5rem)] leading-[0.8] font-semibold tracking-[-0.085em] text-[#171717]"
          >
            {sozo.name}
          </h2>
        </RevealBlock>

        <RevealBlock
          delay={0.08}
          className="mt-10 grid grid-cols-1 gap-10 border-t border-[#b9b6ad] pt-10 md:mt-12 md:grid-cols-12 md:gap-12 md:pt-12"
        >
          <div className="md:col-span-7">
            <h3 className="font-display text-[clamp(1.9rem,4vw,3.6rem)] leading-[1.02] font-bold tracking-[-0.04em] text-[#171717]">
              {sozo.tagline}
            </h3>
            <p className="mt-5 max-w-[54ch] text-[1.05rem] leading-[1.65] text-[#56534d]">
              {sozo.summary}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              {sozo.externalUrl && (
                <ExternalEditorialLink
                  href={sozo.externalUrl}
                  label={sozo.externalLabel || "Visit SOZO"}
                  className="text-[#171717]"
                />
              )}
              <Link
                href="/ventures/sozo"
                className="inline-flex min-h-[44px] items-center gap-2 text-[0.95rem] font-semibold text-[#56534d] hover:text-[#171717] transition-colors group"
              >
                <span>Venture details</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="md:col-span-5">
            <ul aria-label="SOZO services" className="divide-y divide-[#b9b6ad] border-y border-[#b9b6ad]">
              {sozo.services?.map((service) => (
                <li
                  key={service}
                  className="font-display py-5 text-[1.2rem] font-semibold tracking-[-0.02em] text-[#171717] sm:text-[1.35rem]"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
