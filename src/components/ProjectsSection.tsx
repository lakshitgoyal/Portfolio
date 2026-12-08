import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS, ProjectCategory } from '../data/portfolioData';
import { SectionReveal } from './MotionPrimitives';

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'AI & ML', 'Core & Tools'];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-white/[0.08] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionReveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2
                id="projects-heading"
                className="font-display text-2xl font-bold tracking-tight text-[#F1F5F9] sm:text-3xl"
              >
                04. Projects
              </h2>
              <p className="mt-3 text-base text-[#94A3B8]">
                Selected web applications, AI integrations, browser extensions, and software engineering builds.
              </p>
            </div>

            {/* Interactive category filter buttons */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0E1525] p-1"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#1F3864] text-[#F1F5F9]'
                        : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </SectionReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex h-full flex-col rounded-xl border border-white/[0.08] bg-[#0E1525] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6]/45"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-[#F1F5F9] transition-colors group-hover:text-[#60A5FA]">
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="mt-0.5 text-xs font-medium text-[#8B9BB4]">
                    {project.subtitle}
                  </p>
                )}
              </div>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-[#CBD5E1]">
                {project.description}
              </p>

              {/* Unboxed typographic tech stack metadata */}
              <div className="mt-5 font-mono text-xs text-[#94A3B8]">
                {project.tags.map((tag, index) => (
                  <span key={`${project.id}-${tag}`}>
                    {index > 0 && (
                      <span aria-hidden="true" className="mx-1.5 text-white/25">
                        ·
                      </span>
                    )}
                    <span>{tag}</span>
                  </span>
                ))}
              </div>

              {project.links.length > 0 && (
                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-4">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-[#60A5FA] transition-colors hover:text-[#93C5FD] whitespace-nowrap shrink-0"
                    >
                      {link.type === 'github' ? (
                        <Github className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
