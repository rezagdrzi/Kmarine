import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

// GET /api/catalog -> { categories, brands, services, testimonials, settings, stats }
export async function GET() {
  try {
    const [categories, brands, services, testimonials, settings, productCount, categoryCount, brandCount] = await Promise.all([
      db.category.findMany({ orderBy: { order: 'asc' } }),
      db.brand.findMany({ orderBy: { name: 'asc' } }),
      db.service.findMany({ orderBy: { order: 'asc' } }),
      db.testimonial.findMany({ orderBy: { order: 'asc' } }),
      db.settings.findUnique({ where: { id: 'singleton' } }),
      db.product.count(),
      db.category.count(),
      db.brand.count(),
    ]);

    const s = (x: string | null | undefined) => (x ? safeParse(x) : []);

    return NextResponse.json({
      categories: categories.map((c) => ({ ...c })),
      brands: brands.map((b) => ({ ...b })),
      services: services.map((sv) => ({ ...sv, features: s(sv.features) })),
      testimonials: testimonials.map((t) => ({ ...t })),
      settings: settings
        ? {
            ...settings,
            siteName: settings.siteName,
          }
        : null,
      stats: { products: productCount, categories: categoryCount, brands: brandCount },
    });
  } catch (e: any) {
    console.error('GET /api/catalog error', e);
    return NextResponse.json({ error: 'Failed to load catalog' }, { status: 500 });
  }
}

function safeParse(s: string) {
  try { return JSON.parse(s); } catch { return []; }
}
