import { ArrowUpRight, Mail } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';
import { getVisiblePublicEmail } from '../utils/portfolioHelpers';

interface ContactSectionProps {
  contact: PortfolioData['contact'];
}

export function ContactSection({ contact }: ContactSectionProps) {
  const publicEmail = getVisiblePublicEmail(contact.publicEmail);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            id="contact-heading"
            className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
          >
            Contact
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Find my code and developer profile online.
          </p>
        </div>

        <div
          className={`mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 ${
            publicEmail ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
          }`}
        >
          <a
            href={contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-20 flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors duration-150 hover:border-teal-700/50 hover:bg-slate-50/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-slate-500">GitHub</span>
              <ArrowUpRight
                className="h-4 w-4 text-teal-800 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
            <span className="mt-2 break-words text-sm font-semibold text-[#0F172A]">
              {contact.githubHandle}
            </span>
          </a>

          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-20 flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors duration-150 hover:border-teal-700/50 hover:bg-slate-50/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-slate-500">LinkedIn</span>
              <ArrowUpRight
                className="h-4 w-4 text-teal-800 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
            <span className="mt-2 break-words text-sm font-semibold text-[#0F172A]">
              {contact.linkedinLabel}
            </span>
          </a>

          {publicEmail && (
            <a
              href={publicEmail.mailtoHref}
              className="group flex min-h-20 flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors duration-150 hover:border-teal-700/50 hover:bg-slate-50/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-500">Email</span>
                <Mail className="h-4 w-4 text-teal-800" aria-hidden="true" />
              </div>
              <span className="mt-2 break-words text-sm font-semibold text-[#0F172A]">
                {publicEmail.address}
              </span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
