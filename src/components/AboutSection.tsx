import { ABOUT_PARAGRAPHS, PROFILE } from '../data/portfolioData';
import { SectionReveal } from './MotionPrimitives';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-white/[0.08] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionReveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Section label and factual context */}
            <div className="lg:col-span-4">
              <h2
                id="about-heading"
                className="font-display text-2xl font-bold tracking-tight text-[#F1F5F9] sm:text-3xl"
              >
                01. About
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                End-to-end product engineering across backend architecture, databases, web interfaces, and cloud deployment.
              </p>

              <dl className="mt-8 space-y-4 border-t border-white/[0.08] pt-6 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#8B9BB4]">Based in</dt>
                  <dd className="font-medium text-[#E2E8F0] text-right">{PROFILE.location}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-t border-white/[0.06] pt-4">
                  <dt className="text-[#8B9BB4]">Focus areas</dt>
                  <dd className="font-medium text-[#E2E8F0] text-right">Full-Stack · Cloud · AI/ML</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-t border-white/[0.06] pt-4">
                  <dt className="text-[#8B9BB4]">Community</dt>
                  <dd className="font-medium text-[#E2E8F0] text-right">GirlScript Summer of Code &apos;26</dd>
                </div>
              </dl>
            </div>

            {/* Two-paragraph editorial bio */}
            <div className="space-y-6 lg:col-span-8 lg:pl-6">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className="max-w-[68ch] text-base leading-[1.75] text-[#CBD5E1] sm:text-[1.0625rem]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
