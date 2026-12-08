import { MouseEvent } from 'react';
import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { EDUCATION, HERO_MEDIA, PROFILE } from '../data/portfolioData';
import { downloadResumePdf, RESUME_FILENAME } from '../utils/resumeDownload';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  const handleResumeDownload = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    void downloadResumePdf();
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-white/[0.08]"
    >
      {/* Subtle architectural navy top-right glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[520px] rounded-full bg-[#1F3864]/30 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-12 sm:px-8 sm:pt-16 lg:pb-20 lg:pt-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typographic hierarchy and actions */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-[#94A3B8]">
              <span>{PROFILE.location}</span>
              <span aria-hidden="true" className="mx-2 text-white/25">
                ·
              </span>
              <span className="text-[#60A5FA]">Seeking SDE Internships</span>
            </p>

            <h1
              id="hero-heading"
              className="mt-4 font-display text-4xl font-bold tracking-tight text-[#F1F5F9] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              {PROFILE.name}
            </h1>

            <p className="mt-4 font-display text-lg font-medium text-[#CBD5E1] sm:text-xl">
              {PROFILE.tagline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-[1.0625rem]">
              {PROFILE.intro}
            </p>

            {/* Primary & secondary action controls */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2563EB] whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1F3864] px-5 py-2.5 text-sm font-semibold text-[#F1F5F9] transition-colors duration-150 hover:bg-[#27467C] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <span>Contact Me</span>
              </a>

              <a
                href={PROFILE.resumeHref}
                download={RESUME_FILENAME}
                onClick={handleResumeDownload}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-transparent px-5 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors duration-150 hover:border-[#3B82F6]/60 hover:bg-white/[0.04] hover:text-white whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right column: Editorial dark workspace visual matching column height */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-xl border border-white/[0.1] bg-[#0E1525] sm:min-h-[320px]">
              <ResilientImage
                src={HERO_MEDIA.src}
                alt={HERO_MEDIA.alt}
                fallbackTitle="Full-Stack Engineering Workspace"
                containerClassName="h-full w-full"
                className="transition-transform duration-500 ease-out hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080C14]/75 via-[#080C14]/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-mono text-xs text-[#CBD5E1]">
                  Next.js · React · Node.js · PostgreSQL
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width factual profile strip below hero split */}
        <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-7 sm:grid-cols-4">
          <div>
            <dt className="text-xs font-medium text-[#8B9BB4]">Degree Program</dt>
            <dd className="mt-1.5 text-sm font-semibold text-[#F1F5F9]">
              B.Tech IT · 3rd Year
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#8B9BB4]">Academic Standing</dt>
            <dd className="mt-1.5 font-mono text-sm font-semibold text-[#F1F5F9] tabular-nums">
              {EDUCATION.cgpa} CGPA
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#8B9BB4]">Institution</dt>
            <dd className="mt-1.5 text-sm font-semibold text-[#F1F5F9]">
              MAIT, Rohini, New Delhi
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#8B9BB4]">Open Source</dt>
            <dd className="mt-1.5 text-sm font-semibold text-[#F1F5F9]">
              GSSoC &apos;26 Contributor
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
