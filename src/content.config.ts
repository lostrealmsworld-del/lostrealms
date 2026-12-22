import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  // ids come from file names: the same slug in two languages must not collide
  loader: glob({ pattern: '**/*.md', base: './src/content/articles', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.string().default('en'),
    theme: z.string(),
    kind: z.enum(['autopsy', 'annals', 'bestiary']).default('autopsy'),
    order: z.number().optional(),
    translationKey: z.string().optional(),
    date: z.coerce.date(),
    slug: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
