'use client';

import { ArrowRight, Check } from 'lucide-react';
import type { CatalogData } from '@/lib/types';
import { useSite } from '@/store/site';
import { Icon } from './icon';
import { SectionHeading } from './section-heading';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function Services({ catalog }: { catalog: CatalogData | null }) {
  const go = useSite((s) => s.go);
  const openRfq = useSite((s) => s.openRfq);
  const services = catalog?.services ?? [];

  return (
    <section className="relative bg-navy-deep py-16 md:py-24 text-white" id="services">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Capabilities"
          title="End-to-end marine parts supply"
          description="From sourcing and quality control to express worldwide delivery and technical support — we cover the complete spare parts lifecycle so your vessels keep sailing."
          light
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Card
              key={s.id}
              className="group flex flex-col gap-3 border-white/10 bg-white/5 p-6 text-white backdrop-blur transition-all hover:-translate-y-1 hover:border-amber-brand/40 hover:bg-white/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-brand/15 text-amber-brand">
                <Icon name={s.icon} className="h-6 w-6" />
              </span>
              <h3 className="text-lg font-bold">{s.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{s.description}</p>
              {s.features?.length > 0 && (
                <ul className="mt-1 space-y-1.5">
                  {s.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-slate-300">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-brand" />
                      {f}
                    </li>
                  ))}
                </ul>
              )}
              <button
                onClick={() => openRfq()}
                className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-amber-brand hover:gap-2 hover:text-amber-200"
              >
                Get started <ArrowRight className="h-4 w-4 transition-all" />
              </button>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-amber-500/15 to-transparent p-6 sm:flex-row">
          <div className="max-w-xl">
            <h3 className="text-xl font-bold">Need a part urgently?</h3>
            <p className="mt-1 text-sm text-slate-300">
              Send us your requirement list, part numbers or photos — our team responds within 30
              minutes during business hours.
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={() => go({ name: 'contact' })}
              className="bg-amber-brand text-navy hover:brightness-95"
            >
              Contact us
            </Button>
            <Button
              variant="outline"
              onClick={() => openRfq()}
              className="border-white/30 bg-white/5 text-white hover:bg-white/10"
            >
              Request a quote
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
