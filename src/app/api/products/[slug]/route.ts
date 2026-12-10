import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const product = await db.product.findUnique({
      where: { slug },
      include: { category: true, brand: true },
    });
    if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    // related products in same category
    const related = await db.product.findMany({
      where: { categoryId: product.categoryId, id: { not: product.id } },
      take: 4,
      orderBy: { order: 'asc' },
    });

    const data = {
      ...product,
      gallery: product.gallery ? safeParse(product.gallery) : [],
      specs: product.specs ? safeParse(product.specs) : [],
      applications: product.applications ? safeParse(product.applications) : [],
      certifications: product.certifications ? safeParse(product.certifications) : [],
      tags: product.tags ? safeParse(product.tags) : [],
      related: related.map((p) => ({ ...p, specs: [], applications: [], certifications: [], tags: [] })),
    };
    return NextResponse.json(data);
  } catch (e: any) {
    console.error('GET /api/products/[slug] error', e);
    return NextResponse.json({ error: 'Failed to load product' }, { status: 500 });
  }
}

function safeParse(s: string) {
  try { return JSON.parse(s); } catch { return []; }
}
