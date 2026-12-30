import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TwoWorldsSection } from "@/components/sections/TwoWorldsSection";
import { SozoConnectsSection } from "@/components/sections/SozoConnectsSection";
import { SozoCreamSection } from "@/components/sections/SozoCreamSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { TechEcosystemSection } from "@/components/sections/TechEcosystemSection";
import { JourneySection } from "@/components/sections/JourneySection";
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
      <HeroSection />
      <AboutSection />
      <TwoWorldsSection />
      <SozoConnectsSection />
      <SozoCreamSection />
      <SelectedWorkSection />
      <TechEcosystemSection />
      <JourneySection />
      <ContactSection />
    </main>
  );
}
