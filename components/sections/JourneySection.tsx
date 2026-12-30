import { TIMELINE } from "@/data/experience";
import { CREDENTIALS } from "@/data/credentials";
import { RevealBlock } from "@/components/motion/MotionPrimitives";

export function JourneySection() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="ed-section border-t border-[#242424] bg-[#0f0f0f]"
    >
      <div className="ed-wrap">
        <RevealBlock>
          <p className="ed-eyebrow">Education, internship &amp; building</p>
          <h2 id="journey-heading" className="ed-h2 mt-4">
            The journey.
          </h2>
        </RevealBlock>

        <ol className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {TIMELINE.map((entry, idx) => (
            <RevealBlock
              key={entry.period}
              delay={idx * 0.06}
              className="border-t border-[#5a5a5a] pt-6"
            >
              <li>
                <p className="font-display text-[clamp(1.75rem,3vw,2.6rem)] leading-[1] font-bold tracking-[-0.04em] text-[#f2efe8]">
                  {entry.period}
                </p>
                <h3 className="font-display mt-3 text-[1.12rem] font-bold text-[#f2efe8]">
                  {entry.title}
                </h3>
                <p className="mt-1 text-[0.9rem] font-medium text-[#ff6675]">
                  {entry.subtitle}
                </p>
                {entry.location && (
                  <p className="mt-1 text-xs text-[#a5a5a5]">{entry.location}</p>
                )}
                {entry.bullets && (
                  <ul className="mt-4 space-y-2 text-[0.9rem] leading-[1.58] text-[#b4b0a8]">
                    {entry.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5">
                        <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#d62839]" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            </RevealBlock>
          ))}
        </ol>

        {/* Credentials & community */}
        <div
          id="credentials"
          className="mt-16 grid grid-cols-1 gap-8 border-t border-[#383838] pt-12 lg:grid-cols-12 lg:gap-12"
        >
          <RevealBlock className="lg:col-span-5">
            <h3 className="ed-h3 text-[#f2efe8]">Credentials &amp; community</h3>
            <p className="mt-3 max-w-[38ch] text-[0.95rem] text-[#a5a5a5]">
              Qualifications and community volunteering listed on the latest résumé. Language
              qualification and volunteering are labeled distinctly from technical certifications.
            </p>
          </RevealBlock>

          <RevealBlock delay={0.08} className="lg:col-span-7">
            <ul className="divide-y divide-[#2d2d2d] border-y border-[#2d2d2d]">
              {CREDENTIALS.map((cred) => (
                <li
                  key={cred.title}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <div>
                    <p className="font-medium text-[#f2efe8]">{cred.title}</p>
                    <p className="mt-0.5 text-xs text-[#a5a5a5]">{cred.issuer}</p>
                  </div>
                  {cred.year && (
                    <span className="font-mono text-xs tabular-nums text-[#b8b3ad]">
                      {cred.year}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
