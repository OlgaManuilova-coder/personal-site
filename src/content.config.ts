// Content collections. Every career story, profile section, banking topic, chapter, book, programme, resource and
// publication is a content file; components hold layout only. Each entry carries status, source and open gaps,
// which scripts/inventory.mjs turns into docs/CONTENT_INVENTORY.md.
import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { STATUSES } from './utilities/publish';

const status = z.enum(STATUSES);
const isoDate = z.coerce.date();
// An open content gap: what is missing, what evidence exists, what the owner must supply.
const gap = z.object({ need: z.string(), evidence: z.string().optional(), missing: z.string().optional(), owner: z.string() });
// placeholder: a template entry with no real content yet; shown only in the editorial review build.
const base = { status, source: z.string(), gaps: z.array(gap).default([]), placeholder: z.boolean().default(false) };
const md = (dir: string) => glob({ pattern: '*.md', base: `./src/content/${dir}` });

// Narrative sections of the home page, Executive Profile and Work With Me.
const profile = defineCollection({
  loader: md('profile'),
  schema: z.object({
    ...base,
    title: z.string(),
    page: z.enum(['home', 'profile', 'work', 'career']),
    order: z.number(),
    layout: z.enum(['narrative', 'list', 'pillars', 'quote']).default('narrative'),
    kicker: z.string().optional(),
    items: z.array(z.object({ title: z.string(), text: z.string(), href: z.string().optional() })).default([]),
  }),
});

// Home hero and identity lines (one file; variants by id).
const hero = defineCollection({
  loader: file('./src/content/hero.yaml'),
  schema: z.object({
    ...base,
    identity: z.string(), specialization: z.string(), credentials: z.string(), author: z.string(), statement: z.string(),
    ctaPrimary: z.string(), ctaSecondary: z.string(),
  }),
});

const metrics = defineCollection({
  loader: file('./src/content/metrics.yaml'),
  schema: z.object({ ...base, value: z.string(), label: z.string(), order: z.number(), scope: z.string() }),
});

// Leadership achievements, each tied to a career entry and its precise scope.
const achievements = defineCollection({
  loader: file('./src/content/achievements.yaml'),
  schema: z.object({
    ...base,
    text: z.string(),
    career: z.string(), // career entry id
    scope: z.string(), // exactly what the number covers
    featured: z.boolean().default(false),
    theme: z.enum(['scale', 'efficiency', 'quality', 'performance', 'ai', 'governance', 'people']),
  }),
});

// Career entries and transformation cases: one file per organisation, narrative in the body.
const career = defineCollection({
  loader: md('career'),
  schema: z.object({
    ...base,
    organization: z.string(),
    orgNote: z.string().optional(), // e.g. parent company
    industry: z.string(),
    role: z.string(), // verified title
    start: z.string(), // 'YYYY-MM' or 'YYYY'
    end: z.string().optional(), // absent: dates not verified
    datesVerified: z.boolean().default(true),
    location: z.string().optional(),
    stage: z.enum(['executive', 'leadership', 'engineering']),
    engagement: z.string().optional(), // e.g. '6-month contract'
    summary: z.string(),
    context: z.string().optional(),
    mandate: z.string().optional(),
    scale: z.array(z.string()).default([]),
    complexity: z.array(z.string()).default([]),
    responsibilities: z.array(z.string()).default([]),
    initiatives: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
    operatingModel: z.string().optional(),
    domains: z.array(z.string()).default([]),
    technology: z.array(z.string()).default([]),
    governance: z.array(z.string()).default([]),
    leadership: z.array(z.string()).default([]),
    frameworks: z.array(z.string()).default([]),
    confidentiality: z.string().default('Public CV-level detail only; no internal processes, client names or figures beyond the CV.'),
    caseStudy: z.boolean().default(false),
  }),
});

const frameworks = defineCollection({
  loader: md('frameworks'),
  schema: z.object({
    ...base,
    title: z.string(),
    order: z.number(),
    tagline: z.string(),
    summary: z.string(),
    executiveProblem: z.string(),
    strategicRelevance: z.string(),
    businessValue: z.array(z.string()).min(1),
    users: z.array(z.string()).min(1),
    operatingModel: z.string(),
    architecture: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
    governance: z.array(z.string()).default([]),
    capabilities: z.array(z.string()).default([]),
    evidence: z.array(z.object({ value: z.string(), label: z.string(), source: z.string() })).default([]),
    maturity: z.string(),
    applications: z.array(z.string()).default([]),
    publicEdition: z.object({ text: z.string(), url: z.string().url().optional() }).optional(),
    proprietary: z.string(),
    enquiry: z.string(),
    video: z.string().optional(),
    related: z.array(z.string()).default([]),
    publications: z.array(z.string()).default([]),
    nameNote: z.string().optional(),
  }),
});

// AI-Native Banking page: each section declares what kind of claim it is.
const banking = defineCollection({
  loader: md('banking'),
  schema: z.object({
    ...base,
    title: z.string(),
    order: z.number(),
    kind: z.enum(['intro', 'evolution', 'experience', 'implemented', 'research', 'proposed', 'future']),
    stage: z.string().optional(),
    topics: z.array(z.string()).default([]),
    frameworks: z.array(z.string()).default([]),
  }),
});

const journey = defineCollection({
  loader: md('journey'),
  schema: z.object({ ...base, title: z.string(), order: z.number(), period: z.string().optional(), sensitive: z.boolean().default(false) }),
});

const books = defineCollection({
  loader: md('books'),
  schema: z.object({
    ...base,
    title: z.string(),
    description: z.string(),
    authorStatement: z.string().optional(),
    cover: z.string().optional(),
    publicationStatus: z.enum(['In writing', 'Manuscript complete', 'Seeking publisher', 'Forthcoming', 'Published']).optional(),
    essays: z.array(z.object({ title: z.string(), url: z.string().url().optional() })).default([]),
    links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
  }),
});

const resources = defineCollection({
  loader: md('resources'),
  schema: z.object({
    ...base,
    title: z.string(),
    summary: z.string(),
    category: z.enum(['Playbook', 'Checklist', 'Template', 'Toolkit', 'Assessment', 'Reference architecture', 'Guide', 'Research', 'Open-source edition', 'Presentation']),
    targetAudience: z.array(z.string()).min(1),
    difficulty: z.enum(['Introductory', 'Practitioner', 'Advanced', 'Executive']).optional(),
    format: z.string(),
    accessType: z.enum(['Free', 'Paid', 'Preview', 'Enquiry', 'Coming Soon']),
    price: z.number().optional(),
    currency: z.string().optional(),
    version: z.string().optional(),
    author: z.string().default('Olga Manuilova'),
    downloadUrl: z.string().optional(),
    externalUrl: z.string().url().optional(),
    relatedFrameworks: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
  }),
});

const academy = defineCollection({
  loader: md('academy'),
  schema: z.object({
    ...base,
    title: z.string(),
    summary: z.string(),
    programType: z.enum(['Self-paced course', 'Live cohort', 'Executive workshop', 'Masterclass', 'Corporate training', 'Practical laboratory']).optional(),
    targetAudience: z.array(z.string()).min(1),
    topics: z.array(z.string()).min(1),
    enrollmentStatus: z.enum(['Planned', 'Waitlist', 'Open', 'Closed']).default('Planned'),
    relatedFrameworks: z.array(z.string()).default([]),
  }),
});

// Publications: articles, videos, posts, talks (route /insights/).
const insights = defineCollection({
  loader: md('insights'),
  schema: z.object({
    ...base,
    title: z.string(),
    summary: z.string(),
    contentType: z.enum(['Article', 'Research', 'Video', 'Interview', 'External publication', 'LinkedIn post', 'Talk']),
    author: z.string().default('Olga Manuilova'),
    publishedDate: isoDate,
    category: z.enum(['Quality Engineering', 'Agentic QA', 'AI-native SDLC', 'AI Assurance', 'AI Governance', 'Banking & FinTech', 'AI-Native Banking', 'Engineering Leadership', 'Research']),
    tags: z.array(z.string()).default([]),
    video: z.string().optional(),
    externalUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
    relatedFrameworks: z.array(z.string()).default([]),
  }),
});

export const collections = { profile, hero, metrics, achievements, career, frameworks, banking, journey, books, resources, academy, insights };
