import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const changelog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/changelog' }),
  schema: z.object({
    version: z.string(),
    title: z.string(),
    period: z.string(),
    order: z.number(),
    current: z.boolean(),
    added: z.array(z.string()),
    changed: z.array(z.string()),
    learned: z.array(z.string()),
  }),
});

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['work', 'android']),
    order: z.number(),
    tagline: z.string(),
    status: z.enum(['production', 'delivered', 'completed', 'in-development']),
    context: z.string(),
    stack: z.array(z.string()),
    stats: z.array(z.object({ value: z.string(), label: z.string() })),
    media: z.array(z.object({ src: z.string().optional(), ratio: z.string().optional(), poster: z.string(), alt: z.string() })).optional(),
    links: z.array(z.object({ label: z.string(), href: z.url() })).optional(),
    team: z.array(z.object({ name: z.string(), github: z.string() })).optional(),
    architecture: z.string().optional(),
  }),
});

export const collections = { changelog, cases };
