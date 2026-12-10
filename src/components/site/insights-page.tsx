'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Clock, ArrowRight, ChevronRight, Loader2, Newspaper } from 'lucide-react';
import { fetchArticles } from '@/lib/api';
import type { Article } from '@/lib/types';
import { useSite } from '@/store/site';
import { ProductGridSkeleton } from './product-skeleton';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function InsightsPage({
  initialCategory,
}: {
  initialCategory?: string;
}) {
  const go = useSite((s) => s.go);
  const [category, setCategory] = useState<string | undefined>(initialCategory);
  const [data, setData] = useState<{ items: Article[]; categories: string[] } | null>(null);
  const [loadedKey, setLoadedKey] = useState<string>('__init__');
  const key = `cat:${category || 'all'}`;
  const loading = loadedKey !== key;

  useEffect(() => {
    let m = true;
    const t = setTimeout(() => {
      fetchArticles({ category })
        .then((r) => {
          if (!m) return;
          setData(r);
          setLoadedKey(key);
        })
        .catch(() => {
          if (!m) return;
          setData(null);
          setLoadedKey(key);
        });
    }, 150);
    return () => {
      m = false;
      clearTimeout(t);
    };
  }, [category, key]);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  const items = data?.items ?? [];
  const featured = items.filter((a) => a.featured)[0];
  const rest = featured ? items.filter((a) => a.id !== featured.id) : items;
  const categories = data?.categories ?? [];

  return (
    <div className="bg-white">
      {/* hero */}
      <section className="relative isolate overflow-hidden bg-navy-deep py-16 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/15 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-brand/15 text-amber-brand">
            <Newspaper className="h-6 w-6" />
          </span>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-amber-brand">
            ABC Marine Insights
          </p>
          <h1 className="mt-1 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Field notes for marine operations
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
            Practical guidance on maintenance, procurement, compliance and breakdown response —
            written by our engineers and procurement specialists from the front line.
          </p>
        </div>
      </section>

      {/* category pills */}
      <div className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-2 px-4 py-5">
          <button
            onClick={() => setCategory(undefined)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
              !category
                ? 'bg-navy text-white'
                : 'border border-border text-slate-600 hover:bg-slate-100 dark:text-slate-300'
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                category === c
                  ? 'bg-navy text-white'
                  : 'border border-border text-slate-600 hover:bg-slate-100 dark:text-slate-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12">
        {loading ? (
          <ProductGridSkeleton count={3} />
        ) : items.length === 0 ? (
          <div className="flex h-40 items-center justify-center text-muted-foreground">
            No articles in this category yet.
          </div>
        ) : (
          <>
            {/* featured */}
            {featured && !category && (
              <Card
                className="group mb-8 grid cursor-pointer overflow-hidden p-0 transition-all hover:shadow-xl md:grid-cols-2"
                onClick={() => go({ name: 'article', slug: featured.slug })}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted md:aspect-auto">
                  {featured.image && (
                    <Image
                      src={featured.image}
                      alt={featured.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute left-4 top-4 rounded-full bg-amber-brand px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
                    Featured
                  </span>
                </div>
                <div className="flex flex-col gap-3 p-7">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-amber-600">{featured.category}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {featured.readMinutes} min read
                    </span>
                  </div>
                  <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-navy">
                    {featured.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">{featured.excerpt}</p>
                  {featured.author && (
                    <p className="text-xs text-slate-500">By {featured.author}</p>
                  )}
                  <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Read article <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Card>
            )}

            {/* grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((a) => (
                <Card
                  key={a.id}
                  className="group flex cursor-pointer flex-col overflow-hidden p-0 transition-all hover:-translate-y-1 hover:shadow-lg"
                  onClick={() => go({ name: 'article', slug: a.slug })}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                    {a.image && (
                      <Image
                        src={a.image}
                        alt={a.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-amber-600">{a.category}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {a.readMinutes} min
                      </span>
                    </div>
                    <h3 className="line-clamp-2 text-base font-bold leading-snug text-navy">
                      {a.title}
                    </h3>
                    <p className="line-clamp-3 text-xs leading-relaxed text-slate-600">
                      {a.excerpt}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      Read more <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
