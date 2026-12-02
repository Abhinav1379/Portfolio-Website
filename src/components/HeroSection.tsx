import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';

interface HeroSectionProps {
  profile: PortfolioData['profile'];
  schooling: PortfolioData['education']['schooling'];
  contact: PortfolioData['contact'];
}

export function HeroSection({ profile, schooling, contact }: HeroSectionProps) {
  return (
    <section
      id="top"
      aria-labelledby="intro-heading"
      className="border-b border-slate-200/80 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-sm font-medium text-teal-800">{profile.role}</p>

          <h1
            id="intro-heading"
            className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#0F172A] text-balance"
          >
            {profile.name}
          </h1>

          <p className="mt-4 max-w-2xl text-lg font-medium leading-snug text-slate-800 sm:text-xl text-balance">
            {profile.headline}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700">
            {profile.introduction}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-teal-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:bg-slate-50 hover:border-slate-400 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              <Mail className="h-4 w-4 text-teal-800" aria-hidden="true" />
              <span>Contact</span>
            </a>
          </div>
        </div>

        <aside
          aria-label="Developer summary"
          className="lg:col-span-5"
        >
          <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <div>
              <h2 className="font-display text-base font-bold text-[#0F172A]">
                Overview
              </h2>

              <dl className="mt-5 divide-y divide-slate-200/80 border-t border-slate-200/80 text-sm">
                <div className="py-3.5">
                  <dt className="text-xs font-medium text-slate-500">
                    Areas of Interest
                  </dt>
                  <dd className="mt-1 font-medium text-[#0F172A]">
                    {profile.focusAreas.join(' · ')}
                  </dd>
                </div>

                <div className="py-3.5">
                  <dt className="text-xs font-medium text-slate-500">
                    Schooling
                  </dt>
                  <dd className="mt-1 font-medium text-[#0F172A]">
                    {schooling.school}
                  </dd>
                  <dd className="mt-0.5 text-slate-600">
                    {schooling.boardAndClasses}
                  </dd>
                </div>

                <div className="py-3.5">
                  <dt className="text-xs font-medium text-slate-500">
                    Selected Work
                  </dt>
                  <dd className="mt-1 text-slate-700">
                    JARVIS · BlogDex · REVA IDEA Lab Website
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200/80 pt-4 text-sm">
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1 font-medium text-teal-800 underline-offset-4 hover:text-teal-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1 font-medium text-teal-800 underline-offset-4 hover:text-teal-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
