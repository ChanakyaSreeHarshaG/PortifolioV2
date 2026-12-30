import { PROFILE } from "@/data/profile";
import { RESUME_URL } from "@/lib/site";
import { ExternalEditorialLink } from "@/components/ui/EditorialPrimitives";
import { RevealBlock } from "@/components/motion/MotionPrimitives";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="ed-section border-t border-[#242424] bg-[#0a0a0a]"
    >
      <div className="ed-wrap">
        <RevealBlock>
          <p className="ed-eyebrow">Contact</p>
          <h2
            id="contact-heading"
            className="font-display mt-5 text-[clamp(2.85rem,9.2vw,8.8rem)] leading-[0.88] font-bold tracking-[-0.055em]"
          >
            <span className="block text-[#f2efe8]">LET&apos;S BUILD</span>
            <span className="block text-[#d62839]">SOMETHING.</span>
          </h2>
          <p className="mt-7 max-w-[52ch] text-[1.08rem] leading-[1.6] text-[#b4b0a8]">
            {PROFILE.contactLead}
          </p>
        </RevealBlock>

        <RevealBlock
          delay={0.1}
          className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
        >
          <a
            href={`mailto:${PROFILE.email}`}
            className="ed-inline-link text-[#f2efe8]"
          >
            {PROFILE.email}
          </a>
          <ExternalEditorialLink href={PROFILE.githubUrl} label="GitHub" />
          <ExternalEditorialLink href={PROFILE.linkedinUrl} label="LinkedIn" />
          <ExternalEditorialLink href={PROFILE.sozoUrl} label="SOZO" />
          <ExternalEditorialLink href={RESUME_URL} label="Résumé (PDF)" />
        </RevealBlock>
      </div>
    </section>
  );
}
