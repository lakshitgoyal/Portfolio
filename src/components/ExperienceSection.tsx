import { EXPERIENCES } from '../data/portfolioData';
import { SectionReveal } from './MotionPrimitives';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-white/[0.08] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionReveal>
          <div className="max-w-2xl">
            <h2
              id="experience-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#F1F5F9] sm:text-3xl"
            >
              02. Experience
            </h2>
            <p className="mt-3 text-base text-[#94A3B8]">
              Internships spanning full-stack software engineering, applied machine learning, and client-facing technical delivery.
            </p>
          </div>
        </SectionReveal>

        <div className="relative mt-12">
          {/* Vertical timeline spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-px bg-white/[0.1] sm:left-[15px]"
          />

          <ol className="space-y-8">
            {EXPERIENCES.map((item, idx) => (
              <li key={item.id} className="relative pl-9 sm:pl-12">
                {/* Static geometric timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute left-1.5 top-7 h-3 w-3 rounded-full border-2 border-[#3B82F6] bg-[#080C14] sm:left-2.5"
                />

                <SectionReveal delay={idx * 0.06}>
                  <article className="rounded-xl border border-white/[0.08] bg-[#0E1525] p-6 transition-colors duration-200 hover:border-[#3B82F6]/35 sm:p-7">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#F1F5F9] sm:text-xl">
                          {item.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-[#60A5FA]">
                          {item.organization}
                        </p>
                      </div>

                      <div className="font-mono text-xs text-[#94A3B8] tabular-nums whitespace-nowrap shrink-0">
                        <span>{item.period}</span>
                        {item.mode && (
                          <>
                            <span aria-hidden="true" className="mx-2 text-white/25">
                              ·
                            </span>
                            <span>{item.mode}</span>
                          </>
                        )}
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#CBD5E1] sm:text-[0.9375rem]">
                      {item.highlights.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]/80"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </SectionReveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
