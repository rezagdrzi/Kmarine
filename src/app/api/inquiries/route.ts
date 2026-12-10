import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = (body.name || '').toString().trim();
    const email = (body.email || '').toString().trim().toLowerCase();
    const phone = (body.phone || '').toString().trim();
    const company = (body.company || '').toString().trim();
    const vessel = (body.vessel || '').toString().trim();
    const port = (body.port || '').toString().trim();
    const message = (body.message || '').toString().trim();
    const productId = (body.productId || undefined)?.toString() || undefined;
    const partNumber = (body.partNumber || '').toString().trim() || null;
    const quantity = body.quantity ? parseInt(body.quantity, 10) : null;

    if (!name) return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    if (!message) return NextResponse.json({ error: 'Message is required' }, { status: 400 });

    const inquiry = await db.inquiry.create({
      data: {
        name, email, phone, company, vessel, port, message,
        productId: productId || null,
        partNumber, quantity,
      },
    });

    return NextResponse.json({ ok: true, id: inquiry.id });
  } catch (e: any) {
    console.error('POST /api/inquiries error', e);
    return NextResponse.json({ error: 'Failed to submit inquiry' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const items = await db.inquiry.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,
      include: { product: { select: { name: true, sku: true, slug: true } } },
    });
    return NextResponse.json({ items });
  } catch (e: any) {
    console.error('GET /api/inquiries error', e);
    return NextResponse.json({ error: 'Failed to load inquiries' }, { status: 500 });
  }
}
