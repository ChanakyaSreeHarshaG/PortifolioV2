import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs, StatusIndicator } from "@/components/ui/EditorialPrimitives";
import { WeatherPipelineDiagram } from "@/components/visualizations/ProjectDiagram";
import { WorkInteractiveLab } from "@/components/visualizations/WorkInteractiveLab";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Engineering, business intelligence, applied Edge AI, and machine learning projects built by Guddanti Chanakya Sree Harsha.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const featured = PROJECTS[0];
  const rest = PROJECTS.slice(1);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/work` },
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
      <section className="ed-section pb-12 md:pb-16">
        <div className="ed-wrap">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Work" }]} />
          <h1 className="ed-h2">
            Selected <span className="text-[#d62839]">work.</span>
          </h1>
          <p className="mt-5 max-w-[56ch] text-[1.05rem] text-[#a5a5a5]">
            Verified engineering, analytics, and applied AI case studies. Looking for the flagship
            product? Visit{" "}
            <Link href="/ventures/sozo-connects" className="text-[#ff6675] underline">
              SOZO Connects
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Interactive engineering lab (WeatherStream, DineDash, SQL Warehouse, SQL Terminal Pro) */}
      <WorkInteractiveLab />

      <section className="ed-section pt-14 md:pt-20">
        <div className="ed-wrap">
          {/* Featured WeatherStream */}
          <article className="grid grid-cols-1 items-center gap-8 border-y border-[#383838] py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
            <div className="lg:col-span-7">
              <WeatherPipelineDiagram />
            </div>
            <div className="lg:col-span-5">
              <StatusIndicator label={`${featured.category} · ${featured.statusLabel}`} />
              <h2 className="font-display mt-4 text-[clamp(2rem,3.4vw,3rem)] font-bold tracking-[-0.04em]">
                {featured.shortTitle}
              </h2>
              <p className="mt-4 text-[#b4b0a8]">{featured.summary}</p>
              <p className="mt-4 text-xs tracking-[0.06em] text-[#a5a5a5] uppercase">
                {featured.stack.join(" / ")}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Link href={`/work/${featured.slug}`} className="ed-btn ed-btn-primary">
                  <span>Read case study</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {featured.githubUrl && (
                  <a
                    href={featured.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-inline-link"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>

          {/* Remaining projects */}
          <div className="divide-y divide-[#2a2a2a] border-b border-[#383838]">
            {rest.map((project) => (
              <article
                key={project.slug}
                className="grid grid-cols-1 gap-4 py-9 md:grid-cols-12 md:items-center md:gap-6"
              >
                <div className="md:col-span-5">
                  <p className="text-xs font-medium tracking-[0.08em] text-[#a5a5a5] uppercase">
                    {project.category} · {project.statusLabel}
                  </p>
                  <h2 className="font-display mt-2 text-[clamp(1.45rem,2.4vw,2.15rem)] font-bold tracking-[-0.03em]">
                    <Link
                      href={`/work/${project.slug}`}
                      className="hover:text-[#ff6675] transition-colors"
                    >
                      {project.shortTitle}
                    </Link>
                  </h2>
                  <p className="mt-2 text-xs text-[#8f8d88]">
                    {project.stack.join(" · ")}
                  </p>
                </div>

                <p className="text-[0.95rem] leading-[1.6] text-[#b4b0a8] md:col-span-4">
                  {project.summary}
                </p>

                <div className="flex flex-wrap items-center gap-4 md:col-span-3 md:justify-end">
                  <Link href={`/work/${project.slug}`} className="ed-inline-link whitespace-nowrap">
                    <span>Case study</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
