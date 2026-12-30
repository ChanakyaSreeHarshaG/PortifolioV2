import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ECOSYSTEM } from "@/data/experience";
import { RevealBlock } from "@/components/motion/MotionPrimitives";

export function TechEcosystemSection() {
  return (
    <section
      id="skills"
      aria-labelledby="ecosystem-heading"
      className="ed-section border-t border-[#242424] bg-[#0a0a0a]"
    >
      <div className="ed-wrap grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <RevealBlock className="lg:col-span-5">
          <p className="ed-eyebrow">Capabilities</p>
          <h2 id="ecosystem-heading" className="ed-h2 mt-4">
            Technical
            <br />
            ecosystem.
          </h2>
          <p className="mt-5 max-w-[38ch] text-[0.98rem] leading-[1.62] text-[#a5a5a5]">
            Core tools and foundations mapped directly to shipped projects and internship work —
            without arbitrary proficiency percentages.
          </p>
        </RevealBlock>

        <div className="divide-y divide-[#2a2a2a] border-y border-[#383838] lg:col-span-7">
          {ECOSYSTEM.map((group, idx) => (
            <RevealBlock key={group.id} delay={idx * 0.04} className="py-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-start sm:gap-4">
                <div className="sm:col-span-5">
                  <h3 className="font-display text-[1.15rem] font-bold tracking-[-0.02em] text-[#f2efe8]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-[0.84rem] leading-[1.45] text-[#a5a5a5]">
                    {group.summary}
                  </p>
                </div>

                <div className="sm:col-span-7">
                  <p className="text-[0.92rem] leading-[1.6] text-[#dedad1]">
                    {group.skills.join(" · ")}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1">
                    {group.linkedProjects.map((proj) => (
                      <Link
                        key={proj.href}
                        href={proj.href}
                        className="inline-flex min-h-[32px] items-center gap-1 text-xs font-semibold tracking-[0.04em] text-[#ff6675] hover:underline"
                      >
                        <span>{proj.label}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
