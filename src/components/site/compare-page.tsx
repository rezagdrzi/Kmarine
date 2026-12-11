'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  X,
  Loader2,
  GitCompare,
  ArrowRight,
  Package,
  Check,
  Minus,
} from 'lucide-react';
import { fetchProduct } from '@/lib/api';
import type { Product } from '@/lib/types';
import { useSite } from '@/store/site';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

export function ComparePage() {
  const compare = useSite((s) => s.compare); // slugs
  const toggleCompare = useSite((s) => s.toggleCompare);
  const clearCompare = useSite((s) => s.clearCompare);
  const go = useSite((s) => s.go);
  const openRfq = useSite((s) => s.openRfq);
  const [products, setProducts] = useState<Product[]>([]);
  const [loadedKey, setLoadedKey] = useState<string>('');
  const compareKey = compare.join(',');
  const loading = loadedKey !== compareKey;

  useEffect(() => {
    let m = true;
    Promise.all(compare.map((slug) => fetchProduct(slug).catch(() => null)))
      .then((res) => {
        if (!m) return;
        setProducts(res.filter(Boolean) as Product[]);
        setLoadedKey(compareKey);
      })
      .catch(() => {
        if (!m) return;
        setProducts([]);
        setLoadedKey(compareKey);
      });
    return () => {
      m = false;
    };
  }, [compare, compareKey]);

  // Build a unified spec row set across all products
  const specKeys: string[] = [];
  products.forEach((p) => {
    p.specs?.forEach((s) => {
      if (!specKeys.includes(s.key)) specKeys.push(s.key);
    });
  });
  const rows = [
    { label: 'Brand', get: (p: Product) => p.brand?.name || '—' },
    { label: 'Origin', get: (p: Product) => p.origin || '—' },
    { label: 'SKU', get: (p: Product) => p.sku },
    { label: 'Part number', get: (p: Product) => p.partNumber || '—' },
    { label: 'Price', get: (p: Product) => p.price || 'On Request' },
    { label: 'Stock', get: (p: Product) => (p.inStock ? `${p.stockQty} in stock` : 'On order') },
    { label: 'Rating', get: (p: Product) => `${p.rating.toFixed(1)} (${p.reviewCount})` },
    { label: 'Lead time', get: (p: Product) => p.leadTime || '—' },
    { label: 'Weight', get: (p: Product) => p.weight || '—' },
    { label: 'Dimensions', get: (p: Product) => p.dimensions || '—' },
    ...specKeys.map((k) => ({
      label: k,
      get: (p: Product) => p.specs?.find((s) => s.key === k)?.value || '—',
    })),
    { label: 'Certifications', get: (p: Product) => (p.certifications?.join(', ') || '—') },
  ];

  return (
    <div className="bg-sand">
      {/* header */}
      <div className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy/10 text-navy">
              <GitCompare className="h-6 w-6" />
            </span>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
                Compare parts
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Side-by-side comparison of up to 4 products. Add parts from any catalog card.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        {loading ? (
          <div className="flex h-64 items-center justify-center text-muted-foreground">
            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading comparison…
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-white py-16 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <GitCompare className="h-8 w-8" />
            </span>
            <h2 className="text-lg font-bold text-navy">Nothing to compare yet</h2>
            <p className="max-w-sm text-sm text-muted-foreground">
              Tap the compare icon on any product to add it here. Select 2–4 parts to see their
              specifications side by side.
            </p>
            <Button className="mt-2" onClick={() => go({ name: 'catalog' })}>
              Browse catalog
            </Button>
          </div>
        ) : (
          <>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {products.length} of 4 selected
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => go({ name: 'catalog' })}>
                  Add more
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-error hover:bg-error/10"
                  onClick={clearCompare}
                >
                  Clear all
                </Button>
              </div>
            </div>

            {/* comparison grid */}
            <div className="overflow-x-auto rounded-2xl border border-border bg-white">
              <div
                className="grid min-w-full"
                style={{ gridTemplateColumns: `220px repeat(${products.length}, minmax(240px, 1fr))` }}
              >
                {/* header row: product cards */}
                <div className="border-b border-r border-border bg-sand/60 p-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Product
                </div>
                {products.map((p) => (
                  <div key={p.id} className="relative border-b border-l border-border p-4">
                    <button
                      onClick={() => toggleCompare(p.slug)}
                      className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground hover:bg-error/10 hover:text-error"
                      aria-label="Remove from compare"
                    >
                      <X className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => go({ name: 'product', slug: p.slug })}
                      className="relative mb-3 block aspect-square w-full overflow-hidden rounded-lg bg-muted/40"
                      aria-label={p.name}
                    >
                      {p.image ? (
                        <Image
                          src={p.image}
                          alt={p.name}
                          fill
                          sizes="240px"
                          className="object-cover"
                        />
                      ) : (
                        <Package className="m-auto h-8 w-8 text-muted-foreground" />
                      )}
                    </button>
                    <button
                      onClick={() => go({ name: 'product', slug: p.slug })}
                      className="line-clamp-2 text-left text-sm font-bold leading-snug text-navy hover:text-primary"
                    >
                      {p.name}
                    </button>
                    <div className="mt-2 flex gap-1.5">
                      <Button
                        size="sm"
                        className="h-7 flex-1 bg-gold text-xs text-navy hover:brightness-95"
                        onClick={() =>
                          openRfq({ partName: p.name, partSku: p.sku, productId: p.id })
                        }
                      >
                        Quote
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 flex-1 text-xs"
                        onClick={() => go({ name: 'product', slug: p.slug })}
                      >
                        View
                      </Button>
                    </div>
                  </div>
                ))}

                {/* spec rows */}
                {rows.map((row, i) => (
                  <Row key={row.label} label={row.label} alt={i % 2 === 1}>
                    {products.map((p) => (
                      <div
                        key={p.id}
                        className={`border-l border-border px-4 py-2.5 text-sm text-foreground ${
                          i % 2 === 1 ? 'bg-sand/40' : ''
                        }`}
                      >
                        {row.get(p)}
                      </div>
                    ))}
                  </Row>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Check className="h-3.5 w-3.5 text-success" /> Best for spec parity
              <Minus className="ml-3 h-3.5 w-3.5" /> Indicates a field is not specified
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Row({
  label,
  alt,
  children,
}: {
  label: string;
  alt?: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      <div
        className={`border-r border-border px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground ${
          alt ? 'bg-sand/40' : ''
        }`}
      >
        {label}
      </div>
      {children}
    </>
  );
}
