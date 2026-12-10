'use client';

import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { fetchProducts } from '@/lib/api';
import type { Product } from '@/lib/types';
import { useSite } from '@/store/site';
import { ProductCard } from './product-card';
import { ProductGridSkeleton } from './product-skeleton';
import { SectionHeading } from './section-heading';
import { Button } from '@/components/ui/button';

export function FeaturedProducts() {
  const go = useSite((s) => s.go);
  const [items, setItems] = useState<Product[] | null>(null);

  useEffect(() => {
    let m = true;
    fetchProducts({ featured: true, pageSize: 8, sort: 'order' })
      .then((r) => m && setItems(r.items))
      .catch(() => m && setItems([]));
    return () => {
      m = false;
    };
  }, []);

  return (
    <section className="bg-white py-16 md:py-24" id="featured">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Hand-picked"
            title="Featured spare parts"
            description="A selection of high-demand marine spare parts ready for immediate dispatch from our bonded warehouse. Genuine, OEM-equivalent and reconditioned options available."
          />
          <Button variant="outline" className="shrink-0" onClick={() => go({ name: 'catalog' })}>
            View all products <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>

        {!items ? (
          <ProductGridSkeleton count={8} />
        ) : items.length === 0 ? (
          <div className="flex h-40 items-center justify-center text-muted-foreground">
            No products available.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
