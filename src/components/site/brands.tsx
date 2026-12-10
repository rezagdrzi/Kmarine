'use client';

import type { CatalogData } from '@/lib/types';
import { useSite } from '@/store/site';
import { SectionHeading } from './section-heading';

export function Brands({ catalog }: { catalog: CatalogData | null }) {
  const go = useSite((s) => s.go);
  const brands = catalog?.brands ?? [];

  if (brands.length === 0) return null;

  return (
    <section className="border-y border-border bg-white py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Authorized & OEM-equivalent supply"
          title="Parts for every major marine brand"
          align="center"
        />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10">
          {brands.map((b) => (
            <button
              key={b.id}
              onClick={() => go({ name: 'catalog', brand: b.slug })}
              className="group flex h-20 flex-col items-center justify-center rounded-xl border border-border bg-slate-50/60 px-2 text-center transition-all hover:-translate-y-0.5 hover:border-amber-brand hover:bg-amber-brand/5 hover:shadow-sm"
              title={`Browse ${b.name} parts`}
            >
              <span className="text-sm font-bold tracking-tight text-slate-800 group-hover:text-amber-700">
                {b.name}
              </span>
              {b.country && (
                <span className="mt-0.5 text-[10px] uppercase tracking-wide text-slate-400">
                  {b.country}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
