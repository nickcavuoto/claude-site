import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    category: z.enum(['Revenue Engines', 'AI Implementation', 'PE & Mid-Market', 'Founder Stories']),
    /** Month-level accuracy only; shown as "Dec 2026". */
    date: z.coerce.date(),
    readTime: z.string(),
  }),
});

export const collections = { blog };
