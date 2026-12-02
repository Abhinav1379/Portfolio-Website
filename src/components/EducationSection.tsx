import type { PortfolioData } from '../data/portfolioData';
import { getVisibleHigherEducation } from '../utils/portfolioHelpers';

interface EducationSectionProps {
  education: PortfolioData['education'];
}

export function EducationSection({ education }: EducationSectionProps) {
  const higherEd = getVisibleHigherEducation(education.higherEducation);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-slate-200/80 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            id="education-heading"
            className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
          >
            Education
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Academic background, verified certifications, and computer science milestones.
          </p>
        </div>

        <div className="mt-8 space-y-6">
          {/* Academic Background: clean full-width block with zero empty vertical void */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
            <h3 className="font-display text-base font-bold text-[#0F172A]">
              Academic Background
            </h3>

            <div
              className={`mt-4 grid grid-cols-1 gap-6 ${higherEd.hasContent ? 'md:grid-cols-2' : ''}`}
            >
              {higherEd.hasContent && (
                <div className="border-b border-slate-200/80 pb-5 md:border-b-0 md:border-r md:pb-0 md:pr-6">
                  {higherEd.college && (
                    <p className="font-display text-base font-semibold text-[#0F172A]">
                      {higherEd.college}
                    </p>
                  )}
                  {higherEd.degree && (
                    <p className="mt-1 text-sm text-slate-700">
                      {higherEd.degree}
                    </p>
                  )}
                  {higherEd.expectedGraduationYear && (
                    <p className="mt-1 text-xs font-medium text-teal-800">
                      Expected graduation: {higherEd.expectedGraduationYear}
                    </p>
                  )}
                </div>
              )}

              <div>
                <p className="font-display text-base font-semibold text-[#0F172A]">
                  {education.schooling.school}
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  {education.schooling.boardAndClasses}
                </p>
              </div>
            </div>
          </div>

          {/* Balanced 2-column grid for Certifications and Achievements */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                Certifications
              </h3>
              <ul className="mt-4 divide-y divide-slate-100 text-sm">
                {education.certifications.map((cert) => (
                  <li key={cert.title} className="py-3 first:pt-0 last:pb-0">
                    <p className="font-medium leading-snug text-[#0F172A]">
                      {cert.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">{cert.issuer}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                Achievements & Activities
              </h3>
              <ul className="mt-4 divide-y divide-slate-100 text-sm leading-relaxed text-slate-700">
                {education.achievements.map((item) => (
                  <li key={item} className="py-2.5 first:pt-0 last:pb-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
