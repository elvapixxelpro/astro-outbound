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
      metaTitle: z.string().optional(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      author: z.string().default('Elvatania Azzahra Kurnia'),
      authorRole: z.string().default('Penulis & Kontributor Riset Outbound Malang'),
      reviewedBy: z.string().default('Fasilitator Outbound dan Praktisi Kegiatan Alam Terbuka'),
      authorBio: z
        .string()
        .default(
          'Elvatania Azzahra Kurnia adalah penulis konten wisata dan penyusun informasi program outbound di Malang Raya yang berfokus pada riset lokasi, rute perjalanan rombongan, serta standar keamanan kegiatan alam terbuka.'
        ),
      sourceBasis: z.string().optional(),
      schemaType: z.enum(['Article', 'ItemList', 'HowTo']).default('Article'),
      category: z.string(),
      tags: z.array(z.string()).default([]),
      readingTime: z.string(),
      coverImage: image(),
      coverAlt: z.string().optional(),
      featured: z.boolean().default(false),
      faqs: z
        .array(
          z.object({
            q: z.string(),
            a: z.string(),
          })
        )
        .default([]),
      conclusion: z
        .object({
          title: z.string(),
          paragraphs: z.array(z.string()),
        })
        .optional(),
    }),
});

export const collections = { paket, blog };
