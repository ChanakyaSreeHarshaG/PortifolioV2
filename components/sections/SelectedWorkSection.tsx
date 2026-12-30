import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { WeatherPipelineDiagram } from "@/components/visualizations/ProjectDiagram";
import { RevealBlock } from "@/components/motion/MotionPrimitives";

export function SelectedWorkSection() {
  const featured = PROJECTS[0];
  const secondary = PROJECTS.slice(1);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="ed-section bg-[#0a0a0a] text-[#f2efe8]"
    >
      <div className="ed-wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <RevealBlock>
            <p className="ed-eyebrow">Engineering &amp; analytics</p>
            <h2 id="work-heading" className="ed-h2 mt-4">
              Selected
              <br />
              work.
            </h2>
          </RevealBlock>
          <RevealBlock delay={0.08} className="max-w-sm">
            <p className="text-[0.98rem] leading-[1.6] text-[#a5a5a5]">
              Verified projects spanning event-driven data engineering, browser tools, BI
              modeling, applied Edge AI, and NLP.
            </p>
            <Link href="/work" className="ed-inline-link mt-4 group">
              <span>View all projects</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </RevealBlock>
        </div>

        {/* Oversized featured engineering project: WeatherStream */}
        <RevealBlock
          delay={0.06}
          className="mt-14 grid grid-cols-1 items-center gap-8 border-y border-[#383838] py-10 lg:mt-16 lg:grid-cols-12 lg:gap-12 lg:py-14"
        >
          <div className="lg:col-span-7">
            <WeatherPipelineDiagram />
          </div>

          <div className="lg:col-span-5">
            <p className="ed-eyebrow text-[#ff6675]">
              {featured.category} · {featured.statusLabel}
            </p>
            <h3 className="font-display mt-4 text-[clamp(2rem,3.6vw,3.1rem)] leading-[0.98] font-bold tracking-[-0.04em] text-[#f2efe8]">
              {featured.shortTitle}
            </h3>
            <p className="mt-4 max-w-[46ch] text-[1rem] leading-[1.65] text-[#b4b0a8]">
              {featured.summary}
            </p>
            <p className="mt-4 text-xs tracking-[0.06em] text-[#a5a5a5] uppercase">
              {featured.stack.slice(0, 4).join(" / ")}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link href={`/work/${featured.slug}`} className="ed-btn ed-btn-primary group">
                <span>Read case study</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
              {featured.githubUrl && (
                <a
                  href={featured.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ed-inline-link"
                >
                  <span>GitHub</span>
                  <span className="sr-only"> — WeatherStream repository (opens in a new tab)</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </RevealBlock>

        {/* Secondary editorial project rows with clean desktop right-aligned links */}
        <div className="divide-y divide-[#2a2a2a] border-b border-[#383838]">
          {secondary.map((project, idx) => (
            <RevealBlock key={project.slug} delay={idx * 0.05}>
              <article className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-center md:gap-6 md:py-9">
                <div className="md:col-span-5">
                  <p className="text-xs font-medium tracking-[0.08em] text-[#a5a5a5] uppercase">
                    {project.category} · {project.year}
                  </p>
                  <h3 className="font-display mt-2 text-[clamp(1.4rem,2.4vw,2.15rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#f2efe8]">
                    <Link
                      href={`/work/${project.slug}`}
                      className="hover:text-[#ff6675] transition-colors"
                    >
                      {project.shortTitle}
                    </Link>
                  </h3>
                </div>

                <p className="text-[0.95rem] leading-[1.58] text-[#b4b0a8] md:col-span-4">
                  {project.summary}
                </p>

                <div className="flex flex-wrap items-center gap-4 md:col-span-3 md:justify-end">
                  <Link
                    href={`/work/${project.slug}`}
                    className="ed-inline-link whitespace-nowrap group"
                  >
                    <span>Case study</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
