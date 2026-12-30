import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { TIMELINE } from "@/data/experience";
import { CREDENTIALS } from "@/data/credentials";
import { RESUME_URL, SITE_URL } from "@/lib/site";
import { Breadcrumbs } from "@/components/ui/EditorialPrimitives";
import { TechEcosystemSection } from "@/components/sections/TechEcosystemSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Biography, B.Tech Computer Science education, Automotive Robotics India internship, credentials, and community volunteering of Guddanti Chanakya Sree Harsha.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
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
      <section className="ed-section">
        <div className="ed-wrap">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />

          <h1 className="ed-h2 max-w-4xl">
            Behind <span className="text-[#d62839]">the name.</span>
          </h1>
          <p className="mt-8 max-w-[62ch] text-[1.15rem] leading-[1.6] text-[#dedad1] sm:text-[1.35rem]">
            {PROFILE.aboutLead}
          </p>
          <p className="mt-5 max-w-[62ch] text-[1rem] leading-[1.7] text-[#a5a5a5]">
            {PROFILE.aboutBody}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-btn ed-btn-primary"
            >
              <span>Download Résumé (PDF)</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link href="/work" className="ed-btn">
              <span>Selected work</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Education, Internship, and Building timeline */}
          <div className="mt-20 border-t border-[#383838] pt-14">
            <p className="ed-eyebrow">Timeline</p>
            <h2 className="ed-h3 mt-3">Education, internship &amp; product building</h2>

            <ol className="mt-10 divide-y divide-[#2a2a2a] border-y border-[#2a2a2a]">
              {TIMELINE.map((item) => (
                <li
                  key={item.period}
                  className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
                >
                  <div className="md:col-span-3">
                    <p className="font-display text-[1.6rem] font-bold tracking-[-0.03em] text-[#f2efe8]">
                      {item.period}
                    </p>
                    {item.location && (
                      <p className="mt-1 text-xs text-[#a5a5a5]">{item.location}</p>
                    )}
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="font-display text-[1.35rem] font-bold text-[#f2efe8]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[0.95rem] font-medium text-[#ff6675]">
                      {item.subtitle}
                    </p>
                    {item.bullets && (
                      <ul className="mt-4 space-y-2 text-[0.95rem] leading-[1.62] text-[#b4b0a8]">
                        {item.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-2.5">
                            <span
                              className="mt-[0.58rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#d62839]"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Credentials & Community */}
          <div id="credentials" className="mt-20 border-t border-[#383838] pt-14">
            <p className="ed-eyebrow">Qualifications</p>
            <h2 className="ed-h3 mt-3">Credentials &amp; community</h2>

            <ul className="mt-8 divide-y divide-[#2a2a2a] border-y border-[#2a2a2a]">
              {CREDENTIALS.map((cred) => (
                <li
                  key={cred.title}
                  className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div>
                    <p className="text-[1rem] font-semibold text-[#f2efe8]">{cred.title}</p>
                    <p className="mt-0.5 text-sm text-[#a5a5a5]">{cred.issuer}</p>
                  </div>
                  {cred.year && (
                    <span className="font-mono text-xs tabular-nums text-[#b8b3ad]">
                      {cred.year}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <TechEcosystemSection />
    </main>
  );
}
