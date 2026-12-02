import type { SkillGroup } from '../data/portfolioData';

interface SkillsSectionProps {
  skills: SkillGroup[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-200/80 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            id="skills-heading"
            className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
          >
            Technical Skills
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Core languages, desktop and web tools, and foundational computer science.
          </p>
        </div>

        <div className="mt-8 rounded-xl border border-slate-200 bg-white divide-y divide-slate-200/80">
          {skills.map((group) => (
            <div
              key={group.category}
              className="flex flex-col gap-3 p-6 sm:px-7 md:flex-row md:items-baseline md:gap-8"
            >
              <h3 className="font-display text-base font-bold text-[#0F172A] md:w-56 md:shrink-0">
                {group.category}
              </h3>

              <ul className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm font-medium text-slate-800 sm:text-[15px]">
                {group.items.map((skill, index) => (
                  <li key={skill} className="inline-flex items-center gap-2.5">
                    {index > 0 && (
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                    )}
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
