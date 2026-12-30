import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { WorkLabExperience } from "@/components/work/WorkLabExperience";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Interactive engineering lab: WeatherStream streaming pipeline, DineDash Medallion architecture, SQL Terminal Pro sandbox, Financial Performance dashboard, Edge AI simulation, and project archive.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/work` },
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
      <WorkLabExperience />
    </>
  );
}
