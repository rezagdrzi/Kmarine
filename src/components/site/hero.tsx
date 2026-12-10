'use client';

import Image from 'next/image';
import {
  Anchor,
  Search,
  Ship,
  Globe2,
  ShieldCheck,
  Truck,
  ArrowRight,
} from 'lucide-react';
import { useSite } from '@/store/site';
import type { CatalogData } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { CountUp } from './count-up';

export function Hero({ catalog }: { catalog: CatalogData | null }) {
  const go = useSite((s) => s.go);
  const openRfq = useSite((s) => s.openRfq);
  const [q, setQ] = useState('');
  const stats = catalog?.stats;

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    go({ name: 'catalog', q });
  };

  return (
    <section className="relative isolate overflow-hidden bg-navy-deep">
      <Image
        src="/images/uploaded/01_cargo_ship_hero.jpg"
        alt="Large cargo ship at sea at dusk"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-55"
      />
      {/* navy scrims for legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-navy-deep/40" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28 lg:py-32">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-brand/40 bg-amber-brand/10 px-3 py-1 text-xs font-medium text-amber-brand">
            <Anchor className="h-3.5 w-3.5" />
            Marine Engine Spare Parts Supplier · Worldwide since 2008
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Marine Spare Parts,
            <span className="block text-amber-brand">Delivered Worldwide.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {catalog?.settings?.tagline ||
              'One partner for genuine, OEM-equivalent and reconditioned marine spare parts. From main engines and pumps to safety equipment and deck hardware — sourced, inspected and shipped to any port.'}
          </p>

          <form
            onSubmit={search}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search part number, brand or description…"
                className="h-12 w-full rounded-full border border-white/15 bg-white/10 pl-12 pr-4 text-sm text-white placeholder:text-slate-400 backdrop-blur focus:border-amber-brand focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-amber-brand/40"
                aria-label="Search spare parts"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="h-12 rounded-full bg-amber-brand text-navy hover:brightness-95"
            >
              Search Parts
            </Button>
          </form>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              onClick={() => go({ name: 'catalog' })}
              className="rounded-full bg-white text-navy hover:bg-slate-100"
            >
              Browse Catalog <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              onClick={() => openRfq()}
              className="rounded-full border-white/30 bg-white/5 text-white hover:bg-white/10"
            >
              Request a Quote
            </Button>
          </div>

          {/* trust badges */}
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { icon: Globe2, label: 'Worldwide delivery', sub: 'To any port' },
              { icon: ShieldCheck, label: 'Genuine & OEM', sub: 'Quality assured' },
              { icon: Ship, label: '24/7 urgent', sub: 'AOG response' },
              { icon: Truck, label: 'Fast dispatch', sub: 'Bonded warehouse' },
            ].map((b) => (
              <div key={b.label} className="flex items-center gap-3 text-slate-200">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-brand/15 text-amber-brand">
                  <b.icon className="h-4 w-4" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-sm font-semibold">{b.label}</span>
                  <span className="text-xs text-slate-400">{b.sub}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        {stats && (
          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur sm:grid-cols-4">
            <Stat value={stats.products} suffix="+" label="Parts in catalog" />
            <Stat value={stats.categories} suffix="" label="Product categories" />
            <Stat value={stats.brands} suffix="+" label="OEM brands" />
            <Stat value={15} suffix="+" label="Years of service" />
          </div>
        )}
      </div>
    </section>
  );
}

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 px-4 py-6 text-center">
      <span className="text-3xl font-extrabold text-white">
        <CountUp value={value} suffix={suffix} />
      </span>
      <span className="text-xs uppercase tracking-wide text-slate-400">{label}</span>
    </div>
  );
}
