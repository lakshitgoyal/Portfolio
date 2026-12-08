import { ArrowUpRight } from 'lucide-react';
import { FREELANCE_PROJECTS } from '../data/portfolioData';
import { SectionReveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

export function FreelanceSection() {
  return (
    <section
      id="freelance"
      aria-labelledby="freelance-heading"
      className="border-b border-white/[0.08] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionReveal>
          <div className="max-w-2xl">
            <h2
              id="freelance-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#F1F5F9] sm:text-3xl"
            >
              03. Freelance Work
            </h2>
            <p className="mt-3 text-base text-[#94A3B8]">
              Production client platforms designed, built, launched, and maintained under ongoing development contracts.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {FREELANCE_PROJECTS.map((project, idx) => (
            <SectionReveal key={project.id} delay={idx * 0.08} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#0E1525] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6]/45">
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08]">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.client}
                    containerClassName="h-full w-full"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1525] via-[#0E1525]/20 to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="font-mono text-xs text-[#94A3B8] tabular-nums">
                    <span>{project.role}</span>
                    <span aria-hidden="true" className="mx-2 text-white/25">
                      ·
                    </span>
                    <span>{project.period}</span>
                  </p>

                  <h3 className="mt-2 font-display text-xl font-bold text-[#F1F5F9]">
                    {project.client}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#CBD5E1] sm:text-[0.9375rem]">
                    {project.description}
                  </p>

                  <p className="mt-5 text-xs text-[#8B9BB4]">
                    {project.scope.join(' · ')}
                  </p>

                  <div className="mt-5 border-t border-white/[0.08] pt-5">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
                    >
                      <span>Visit {project.urlLabel}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
