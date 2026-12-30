import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { VENTURES } from "@/data/ventures";
import { ConnectsDemo } from "@/components/visualizations/ConnectsDemo";
import { StatusIndicator } from "@/components/ui/EditorialPrimitives";
import { RevealBlock } from "@/components/motion/MotionPrimitives";

export function SozoConnectsSection() {
  const flagship = VENTURES[0];

  return (
    <section
      id="sozo-connects"
      aria-labelledby="connects-heading"
      className="ed-section ed-connects-bg border-y border-[#442129]"
    >
      <div className="ed-wrap">
        <RevealBlock>
          <p className="ed-eyebrow text-[#d7b6bc]">{flagship.category}</p>
          <h2
            id="connects-heading"
            className="font-display mt-4 text-[clamp(2.85rem,8.4vw,8.4rem)] leading-[0.88] font-bold tracking-[-0.055em]"
          >
            <span className="block text-[#f2efe8]">{flagship.displayLines[0]}</span>
            <span className="block text-[#d62839]">{flagship.displayLines[1]}</span>
          </h2>
          <div className="mt-5">
            <StatusIndicator label={flagship.statusDetail} tone="crimson" />
          </div>
        </RevealBlock>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <RevealBlock delay={0.06} className="lg:col-span-5">
            <h3 className="ed-h3 text-[#f2efe8]">{flagship.tagline}</h3>
            <p className="mt-5 max-w-[48ch] text-[1rem] leading-[1.68] text-[#c3bdb9]">
              {flagship.summary}
            </p>
            <p className="mt-4 max-w-[46ch] text-[0.92rem] leading-[1.6] text-[#a5a5a5]">
              Formerly Tally Connector — presented here as one canonical product preparing for
              public release. The interactive panel demonstrates the intended workflow using
              fictional sample data.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/ventures/sozo-connects" className="ed-btn ed-btn-crimson group">
                <span>Explore the product journey</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              <a href="#product-flow" className="ed-inline-link">
                Try the workflow preview
              </a>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.12} className="lg:col-span-7">
            <ConnectsDemo />
          </RevealBlock>
        </div>

        {/* Concise 4-stage narrative strip */}
        {flagship.pillars && (
          <div className="mt-14 grid grid-cols-1 gap-px border border-[#3e252a] bg-[#3e252a] sm:grid-cols-2 lg:grid-cols-4">
            {flagship.pillars.map((pillar) => (
              <div key={pillar.title} className="bg-[#130f10] p-5 sm:p-6">
                <strong className="font-display block text-[1.05rem] font-bold text-[#f2efe8]">
                  {pillar.title}
                </strong>
                <span className="mt-1.5 block text-[0.86rem] leading-[1.5] text-[#b4a9ac]">
                  {pillar.detail}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
