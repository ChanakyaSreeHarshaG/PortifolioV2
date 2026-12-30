import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { VenturesExperience } from "@/components/ventures/VenturesExperience";

export const metadata: Metadata = {
  title: "Ventures",
  description:
    "Product and digital services ventures: SOZO Connects (flagship product in development) and SOZO — The Art of Creation.",
  alternates: { canonical: "/ventures" },
};

export default function VenturesPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Ventures", item: `${SITE_URL}/ventures` },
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
      <VenturesExperience />
    </>
  );
}
