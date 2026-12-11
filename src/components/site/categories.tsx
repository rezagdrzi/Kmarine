'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import type { CatalogData } from '@/lib/types';
import { useSite } from '@/store/site';
import { Icon } from './icon';
import { SectionHeading } from './section-heading';
import { Card } from '@/components/ui/card';

export function Categories({ catalog }: { catalog: CatalogData | null }) {
  const go = useSite((s) => s.go);
  const cats = (catalog?.categories ?? []).filter((c) => c.featured).slice(0, 8);

  return (
    <section className="bg-sand py-16 md:py-24" id="categories">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Product Range"
            title="Explore our product range"
            description="A comprehensive range of marine spare parts covering every critical system on board — from the main propulsion engine to deck hardware and safety equipment."
          />
          <button
            onClick={() => go({ name: 'catalog' })}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:border-gold hover:text-gold"
          >
            View all categories <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {cats.map((c) => (
            <Card
              key={c.id}
              className="group relative cursor-pointer overflow-hidden p-0 transition-all hover:-translate-y-1 hover:shadow-xl"
              onClick={() => go({ name: 'catalog', category: c.slug })}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-navy to-navy-lighter">
                {c.image ? (
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/35 to-transparent" />
                <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 text-navy shadow">
                  <Icon name={c.icon} className="h-4 w-4" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="text-base font-bold text-white">{c.name}</h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-mist/80">
                    {c.description?.slice(0, 60)}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-gold">
                    Explore <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
