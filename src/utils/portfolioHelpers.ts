import type { HigherEducationInfo, ProjectItem } from '../data/portfolioData';

export interface FormattedHigherEducation {
  hasContent: boolean;
  college: string | null;
  degree: string | null;
  expectedGraduationYear: string | null;
}

/**
 * Normalizes optional string fields by trimming whitespace.
 * Returns null if the field is blank so components never render empty placeholders.
 */
export function normalizeOptionalText(value: string | undefined | null): string | null {
  if (typeof value !== 'string') {
    return null;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Extracts filled-in higher education fields and signals whether the block
 * should be rendered at all.
 */
export function getVisibleHigherEducation(
  info: HigherEducationInfo
): FormattedHigherEducation {
  const college = normalizeOptionalText(info.college);
  const degree = normalizeOptionalText(info.degree);
  const expectedGraduationYear = normalizeOptionalText(info.expectedGraduationYear);

  return {
    hasContent: Boolean(college || degree || expectedGraduationYear),
    college,
    degree,
    expectedGraduationYear,
  };
}

/**
 * Validates and returns an external HTTP(S) URL, or null when empty/invalid.
 */
export function getValidExternalUrl(url: string | undefined | null): string | null {
  const normalized = normalizeOptionalText(url);
  if (!normalized) {
    return null;
  }

  try {
    const parsed = new URL(normalized);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Returns a clean email address and mailto href only when a non-empty,
 * plausibly formatted email is provided in portfolioData.
 */
export function getVisiblePublicEmail(
  email: string | undefined | null
): { address: string; mailtoHref: string } | null {
  const normalized = normalizeOptionalText(email);
  if (!normalized) {
    return null;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(normalized)) {
    return null;
  }

  return {
    address: normalized,
    mailtoHref: `mailto:${normalized}`,
  };
}

export interface ProjectLink {
  kind: 'repo' | 'live';
  label: string;
  href: string;
}

/**
 * Returns validated external links for a project (repository URL and optional live app URL).
 */
export function getProjectLinks(project: ProjectItem): ProjectLink[] {
  const links: ProjectLink[] = [];
  const repoHref = getValidExternalUrl(project.url);
  const liveHref = getValidExternalUrl(project.liveUrl);

  if (liveHref) {
    links.push({
      kind: 'live',
      label: normalizeOptionalText(project.liveLinkLabel) ?? 'Live app',
      href: liveHref,
    });
  }

  if (repoHref) {
    links.push({
      kind: 'repo',
      label: normalizeOptionalText(project.linkLabel) ?? 'View project',
      href: repoHref,
    });
  }

  return links;
}

/**
 * Formats project metadata items (excluding empty values) for unboxed typographic display.
 */
export function getProjectMetaParts(project: ProjectItem): string[] {
  const parts = [project.orderLabel];
  const status = normalizeOptionalText(project.status);
  const subtitle = normalizeOptionalText(project.subtitle);

  if (subtitle) {
    parts.push(subtitle);
  }
  if (status) {
    parts.push(status);
  }

  return parts;
}
