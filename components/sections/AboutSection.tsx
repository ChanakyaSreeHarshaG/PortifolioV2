import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { RevealBlock } from "@/components/motion/MotionPrimitives";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="ed-section bg-[#0a0a0a]">
      <div className="ed-wrap">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          <RevealBlock className="md:col-span-5">
            <p className="ed-eyebrow">Profile</p>
            <h2 id="about-heading" className="ed-h2 mt-4">
              Behind
              <br />
              the name.
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.08} className="md:col-span-7 md:pt-8">
            <p className="text-[1.15rem] leading-[1.52] font-medium text-[#f2efe8] sm:text-[1.4rem] max-w-[60ch]">
              {PROFILE.aboutLead}
            </p>
            <p className="mt-5 text-[1rem] leading-[1.68] text-[#a5a5a5] max-w-[62ch]">
              {PROFILE.aboutBody}
            </p>
            <div className="mt-7">
              <Link href="/about" className="ed-inline-link group">
                <span>Full biography &amp; credentials</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </RevealBlock>
        </div>

        <div className="mt-16 grid grid-cols-1 border-t border-[#383838] md:mt-20 md:grid-cols-3 md:gap-8">
          {PROFILE.identities.map((item, idx) => (
            <RevealBlock
              key={item.label}
              delay={0.06 * idx}
              className="border-b border-[#242424] py-6 md:border-b-0 md:pt-7 md:pb-0"
            >
              <p className="font-display text-[1.45rem] font-bold tracking-[-0.03em] text-[#f2efe8] sm:text-[1.75rem]">
                {item.label}
              </p>
              <p className="mt-2 max-w-[34ch] text-[0.94rem] text-[#a5a5a5]">
                {item.focus}
              </p>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
