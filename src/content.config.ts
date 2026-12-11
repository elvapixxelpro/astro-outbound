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
      author: z.string().default('Tim Redaksi Wisata dan Gathering'),
      authorRole: z.string().default('Tim Konten & Riset Outbound Malang'),
      reviewedBy: z.string().default('Fasilitator Outbound dan Praktisi Kegiatan Alam Terbuka'),
      authorBio: z
        .string()
        .default(
          'Tim Redaksi Wisata dan Gathering Outbound Malang menyusun panduan kegiatan luar ruang berbasis riset data pariwisata dan pengalaman lapangan bersama fasilitator bersertifikasi BNSP.'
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
    }),
});

export const collections = { paket, blog };
