import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { VENTURES } from "@/data/ventures";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs, ExternalEditorialLink, StatusIndicator } from "@/components/ui/EditorialPrimitives";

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
      <section className="ed-section ed-connects-bg border-b border-[#442129]">
        <div className="ed-wrap">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Ventures" }]} />
          <p className="ed-eyebrow text-[#d7b6bc]">{connects.category}</p>
          <h1 className="font-display mt-4 text-[clamp(2.8rem,7.8vw,7.4rem)] leading-[0.88] font-bold tracking-[-0.055em]">
            <span className="text-[#f2efe8]">SOZO </span>
            <span className="text-[#d62839]">CONNECTS.</span>
          </h1>
          <div className="mt-5">
            <StatusIndicator label={connects.statusDetail} tone="crimson" />
          </div>
          <p className="mt-6 max-w-[60ch] text-[1.08rem] leading-[1.65] text-[#c3bdb9]">
            {connects.summary}
          </p>
          <div className="mt-8">
            <Link href="/ventures/sozo-connects" className="ed-btn ed-btn-crimson">
              <span>Explore flagship product</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section
        data-theme-chapter="cream"
        className="theme-cream ed-section bg-[#f2efe8] text-[#171717]"
      >
        <div className="ed-wrap">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#56534d] uppercase">
            {sozo.category}
          </p>
          <h2 className="font-display mt-4 text-[clamp(3.8rem,14vw,10rem)] leading-[0.84] font-semibold tracking-[-0.07em]">
            {sozo.name}
          </h2>
          <p className="mt-4 font-display text-2xl font-bold text-[#171717]">{sozo.tagline}</p>
          <p className="mt-4 max-w-[58ch] text-[1.02rem] leading-[1.65] text-[#56534d]">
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
      </section>
    </main>
  );
}
