import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const article = await db.article.findUnique({ where: { slug } });
    if (!article || !article.published)
      return NextResponse.json({ error: 'Not found' }, { status: 404 });

    // related: same category, exclude self, up to 3
    const related = await db.article.findMany({
      where: { category: article.category, published: true, slug: { not: slug } },
      take: 3,
      orderBy: { publishedAt: 'desc' },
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
      },
    });

    const data = {
      ...article,
      tags: article.tags ? safeParse(article.tags) : [],
      related: related.map((r) => ({ ...r, tags: [], featured: false, order: 0, published: true })),
    };
    return NextResponse.json(data);
  } catch (e: any) {
    console.error('GET /api/articles/[slug] error', e);
    return NextResponse.json({ error: 'Failed to load article' }, { status: 500 });
  }
}

function safeParse(s: string) {
  try {
    return JSON.parse(s);
  } catch {
    return [];
  }
}
