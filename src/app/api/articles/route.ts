import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

// GET /api/articles?category=&featured=&limit=
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const limit = searchParams.get('limit')
      ? Math.min(50, parseInt(searchParams.get('limit') || '20'))
      : 50;

    const where: any = { published: true };
    if (category) where.category = category;
    if (featured === 'true') where.featured = true;

    const items = await db.article.findMany({
      where,
      orderBy: { publishedAt: 'desc' },
      take: limit,
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        category: true,
        image: true,
        author: true,
        publishedAt: true,
        readMinutes: true,
        tags: true,
        featured: true,
        order: true,
      },
    });

    const data = items.map((a) => ({
      ...a,
      tags: a.tags ? safeParse(a.tags) : [],
    }));

    const categories = await db.article.findMany({
      where: { published: true },
      distinct: ['category'],
      select: { category: true },
    });

    return NextResponse.json({
      items: data,
      categories: categories.map((c) => c.category),
    });
  } catch (e: any) {
    console.error('GET /api/articles error', e);
    return NextResponse.json({ error: 'Failed to load articles' }, { status: 500 });
  }
}

function safeParse(s: string) {
  try {
    return JSON.parse(s);
  } catch {
    return [];
  }
}
