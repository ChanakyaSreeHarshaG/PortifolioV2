import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  PROJECTS,
  getAdjacentProjects,
  getProjectBySlug,
} from "@/data/projects";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs, ExternalEditorialLink, StatusIndicator } from "@/components/ui/EditorialPrimitives";
import { ProjectSchematic } from "@/components/visualizations/ProjectDiagram";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { next } = getAdjacentProjects(project.slug);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/work` },
      {
        "@type": "ListItem",
        position: 3,
        name: project.shortTitle,
        item: `${SITE_URL}/work/${project.slug}`,
      },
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
      <article className="ed-section">
        <div className="ed-wrap">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Work", href: "/work" },
              { label: project.shortTitle },
            ]}
          />

          <StatusIndicator label={`${project.category} · ${project.statusLabel}`} />
          <h1 className="ed-h2 mt-4 max-w-4xl">{project.title}</h1>
          <p className="mt-6 max-w-[62ch] text-[1.1rem] leading-[1.65] text-[#c8c5be]">
            {project.overview}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-btn ed-btn-primary"
              >
                <span>Open live app</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <ExternalEditorialLink href={project.githubUrl} label="View on GitHub" />
            )}
          </div>

          <p className="mt-6 text-xs tracking-[0.08em] text-[#a5a5a5] uppercase">
            Stack: {project.stack.join(" · ")}
          </p>

          <div className="mt-12">
            <ProjectSchematic type={project.diagramType} />
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[#383838] pt-12 md:grid-cols-2 md:gap-12">
            <div>
              <h2 className="ed-h3">The problem</h2>
              <p className="mt-4 max-w-[54ch] text-[1rem] leading-[1.7] text-[#b4b0a8]">
                {project.problem}
              </p>
            </div>
            <div>
              <h2 className="ed-h3">Solution &amp; approach</h2>
              <p className="mt-4 max-w-[54ch] text-[1rem] leading-[1.7] text-[#b4b0a8]">
                {project.solution}
              </p>
            </div>
          </div>

          {project.sections.map((section) => (
            <div key={section.heading} className="mt-12 border-t border-[#262626] pt-10">
              <h2 className="font-display text-[1.6rem] font-bold tracking-[-0.03em] text-[#f2efe8]">
                {section.heading}
              </h2>
              {section.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-3 max-w-[65ch] text-[1rem] leading-[1.7] text-[#b4b0a8]"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-5 max-w-[68ch] space-y-3 text-[0.98rem] leading-[1.62] text-[#dedad1]">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span
                        className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#d62839]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <p className="mt-12 border-l-2 border-[#d62839] pl-4 text-sm text-[#a5a5a5]">
            {project.evidenceNote}
          </p>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-[#383838] pt-8">
            <Link href="/work" className="ed-inline-link">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All projects</span>
            </Link>
            {next && (
              <Link href={`/work/${next.slug}`} className="ed-inline-link">
                <span>Next: {next.shortTitle}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </article>
    </main>
  );
}
