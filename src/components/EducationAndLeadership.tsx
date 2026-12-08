import { GraduationCap } from 'lucide-react';
import { EDUCATION, LEADERSHIP_AND_ACTIVITIES } from '../data/portfolioData';
import { SectionReveal } from './MotionPrimitives';

export function EducationAndLeadership() {
  return (
    <>
      {/* 06. Education */}
      <section
        id="education"
        aria-labelledby="education-heading"
        className="border-b border-white/[0.08] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionReveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <h2
                  id="education-heading"
                  className="font-display text-2xl font-bold tracking-tight text-[#F1F5F9] sm:text-3xl"
                >
                  06. Education
                </h2>
                <p className="mt-3 text-base text-[#94A3B8]">
                  Undergraduate engineering foundation in Information Technology.
                </p>
              </div>

              <div className="lg:col-span-8">
                <article className="rounded-xl border border-white/[0.08] bg-[#0E1525] p-6 sm:p-8">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#1F3864]/70">
                        <GraduationCap className="h-5 w-5 text-[#60A5FA]" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#F1F5F9]">
                          {EDUCATION.degree}
                        </h3>
                        <p className="mt-1 text-base font-medium text-[#CBD5E1]">
                          {EDUCATION.institution}
                        </p>
                        <p className="mt-1 text-sm text-[#94A3B8]">
                          <span>{EDUCATION.location}</span>
                          <span aria-hidden="true" className="mx-2 text-white/25">
                            ·
                          </span>
                          <span>{EDUCATION.standing}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-row items-baseline justify-between gap-4 border-t border-white/[0.08] pt-4 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0 shrink-0">
                      <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
                        {EDUCATION.period}
                      </span>
                      <div className="text-right">
                        <span className="text-xs text-[#8B9BB4]">CGPA </span>
                        <span className="font-mono text-lg font-semibold text-[#60A5FA] tabular-nums">
                          {EDUCATION.cgpa}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* 07. Leadership & Activities */}
      <section
        id="leadership"
        aria-labelledby="leadership-heading"
        className="border-b border-white/[0.08] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionReveal>
            <div className="max-w-2xl">
              <h2
                id="leadership-heading"
                className="font-display text-2xl font-bold tracking-tight text-[#F1F5F9] sm:text-3xl"
              >
                07. Leadership &amp; Activities
              </h2>
              <p className="mt-3 text-base text-[#94A3B8]">
                Campus coordination, technical societies, industry job simulations, and national hackathons.
              </p>
            </div>
          </SectionReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {LEADERSHIP_AND_ACTIVITIES.map((entry, idx) => (
              <SectionReveal key={entry.id} delay={idx * 0.05} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0E1525] p-6 transition-colors duration-200 hover:border-[#3B82F6]/35">
                  <div>
                    <p className="font-mono text-xs text-[#8B9BB4] tabular-nums">
                      <span>{entry.category}</span>
                      {entry.period && (
                        <>
                          <span aria-hidden="true" className="mx-2 text-white/25">
                            ·
                          </span>
                          <span>{entry.period}</span>
                        </>
                      )}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#F1F5F9]">
                      {entry.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                      {entry.organization}
                    </p>
                  </div>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
