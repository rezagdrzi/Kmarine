'use client';

import Image from 'next/image';
import { History, ArrowRight, Package } from 'lucide-react';
import { useSite } from '@/store/site';
import { Button } from '@/components/ui/button';

export function RecentlyViewed() {
  const recent = useSite((s) => s.recent);
  const go = useSite((s) => s.go);

  if (recent.length === 0) return null;

  return (
    <section className="border-t border-border bg-white py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-6 flex items-end justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy/10 text-navy">
              <History className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-navy sm:text-2xl">
                Recently viewed
              </h2>
              <p className="text-xs text-muted-foreground">Pick up where you left off</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={() => go({ name: 'catalog' })}>
            All products <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {recent.slice(0, 6).map((p) => (
            <button
              key={p.id}
              onClick={() => go({ name: 'product', slug: p.slug })}
              className="group flex flex-col gap-2 overflow-hidden rounded-xl border border-border bg-white p-2 text-left transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-muted/40">
                {p.image ? (
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 16vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                    <Package className="h-6 w-6" />
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-0.5">
                <p className="line-clamp-2 text-xs font-semibold leading-snug text-foreground">
                  {p.name}
                </p>
                <p className="truncate text-[10px] text-muted-foreground">
                  {p.brand || 'OEM-equivalent'}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
