'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Clock, ArrowRight, Newspaper, Loader2 } from 'lucide-react';
import { fetchArticles } from '@/lib/api';
import type { Article } from '@/lib/types';
import { useSite } from '@/store/site';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function InsightsTeaser() {
  const go = useSite((s) => s.go);
  const [items, setItems] = useState<Article[] | null>(null);

  useEffect(() => {
    let m = true;
    fetchArticles({ limit: 3 })
      .then((r) => m && setItems(r.items.slice(0, 3)))
      .catch(() => m && setItems([]));
    return () => {
      m = false;
    };
  }, []);

  return (
    <section className="bg-sand py-16 md:py-24" id="insights">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-navy">
              <Newspaper className="mr-1 inline h-4 w-4" /> Insights
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Field notes for marine operations
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Practical guidance on maintenance, procurement, compliance and breakdown response —
              written by the engineers and procurement specialists who do this work every day.
            </p>
          </div>
          <Button variant="outline" onClick={() => go({ name: 'insights' })}>
            All insights <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>

        {!items ? (
          <div className="flex h-40 items-center justify-center text-muted-foreground">
            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading insights…
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((a) => (
              <Card
                key={a.id}
                className="group flex cursor-pointer flex-col overflow-hidden p-0 transition-all hover:-translate-y-1 hover:shadow-lg"
                onClick={() => go({ name: 'article', slug: a.slug })}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-navy to-navy-lighter">
                  {a.image && (
                    <Image
                      src={a.image}
                      alt={a.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-navy">
                    {a.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {a.readMinutes} min read
                    </span>
                  </div>
                  <h3 className="line-clamp-2 text-base font-bold leading-snug text-navy">
                    {a.title}
                  </h3>
                  <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                    {a.excerpt}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    Read article <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
