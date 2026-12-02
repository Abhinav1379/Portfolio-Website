/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { portfolioData } from './data/portfolioData';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F9FB] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-teal-700 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-2 focus:outline-offset-2 focus:outline-teal-900"
      >
        Skip to main content
      </a>

      <Navbar name={portfolioData.profile.name} />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <HeroSection
          profile={portfolioData.profile}
          schooling={portfolioData.education.schooling}
          contact={portfolioData.contact}
        />
        <EducationSection education={portfolioData.education} />
        <SkillsSection skills={portfolioData.skills} />
        <ProjectsSection projects={portfolioData.projects} />
        <ContactSection contact={portfolioData.contact} />
      </main>

      <footer className="border-t border-slate-200/80 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-xs text-slate-600 sm:flex-row sm:items-center sm:px-8">
          <p>{portfolioData.profile.name}</p>
          <a
            href="#top"
            className="font-medium text-slate-700 underline-offset-4 transition-colors hover:text-[#0F172A] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}
