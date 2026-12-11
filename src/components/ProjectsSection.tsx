import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { getProjectLinks, getProjectMetaParts } from '../utils/portfolioHelpers';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-200/80 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            id="projects-heading"
            className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
          >
            Projects
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Desktop automation utilities and full-stack web applications.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {projects.map((project) => {
            const links = getProjectLinks(project);
            const metaParts = getProjectMetaParts(project);

            return (
              <article
                key={project.id}
                className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                  {metaParts.map((part, index) => {
                    const isOrder = index === 0;
                    const isStatus = part === project.status;

                    return (
                      <span key={part} className="inline-flex items-center gap-2">
                        {index > 0 && (
                          <span aria-hidden="true" className="text-slate-400">
                            ·
                          </span>
                        )}
                        <span
                          className={
                            isOrder
                              ? 'font-mono font-medium tabular-nums text-teal-800'
                              : isStatus
                                ? 'font-semibold text-teal-800'
                                : 'font-medium text-slate-600'
                          }
                        >
                          {part}
                        </span>
                      </span>
                    );
                  })}
                </div>

                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0F172A]">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                  {project.description}
                </p>

                <p className="mt-4 text-xs text-slate-500">
                  {project.stack.join(' · ')}
                </p>

                <div className="mt-auto pt-5">
                  <div className="border-t border-slate-200/80 pt-4">
                    {links.length > 0 ? (
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                        {links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-teal-800 underline-offset-4 transition-colors duration-150 hover:text-teal-900 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    ) : (
                      <p className="flex min-h-10 items-center text-sm text-slate-500">
                        Link will be added once published
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
