import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const paket = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/paket' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(['corporate', 'sekolah', 'adventure', 'custom']),
      categoryLabel: z.string(),
      shortDesc: z.string(),
      price: z.number(),
      priceUnit: z.string().default('/ orang'),
      duration: z.string(),
      minParticipants: z.number(),
      location: z.string(),
      badge: z.string().optional(),
      featured: z.boolean().default(false),
      coverImage: image(),
      galleryImages: z.array(image()).default([]),
      includes: z.array(z.string()),
      excludes: z.array(z.string()),
      itinerary: z.array(
        z.object({
          time: z.string(),
          activity: z.string(),
          detail: z.string(),
        })
      ),
      faqs: z
        .array(
          z.object({
            q: z.string(),
            a: z.string(),
          })
        )
        .default([]),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      author: z.string().default('Tim Outbound Malang'),
      authorRole: z.string().default('Fasilitator BNSP & Outdoor Specialist'),
      authorBio: z
        .string()
        .default(
          'Praktisi Experiential Learning dan fasilitator tersertifikasi BNSP di Outbound Malang yang berpengalaman merancang program team building, LDKS sekolah, dan wisata petualangan di Malang Raya & Kota Batu.'
        ),
      category: z.string(),
      tags: z.array(z.string()).default([]),
      readingTime: z.string(),
      coverImage: image(),
      featured: z.boolean().default(false),
      faqs: z
        .array(
          z.object({
            q: z.string(),
            a: z.string(),
          })
        )
        .default([]),
    }),
});

export const collections = { paket, blog };
