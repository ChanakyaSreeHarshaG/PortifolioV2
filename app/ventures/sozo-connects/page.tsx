import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { VENTURES } from "@/data/ventures";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs, StatusIndicator } from "@/components/ui/EditorialPrimitives";
import { ConnectsDemo } from "@/components/visualizations/ConnectsDemo";

export const metadata: Metadata = {
  title: "SOZO Connects — Flagship Product",
  description:
    "SOZO Connects (formerly Tally Connector) is a flagship product under development for planned public release, designed to connect financial data with business systems.",
  alternates: { canonical: "/ventures/sozo-connects" },
};

export default function SozoConnectsPage() {
  const flagship = VENTURES[0];

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Ventures", item: `${SITE_URL}/ventures` },
      {
        "@type": "ListItem",
        position: 3,
        name: "SOZO Connects",
        item: `${SITE_URL}/ventures/sozo-connects`,
      },
    ],
  };

  return (
    <main id="main-content" className="ed-connects-bg text-[#f2efe8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c"),
        }}
      />
      <section className="ed-section">
        <div className="ed-wrap">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Ventures", href: "/ventures" },
              { label: "SOZO Connects" },
            ]}
          />

          <p className="ed-eyebrow text-[#d7b6bc]">
            {flagship.category} · {flagship.relationship}
          </p>
          <h1 className="font-display mt-4 text-[clamp(3rem,8.8vw,8.6rem)] leading-[0.87] font-bold tracking-[-0.055em]">
            <span className="block text-[#f2efe8]">SOZO</span>
            <span className="block text-[#d62839]">CONNECTS.</span>
          </h1>
          <div className="mt-6">
            <StatusIndicator label={flagship.statusDetail} tone="crimson" />
          </div>

          <p className="mt-7 max-w-[60ch] text-[1.15rem] leading-[1.6] text-[#dedad1]">
            {flagship.tagline} {flagship.summary}
          </p>

          <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-5">
              <div>
                <h2 className="ed-h3">The problem</h2>
                <p className="mt-3 text-[1rem] leading-[1.68] text-[#c3bdb9]">
                  {flagship.problem}
                </p>
              </div>
              <div>
                <h2 className="ed-h3">Product vision</h2>
                <p className="mt-3 text-[1rem] leading-[1.68] text-[#c3bdb9]">
                  {flagship.vision}
                </p>
              </div>
              <div className="border-t border-[#442129] pt-8">
                <h2 className="font-display text-xl font-bold text-[#f2efe8]">
                  Current status &amp; scope
                </h2>
                <ul className="mt-4 space-y-3 text-[0.94rem] leading-[1.6] text-[#b8b3ad]">
                  {flagship.limitations?.map((note) => (
                    <li key={note} className="flex gap-2.5">
                      <span
                        className="mt-[0.58rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff6675]"
                        aria-hidden="true"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ConnectsDemo />
            </div>
          </div>

          <div className="mt-16 border-t border-[#442129] pt-10 flex flex-wrap items-center justify-between gap-6">
            <p className="text-sm text-[#c3bdb9]">
              SOZO Connects is the renamed Tally Connector — presented as one canonical product
              built under{" "}
              <Link href="/ventures/sozo" className="text-[#ff6675] underline">
                SOZO
              </Link>
              .
            </p>
            <Link href="/contact" className="ed-btn">
              <span>Discuss collaboration</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
