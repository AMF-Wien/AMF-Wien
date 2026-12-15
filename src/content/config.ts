import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    // Kurzfassungen für Google; fehlen sie, gelten title und excerpt.
    seoTitle: z.string().optional(),       // max. 49 Zeichen (" · AMF Wien" kommt dazu)
    seoDescription: z.string().optional(), // 150–160 Zeichen
    date: z.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
