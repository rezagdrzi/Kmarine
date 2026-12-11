'use client';

import Image from 'next/image';
import { Check, Globe2, ShieldCheck, Clock, Package } from 'lucide-react';
import type { CatalogData } from '@/lib/types';
import { useSite } from '@/store/site';
import { Button } from '@/components/ui/button';

export function About({ catalog }: { catalog: CatalogData | null }) {
  const go = useSite((s) => s.go);
  const openRfq = useSite((s) => s.openRfq);

  return (
    <section className="bg-white py-16 md:py-24" id="about">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="/images/brand/about-warehouse.jpg"
                alt="Marine spare parts warehouse interior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 hidden rounded-2xl border border-border bg-white p-5 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy/10 text-navy">
                  <Package className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-2xl font-extrabold text-navy">15,000+</p>
                  <p className="text-xs text-muted-foreground">Line items ready to ship</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-navy">
              About ABC Marine
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              A marine spare parts partner you can trust
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Founded in 2008, ABC Marine Spare Part is an independent supplier of genuine,
              OEM-equivalent and reconditioned spare parts for the global shipping industry.
              Headquartered in Dubai Maritime City with bonded warehouses in Rotterdam, Singapore
              and Houston, we deliver to vessels at any port worldwide — usually within 48 hours.
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Our team of marine engineers and procurement specialists combines decades of hands-on
              sea-going experience with deep supply-chain expertise. We don&apos;t just sell parts —
              we help you select the right solution for your operational and budget requirements.
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                'Genuine, OEM & reconditioned parts',
                'Multi-class certifications (DNV, ABS, LR)',
                '24/7 urgent breakdown response',
                'Worldwide bonded warehouse dispatch',
                'Transparent documentation & traceability',
                'Vendor-managed inventory programs',
              ].map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => go({ name: 'about' })} variant="default">
                Read our story
              </Button>
              <Button variant="outline" onClick={() => openRfq()}>
                Request a quote
              </Button>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t pt-6">
              <Pill icon={Globe2} value="60+" label="Countries served" />
              <Pill icon={ShieldCheck} value="100%" label="Quality inspected" />
              <Pill icon={Clock} value="48h" label="Avg. express dispatch" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pill({
  icon: IconC,
  value,
  label,
}: {
  icon: any;
  value: string;
  label: string;
}) {
  return (
    <div className="flex flex-col items-start gap-1">
      <span className="flex items-center gap-1.5 text-navy">
        <IconC className="h-4 w-4" />
        <span className="text-xl font-extrabold text-navy">{value}</span>
      </span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}
