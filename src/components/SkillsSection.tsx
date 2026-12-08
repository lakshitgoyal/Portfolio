import { Code2, Cpu, Database, GitBranch, Layers } from 'lucide-react';
import { SKILL_GROUPS, SkillGroup } from '../data/portfolioData';
import { SectionReveal } from './MotionPrimitives';

function SkillIcon({ iconKey }: { iconKey: SkillGroup['iconKey'] }) {
  const iconProps = {
    className: 'h-5 w-5 text-[#60A5FA]',
    'aria-hidden': true as const,
  };

  switch (iconKey) {
    case 'languages':
      return <Code2 {...iconProps} />;
    case 'frameworks':
      return <Layers {...iconProps} />;
    case 'databases':
      return <Database {...iconProps} />;
    case 'devops':
      return <GitBranch {...iconProps} />;
    case 'core':
      return <Cpu {...iconProps} />;
  }
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-white/[0.08] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionReveal>
          <div className="max-w-2xl">
            <h2
              id="skills-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#F1F5F9] sm:text-3xl"
            >
              05. Skills
            </h2>
            <p className="mt-3 text-base text-[#94A3B8]">
              Technical toolkit across programming languages, web frameworks, databases, deployment tooling, and core computer science.
            </p>
          </div>
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const spanWide = group.id === 'core';
            return (
              <SectionReveal
                key={group.id}
                delay={idx * 0.05}
                className={spanWide ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <div className="flex h-full flex-col rounded-xl border border-white/[0.08] bg-[#0E1525] p-6 transition-colors duration-200 hover:border-[#3B82F6]/35">
                  <div className="flex items-center gap-3 border-b border-white/[0.08] pb-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1F3864]/60">
                      <SkillIcon iconKey={group.iconKey} />
                    </span>
                    <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
                      {group.title}
                    </h3>
                  </div>

                  <ul
                    className={`mt-5 grid gap-x-6 gap-y-2.5 text-sm text-[#CBD5E1] ${
                      spanWide ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2'
                    }`}
                  >
                    {group.items.map((skill) => (
                      <li key={skill} className="leading-snug">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
