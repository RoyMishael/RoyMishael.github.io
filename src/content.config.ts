import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { illustrationKeys } from './lib/illustrations';

// Work: one Markdown file per entry in src/content/work/. Each file adds a block to the home page, sorted by order.
// A file with a body also gets its own page at /work/<file name>/, laid out by src/lib/rehype-article.mjs.
const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: z
    .object({
      /** The title, in Title Case. */
      title: z.string(),
      /** One line under the title in the work index. */
      summary: z.string().optional(),
      /** What the piece is, such as Article or Case Study. Shown as the tag once it is published. */
      kind: z.string().optional(),
      /** Published shows the kind; in-progress and coming-soon show that instead. Coming-soon blocks stay still. */
      status: z.enum(['published', 'in-progress', 'coming-soon']),
      /** Which drawing the block shows. */
      illustration: z.enum(illustrationKeys),
      /** Position in the work index, from 1. */
      order: z.number().int().positive(),
      /** The page's opening line and meta description. */
      lede: z.string().optional(),
      /** Short facts beside the lede on the page, such as Role and Stack. */
      meta: z.array(z.object({ term: z.string(), value: z.string() })).optional(),
    })
    .refine((entry) => entry.status !== 'published' || Boolean(entry.kind), {
      message: 'A published entry needs a kind, such as Article or Case Study.',
      path: ['kind'],
    }),
});

export const collections = { work };
