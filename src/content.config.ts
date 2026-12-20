import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// | One folder per post: src/content/posts/<name>/index.mdx is served at <base>/<name>/
const posts = defineCollection({
  loader: glob({
    base: './src/content/posts',
    pattern: '*/index.{md,mdx}',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),                // Search-result and link-preview summary
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      authors: z.array(z.string()).min(1),
      links: z                                // Shown under the title, such as the paper and the code
        .array(z.object({ label: z.string(), href: z.string() }))
        .default([]),
      image: image().optional(),              // Preview image for social-media link cards
      icon: z.string().optional(),            // Browser-tab icon, a path under public/; the site's icon when left out
    }),
});

export const collections = { posts };
