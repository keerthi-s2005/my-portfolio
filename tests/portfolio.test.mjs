import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { projects, personalInfo } from '../src/data/index.js';
import { INQUIRY_CATEGORIES, validateContactForm } from '../src/utils/validation.js';

const ROOT = process.cwd();

test('every project follows the centralized schema with individual GitHub repository URLs', () => {
  assert.equal(projects.length, 3);

  const expectedRepos = {
    'proj-1': 'https://github.com/keerthi-s2005/AI-Dynamic-Pricing-System',
    'proj-2': 'https://github.com/keerthi-s2005/HealthWise-AI',
    'proj-3': 'https://github.com/keerthi-s2005/Expense-tracker',
  };

  for (const project of projects) {
    assert.ok(project.id, 'project.id is required');
    assert.ok(project.title, 'project.title is required');
    assert.ok(project.description, 'project.description is required');
    assert.ok(Array.isArray(project.technologies) && project.technologies.length > 0, 'project.technologies is required');
    assert.ok(project.image && project.image.alt, 'project.image is required');
    assert.ok(project.caseStudy && project.caseStudy.overview, 'project.caseStudy is required');
    assert.equal(project.githubUrl, expectedRepos[project.id]);
    assert.notEqual(project.githubUrl, personalInfo.github, 'project githubUrl must never fall back to general GitHub profile');
  }
});

test('project metadata accurately reflects verified repositories', () => {
  const pricing = projects.find((p) => p.id === 'proj-1');
  assert.ok(pricing);
  assert.match(pricing.description, /Random Forest Regression/i);
  assert.match(pricing.description, /Flask/i);
  const pricingTech = pricing.technologies.map((t) => t.name);
  assert.ok(pricingTech.includes('Flask'));
  assert.ok(pricingTech.includes('Scikit-learn'));
  assert.ok(pricingTech.includes('SQLite'));

  const healthwise = projects.find((p) => p.id === 'proj-2');
  assert.ok(healthwise);
  const hwTech = healthwise.technologies.map((t) => t.name);
  assert.ok(hwTech.includes('React.js'));
  assert.ok(hwTech.includes('Flask'));
  assert.ok(hwTech.includes('MySQL'));
  assert.ok(hwTech.includes('Scikit-learn'));
});

test('official personal info and email are consistent and no outdated email exists', () => {
  assert.equal(personalInfo.name, 'Keerthiga Sri S');
  assert.equal(personalInfo.email, 'keerthigasris2805@gmail.com');
  assert.equal(personalInfo.portfolioUrl, 'https://keerthigasri.vercel.app');

  const filesToCheck = [
    'index.html',
    'README.md',
    '.env.example',
    'src/data/index.js',
    'api/contact.js',
    'src/components/sections/Contact.jsx',
  ];

  for (const rel of filesToCheck) {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.equal(content.includes('keerthigasri2805@gmail.com'), false, `${rel} contains outdated email`);
    assert.equal(content.includes('CONTACT_FORM_EMAIL'), false, `${rel} contains CONTACT_FORM_EMAIL typo`);
  }
  assert.equal(
    fs.readFileSync(path.join(ROOT, 'vite.config.js'), 'utf8').includes('CONTACT_FORM_EMAIL'),
    false,
    'vite.config.js contains CONTACT_FORM_EMAIL typo'
  );
});

test('no dummy sample UI labels or fabricated metrics remain in project showcase', () => {
  const projectsSrc = fs.readFileSync(path.join(ROOT, 'src/components/sections/Projects.jsx'), 'utf8');
  const dataSrc = fs.readFileSync(path.join(ROOT, 'src/data/index.js'), 'utf8');
  const forbidden = [
    'Sample UI',
    'pricing-engine.app',
    'healthwise.ai',
    'expense-tracker.app',
    '₹4,999',
    '₹4,249',
    '₹4,200',
    '142 units',
    'HealthWise Assistant',
  ];
  for (const token of forbidden) {
    assert.equal(projectsSrc.includes(token), false, `Projects.jsx contains forbidden dummy content: ${token}`);
    assert.equal(dataSrc.includes(token), false, `data/index.js contains forbidden dummy content: ${token}`);
  }
});

test('contact form validation rejects empty, whitespace-only, invalid email, and overlong inputs', () => {
  const emptyErrors = validateContactForm({ name: '', email: '', inquiryType: '', message: '' });
  assert.equal(Object.keys(emptyErrors).length, 4);

  const whitespaceErrors = validateContactForm({
    name: '   ',
    email: '   ',
    inquiryType: '   ',
    message: '         ',
  });
  assert.equal(Object.keys(whitespaceErrors).length, 4);

  const invalidEmailErrors = validateContactForm({
    name: 'Alex Johnson',
    email: 'not-an-email',
    inquiryType: INQUIRY_CATEGORIES[0],
    message: 'Hello, I would like to connect regarding an opportunity.',
  });
  assert.ok(invalidEmailErrors.email);
  assert.equal(Object.keys(invalidEmailErrors).length, 1);

  const longErrors = validateContactForm({
    name: 'A'.repeat(101),
    email: 'alex@example.com',
    inquiryType: INQUIRY_CATEGORIES[1],
    message: 'M'.repeat(3001),
  });
  assert.ok(longErrors.name);
  assert.ok(longErrors.message);

  const validAliasErrors = validateContactForm({
    name: 'Keerthiga Sri S',
    email: 'keerthigasris2805@gmail.com',
    inquiryType: 'General Inquiry',
    message: 'Portfolio contact form integration test.',
  });
  assert.equal(Object.keys(validAliasErrors).length, 0);

  const validErrors = validateContactForm({
    name: 'Alex Johnson',
    email: 'alex@example.com',
    inquiryType: INQUIRY_CATEGORIES[0],
    message: 'Hello, I would like to connect regarding an opportunity.',
  });
  assert.equal(Object.keys(validErrors).length, 0);
});

test('no mailto links exist in portfolio UI source files', () => {
  const uiFiles = [
    'src/components/sections/Hero.jsx',
    'src/components/sections/Contact.jsx',
    'src/components/sections/Footer.jsx',
  ];
  for (const rel of uiFiles) {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.equal(content.includes('mailto:'), false, `${rel} must not contain mailto: redirect`);
  }
});

test('no outdated Vercel preview domain or dark-mode leftovers exist in source files', () => {
  const filesToScan = [
    'index.html',
    'README.md',
    'public/robots.txt',
    'public/sitemap.xml',
    'src/index.css',
    'src/App.jsx',
  ];

  for (const rel of filesToScan) {
    const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.equal(content.includes('my-portfolio-coral-ten-31.vercel.app'), false, `${rel} contains outdated URL`);
    assert.equal(content.includes('data-theme'), false, `${rel} contains dark mode attribute`);
  }
});
