import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";
import { RESUME_URL, SITE_URL } from "@/lib/site";
import { Breadcrumbs, ExternalEditorialLink } from "@/components/ui/EditorialPrimitives";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Guddanti Chanakya Sree Harsha via email, GitHub, LinkedIn, or résumé PDF.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}/contact` },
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
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <h1 className="font-display text-[clamp(2.85rem,9vw,8.6rem)] leading-[0.88] font-bold tracking-[-0.055em]">
            <span className="block text-[#f2efe8]">LET&apos;S BUILD</span>
            <span className="block text-[#d62839]">SOMETHING.</span>
          </h1>
          <p className="mt-7 max-w-[54ch] text-[1.1rem] leading-[1.65] text-[#b4b0a8]">
            {PROFILE.contactLead} Direct email is preferred — no third-party tracking or contact
            form middlemen.
          </p>

          <dl className="mt-14 divide-y divide-[#2a2a2a] border-y border-[#383838] max-w-2xl">
            <div className="flex flex-col gap-1 py-6 sm:flex-row sm:items-center sm:justify-between">
              <dt className="ed-eyebrow">Email</dt>
              <dd>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="ed-inline-link text-[#f2efe8]"
                >
                  {PROFILE.email}
                </a>
              </dd>
            </div>
            <div className="flex flex-col gap-1 py-6 sm:flex-row sm:items-center sm:justify-between">
              <dt className="ed-eyebrow">GitHub</dt>
              <dd>
                <ExternalEditorialLink href={PROFILE.githubUrl} label="ChanakyaSreeHarshaG" />
              </dd>
            </div>
            <div className="flex flex-col gap-1 py-6 sm:flex-row sm:items-center sm:justify-between">
              <dt className="ed-eyebrow">LinkedIn</dt>
              <dd>
                <ExternalEditorialLink href={PROFILE.linkedinUrl} label="in/chanakyasreeharsha" />
              </dd>
            </div>
            <div className="flex flex-col gap-1 py-6 sm:flex-row sm:items-center sm:justify-between">
              <dt className="ed-eyebrow">Venture</dt>
              <dd>
                <ExternalEditorialLink href={PROFILE.sozoUrl} label="workwithsozo.in" />
              </dd>
            </div>
            <div className="flex flex-col gap-1 py-6 sm:flex-row sm:items-center sm:justify-between">
              <dt className="ed-eyebrow">Résumé</dt>
              <dd>
                <ExternalEditorialLink href={RESUME_URL} label="Download PDF" />
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </main>
  );
}
