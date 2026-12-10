import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

// GET /api/products?category=&brand=&q=&featured=&inStock=&page=&pageSize=
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const brand = searchParams.get('brand');
    const q = searchParams.get('q')?.trim();
    const featured = searchParams.get('featured');
    const inStock = searchParams.get('inStock');
    const sort = searchParams.get('sort') || 'order';
    const page = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const pageSize = Math.min(48, Math.max(1, parseInt(searchParams.get('pageSize') || '24')));

    const where: any = {};
    if (category) where.category = { slug: category };
    if (brand) where.brand = { slug: brand };
    if (featured === 'true') where.featured = true;
    if (inStock === 'true') where.inStock = true;
    if (q) {
      where.OR = [
        { name: { contains: q } },
        { sku: { contains: q } },
        { partNumber: { contains: q } },
        { shortDescription: { contains: q } },
        { description: { contains: q } },
        { tags: { contains: q } },
      ];
    }

    const orderBy: any =
      sort === 'name' ? { name: 'asc' } :
      sort === 'rating' ? { rating: 'desc' } :
      sort === 'newest' ? { createdAt: 'desc' } :
      { order: 'asc' };

    const [items, total] = await Promise.all([
      db.product.findMany({
        where,
        orderBy,
        skip: (page - 1) * pageSize,
        take: pageSize,
        include: { category: true, brand: true },
      }),
      db.product.count({ where }),
    ]);

    const data = items.map((p) => ({
      ...p,
      gallery: p.gallery ? safeParse(p.gallery) : [],
      specs: p.specs ? safeParse(p.specs) : [],
      applications: p.applications ? safeParse(p.applications) : [],
      certifications: p.certifications ? safeParse(p.certifications) : [],
      tags: p.tags ? safeParse(p.tags) : [],
    }));

    return NextResponse.json({
      items: data,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    });
  } catch (e: any) {
    console.error('GET /api/products error', e);
    return NextResponse.json({ error: 'Failed to load products' }, { status: 500 });
  }
}

function safeParse(s: string) {
  try { return JSON.parse(s); } catch { return []; }
}
