// Content collections. Adding an article, playbook, programme or framework update is a new
// Markdown file here; no component code changes. Schemas reject incomplete public content.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { STATUSES } from './utilities/publish';

const status = z.enum(STATUSES);
const isoDate = z.coerce.date();

const frameworks = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/frameworks' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    status,
    tagline: z.string(),
    summary: z.string(),
    problem: z.string(),
    audience: z.array(z.string()).min(1),
    publication: z.string(), // e.g. "Learn edition public · Enterprise edition private"
    principles: z.array(z.string()).default([]),
    capabilities: z.array(z.string()).default([]),
    facts: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    editions: z
      .array(z.object({ name: z.string(), access: z.enum(['Public', 'Private', 'Not published']), description: z.string(), url: z.string().url().optional() }))
      .default([]),
    video: z.string().optional(), // media id from src/data/media.ts
    related: z.array(z.string()).default([]),
    version: z.string().optional(),
    updated: isoDate.optional(),
    source: z.string(), // where the facts come from, for content review
  }),
});

const resources = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),
    status,
    summary: z.string(),
    category: z.enum(['Playbook', 'Checklist', 'Template', 'Toolkit', 'Assessment', 'Reference architecture', 'Guide', 'Research', 'Open-source edition', 'Presentation']),
    targetAudience: z.array(z.string()).min(1),
    difficulty: z.enum(['Introductory', 'Practitioner', 'Advanced', 'Executive']).optional(),
    format: z.string(),
    accessType: z.enum(['Free', 'Paid', 'Preview', 'Enquiry', 'Coming Soon']),
    price: z.number().optional(), // stays unpublished until approved; never rendered in Phase 1
    currency: z.string().optional(),
    version: z.string().optional(),
    publishedDate: isoDate.optional(),
    updatedDate: isoDate.optional(),
    author: z.string().default('Olga Manuilova'),
    downloadUrl: z.string().optional(),
    externalUrl: z.string().url().optional(),
    relatedFrameworks: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    source: z.string(),
  }),
});

const academy = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/academy' }),
  schema: z.object({
    title: z.string(),
    status,
    summary: z.string(),
    programType: z.enum(['Self-paced course', 'Live cohort', 'Executive workshop', 'Masterclass', 'Corporate training', 'Practical laboratory']).optional(),
    targetAudience: z.array(z.string()).min(1),
    topics: z.array(z.string()).min(1),
    enrollmentStatus: z.enum(['Planned', 'Waitlist', 'Open', 'Closed']).default('Planned'),
    relatedFrameworks: z.array(z.string()).default([]),
    source: z.string(),
  }),
});

const insights = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    status,
    summary: z.string(),
    contentType: z.enum(['Article', 'Research', 'Video', 'Interview', 'External publication', 'LinkedIn post']),
    author: z.string().default('Olga Manuilova'),
    publishedDate: isoDate,
    category: z.enum(['Quality Engineering', 'Agentic QA', 'AI-native SDLC', 'AI Assurance', 'AI Governance', 'Banking & FinTech', 'Engineering Leadership', 'Research']),
    tags: z.array(z.string()).default([]),
    video: z.string().optional(),
    externalUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
    relatedFrameworks: z.array(z.string()).default([]),
    source: z.string(),
  }),
});

export const collections = { frameworks, resources, academy, insights };
