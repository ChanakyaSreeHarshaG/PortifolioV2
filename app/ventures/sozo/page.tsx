import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { VENTURES } from "@/data/ventures";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs, ExternalEditorialLink } from "@/components/ui/EditorialPrimitives";

export const metadata: Metadata = {
  title: "SOZO — The Art of Creation",
  description:
    "SOZO is a digital services venture focused on web development, application development, and UI/UX design.",
  alternates: { canonical: "/ventures/sozo" },
};

export default function SozoPage() {
  const sozo = VENTURES[1];

  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "SOZO",
    url: sozo.externalUrl,
    description: sozo.summary,
  };

  return (
    <main
      id="main-content"
      data-theme-chapter="cream"
      className="theme-cream bg-[#f2efe8] text-[#171717]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(orgLd).replace(/</g, "\\u003c"),
        }}
      />
      <section className="ed-section">
        <div className="ed-wrap">
          <Breadcrumbs
            cream
            items={[
              { label: "Home", href: "/" },
              { label: "Ventures", href: "/ventures" },
              { label: "SOZO" },
            ]}
          />
          <p className="text-xs font-semibold tracking-[0.14em] text-[#56534d] uppercase">
            Digital services venture · Building SOZO
          </p>
          <h1 className="font-display mt-4 text-[clamp(4.5rem,18vw,14rem)] leading-[0.82] font-semibold tracking-[-0.08em] text-[#171717]">
            {sozo.name}
          </h1>
          <h2 className="font-display mt-6 text-[clamp(1.9rem,4vw,3.4rem)] font-bold tracking-[-0.04em] text-[#171717]">
            {sozo.tagline}
          </h2>
          <p className="mt-5 max-w-[60ch] text-[1.08rem] leading-[1.68] text-[#56534d]">
            {sozo.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            {sozo.externalUrl && (
              <ExternalEditorialLink
                href={sozo.externalUrl}
                label="Visit workwithsozo.in"
                className="text-[#171717]"
              />
            )}
            <Link
              href="/ventures/sozo-connects"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#8e1828] hover:underline"
            >
              <span>See flagship product: SOZO Connects</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#b9b6ad] pt-12 md:grid-cols-3">
            {sozo.pillars?.map((pillar) => (
              <div key={pillar.title} className="border-b border-[#b9b6ad] pb-6 md:border-b-0">
                <h3 className="font-display text-2xl font-bold text-[#171717]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[0.96rem] leading-[1.6] text-[#56534d]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-14 border-l-2 border-[#8e1828] pl-4 text-sm text-[#56534d]">
            Products and services are intentionally separated: SOZO focuses on web, app, and
            UI/UX work, while SOZO Connects is the dedicated flagship product under development.
            Canonical URL: {SITE_URL}/ventures/sozo
          </p>
        </div>
      </section>
    </main>
  );
}
