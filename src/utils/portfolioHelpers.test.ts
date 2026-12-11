import test from 'node:test';
import assert from 'node:assert/strict';
import { portfolioData } from '../data/portfolioData';
import {
  getProjectLinks,
  getProjectMetaParts,
  getValidExternalUrl,
  getVisibleHigherEducation,
  getVisiblePublicEmail,
  normalizeOptionalText,
} from './portfolioHelpers';

test('normalizeOptionalText trims whitespace and returns null for empty strings', () => {
  assert.equal(normalizeOptionalText(''), null);
  assert.equal(normalizeOptionalText('   \t\n '), null);
  assert.equal(normalizeOptionalText(undefined), null);
  assert.equal(normalizeOptionalText('  REVA University  '), 'REVA University');
});

test('getVisibleHigherEducation hides block when all fields are empty', () => {
  const result = getVisibleHigherEducation({
    college: '',
    degree: '   ',
    expectedGraduationYear: '',
  });
  assert.equal(result.hasContent, false);
  assert.equal(result.college, null);
  assert.equal(result.degree, null);
  assert.equal(result.expectedGraduationYear, null);
});

test('getVisibleHigherEducation shows only populated fields', () => {
  const partial = getVisibleHigherEducation({
    college: 'Example Institute of Technology',
    degree: '',
    expectedGraduationYear: '2029',
  });
  assert.equal(partial.hasContent, true);
  assert.equal(partial.college, 'Example Institute of Technology');
  assert.equal(partial.degree, null);
  assert.equal(partial.expectedGraduationYear, '2029');
});

test('getValidExternalUrl allows http/https and rejects empty or unsafe values', () => {
  assert.equal(getValidExternalUrl(''), null);
  assert.equal(getValidExternalUrl('   '), null);
  assert.equal(getValidExternalUrl('javascript:alert(1)'), null);
  assert.equal(
    getValidExternalUrl('https://github.com/Abhinav1379/Jarvis'),
    'https://github.com/Abhinav1379/Jarvis'
  );
});

test('getVisiblePublicEmail stays hidden when blank and formats mailto when valid', () => {
  assert.equal(getVisiblePublicEmail(''), null);
  assert.equal(getVisiblePublicEmail('   '), null);
  assert.equal(getVisiblePublicEmail('not-an-email'), null);
  assert.deepEqual(getVisiblePublicEmail(' abhinav@example.com '), {
    address: 'abhinav@example.com',
    mailtoHref: 'mailto:abhinav@example.com',
  });
});

test('default portfolioData keeps optional fields empty and projects in exact order', () => {
  assert.equal(
    getVisibleHigherEducation(portfolioData.education.higherEducation).hasContent,
    false
  );
  assert.equal(getVisiblePublicEmail(portfolioData.contact.publicEmail), null);

  assert.deepEqual(
    portfolioData.projects.map((p) => p.title),
    ['JARVIS', 'BlogDex', 'REVA IDEA Lab Website']
  );

  assert.deepEqual(getProjectLinks(portfolioData.projects[0]), [
    {
      kind: 'repo',
      label: 'View repository on GitHub',
      href: 'https://github.com/Abhinav1379/Jarvis',
    },
  ]);

  assert.deepEqual(getProjectLinks(portfolioData.projects[1]), [
    {
      kind: 'live',
      label: 'Live Vercel app',
      href: 'https://blog-dex.vercel.app/',
    },
    {
      kind: 'repo',
      label: 'GitHub repository',
      href: 'https://github.com/Abhinav1379/BlogDex',
    },
  ]);

  assert.deepEqual(getProjectLinks(portfolioData.projects[2]), []);

  assert.deepEqual(getProjectMetaParts(portfolioData.projects[2]), [
    '03',
    'Web Development',
    'In progress',
  ]);
});
