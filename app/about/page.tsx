import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { AboutJourneyExperience } from "@/components/sections/AboutJourneyExperience";

export const metadata: Metadata = {
  title: "About",
  description:
    "Journey, B.Tech Computer Science education, Automotive Robotics India internship, certifications, technical ecosystem, and U&I volunteering of Guddanti Chanakya Sree Harsha.",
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c"),
        }}
      />
      <AboutJourneyExperience />
    </>
  );
}
