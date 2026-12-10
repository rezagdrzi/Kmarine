import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const items = await db.brand.findMany({ orderBy: { name: 'asc' } });
  return NextResponse.json({ items });
}
