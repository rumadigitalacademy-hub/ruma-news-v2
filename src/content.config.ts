import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { CATEGORIES } from './config/categories';
import { VERIFICATION_STATUSES } from './config/verification';

const categorySlugs = CATEGORIES.map((c) => c.slug) as [string, ...string[]];

// Every article is one Markdown file in src/content/articles/.
// The file name becomes the web address: my-article.md -> /news/my-article
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z
    .object({
      title: z.string().min(10).max(120),
      excerpt: z.string().min(30).max(300),
      category: z.enum(categorySlugs),
      author: z.string().default('RUMA NEWS Desk'),
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      image: z.string().optional(),
      imageAlt: z.string().optional(),
      featured: z.boolean().default(false),
      recommended: z.boolean().default(false),
      draft: z.boolean().default(false),
      sample: z.boolean().default(false),
      tags: z.array(z.string()).default([]),
      seoTitle: z.string().max(70).optional(),
      seoDescription: z.string().max(170).optional(),
      verificationStatus: z.enum(VERIFICATION_STATUSES).optional(),
      announcementDate: z.coerce.date().optional(),
      sources: z
        .array(
          z.object({
            title: z.string(),
            url: z.string().url(),
            organisation: z.string().optional(),
            date: z.coerce.date().optional(),
          }),
        )
        .default([]),
    })
    .refine((d) => !d.image || (d.imageAlt && d.imageAlt.length > 0), {
      message: 'imageAlt is required when an image is set (describe the picture).',
      path: ['imageAlt'],
    }),
});

export const collections = { articles };
