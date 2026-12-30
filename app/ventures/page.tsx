import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { VENTURES } from "@/data/ventures";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs, ExternalEditorialLink, StatusIndicator } from "@/components/ui/EditorialPrimitives";
import { ConnectsDemo } from "@/components/visualizations/ConnectsDemo";
import { SozoStudioInteractive } from "@/components/visualizations/SozoStudioInteractive";

export const metadata: Metadata = {
  title: "Ventures",
  description:
    "Product and digital services ventures: SOZO Connects (flagship product in development) and SOZO — The Art of Creation.",
  alternates: { canonical: "/ventures" },
};

export default function VenturesPage() {
  const [connects, sozo] = VENTURES;

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Ventures", item: `${SITE_URL}/ventures` },
    ],
  };

  return (
    <main id="main-content" className="bg-[#0a0a0a] text-[#f2efe8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c"),
        }}
      />
      <section className="ed-section pt-10 pb-16 md:pt-14 md:pb-20 ed-connects-bg border-b border-[#442129]">
        <div className="ed-wrap">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Ventures" }]} />
          <p className="ed-eyebrow text-[#d7b6bc]">{connects.category}</p>
          <h1 className="font-display mt-3 text-[clamp(2.6rem,6.8vw,6.2rem)] leading-[0.88] font-bold tracking-[-0.055em]">
            <span className="text-[#f2efe8]">SOZO </span>
            <span className="text-[#d62839]">CONNECTS.</span>
          </h1>
          <div className="mt-4">
            <StatusIndicator label={connects.statusDetail} tone="crimson" />
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="ed-h3 text-[#f2efe8]">{connects.tagline}</h2>
              <p className="mt-5 max-w-[48ch] text-[1.04rem] leading-[1.68] text-[#c3bdb9]">
                {connects.summary}
              </p>
              <p className="mt-4 max-w-[46ch] text-[0.92rem] leading-[1.6] text-[#a5a5a5]">
                Formerly Tally Connector — presented here as one canonical product preparing for
                public release. Interactive workflow uses fictional sample data only.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/ventures/sozo-connects" className="ed-btn ed-btn-crimson">
                  <span>Explore flagship product</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a href="#sozo-studio" className="ed-inline-link">
                  <span>SOZO digital studio</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ConnectsDemo />
            </div>
          </div>
        </div>
      </section>

      <section
        id="sozo-studio"
        data-theme-chapter="cream"
        className="theme-cream ed-section bg-[#f2efe8] text-[#171717] transition-colors duration-500"
      >
        <div className="ed-wrap">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#b9b6ad] pb-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#56534d] uppercase">
              {sozo.category}
            </p>
            <a
              href="https://www.workwithsozo.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold tracking-[0.06em] text-[#56534d] hover:text-[#171717] transition-colors"
            >
              workwithsozo.in ↗
            </a>
          </div>

          <h2 className="mt-8 font-serif text-[clamp(4.2rem,15vw,12rem)] leading-[0.84] font-normal tracking-[-0.07em] text-[#171717]">
            {sozo.name}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-10 border-t border-[#b9b6ad] pt-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-display text-2xl font-bold text-[#171717] md:text-3xl">
                {sozo.tagline}
              </p>
              <p className="mt-4 max-w-[52ch] text-[1.04rem] leading-[1.68] text-[#56534d]">
                {sozo.summary}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href="/ventures/sozo"
                  className="inline-flex min-h-[48px] items-center gap-2 border border-[#171717] bg-[#171717] px-6 text-sm font-semibold text-[#f2efe8] hover:bg-[#333] transition-colors"
                >
                  <span>View SOZO details</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {sozo.externalUrl && (
                  <ExternalEditorialLink
                    href={sozo.externalUrl}
                    label="Visit workwithsozo.in"
                    className="text-[#171717]"
                  />
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <SozoStudioInteractive />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
