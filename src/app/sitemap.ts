import type { MetadataRoute } from 'next';
import { db } from '@/lib/db';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.abcmarine.example';
  const now = new Date();

  const root: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1,
    },
  ];

  // Product slugs (client-side handled, but listed for discoverability)
  let productEntries: MetadataRoute.Sitemap = [];
  try {
    const products = await db.product.findMany({
      select: { slug: true, updatedAt: true },
      orderBy: { updatedAt: 'desc' },
    });
    const categories = await db.category.findMany({ select: { slug: true } });
    productEntries = [
      ...products.map((p) => ({
        url: `${base}/?p=${p.slug}`,
        lastModified: p.updatedAt,
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      })),
      ...categories.map((c) => ({
        url: `${base}/?c=${c.slug}`,
        lastModified: now,
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      })),
    ];
  } catch {
    // db unavailable at build — skip
  }

  return [...root, ...productEntries];
}
