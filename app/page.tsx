import { HeroAboutScrollStage } from "@/components/sections/HeroAboutScrollStage";
import { TwoWorldsSection } from "@/components/sections/TwoWorldsSection";
import { HomepageEcosystemSection } from "@/components/sections/HomepageEcosystemSection";
import { HomepageJourneySection } from "@/components/sections/HomepageJourneySection";
import { HomepageCredentialsSection } from "@/components/sections/HomepageCredentialsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { PROFILE } from "@/data/profile";
import { SITE_URL } from "@/lib/site";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: PROFILE.fullName,
        alternateName: PROFILE.displayName,
        url: SITE_URL,
        email: `mailto:${PROFILE.email}`,
        address: {
          "@type": "PostalAddress",
          addressRegion: "Telangana",
          addressCountry: "IN",
        },
        sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl, PROFILE.sozoUrl],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Malla Reddy University",
        },
      },
      {
        "@type": "WebSite",
        name: PROFILE.displayName,
        url: SITE_URL,
      },
    ],
  };

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HeroAboutScrollStage />
      <TwoWorldsSection />
      <HomepageEcosystemSection />
      <HomepageJourneySection />
      <HomepageCredentialsSection />
      <ContactSection />
    </main>
  );
}
