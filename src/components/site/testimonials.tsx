'use client';

import { Star, Quote } from 'lucide-react';
import type { CatalogData } from '@/lib/types';
import { useSite } from '@/store/site';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function Testimonials({ catalog }: { catalog: CatalogData | null }) {
  const go = useSite((s) => s.go);
  const items = catalog?.testimonials ?? [];

  if (items.length === 0) return null;

  return (
    <section className="bg-slate-50 py-16 md:py-24" id="testimonials">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-amber-600">
            Customer voices
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Trusted by fleet owners &amp; managers
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            We measure our success by the uptime of our customers&apos; vessels. Here is what they
            say about working with ABC Marine.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-2">
          {items.map((t) => (
            <Card key={t.id} className="relative flex flex-col gap-4 p-6">
              <Quote className="absolute right-4 top-4 h-10 w-10 text-amber-100" />
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < t.rating ? 'fill-amber-400 text-amber-brand' : 'text-slate-300'
                    }`}
                  />
                ))}
              </div>
              <p className="relative text-sm leading-relaxed text-slate-700">
                &ldquo;{t.content}&rdquo;
              </p>
              <div className="mt-auto flex items-center gap-3 border-t pt-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-navy-lighter to-slate-900 text-sm font-bold text-white">
                  {t.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy">{t.name}</p>
                  <p className="text-xs text-slate-500">
                    {t.role}
                    {t.company ? `, ${t.company}` : ''}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button variant="outline" onClick={() => go({ name: 'about' })}>
            Read more customer stories
          </Button>
        </div>
      </div>
    </section>
  );
}
