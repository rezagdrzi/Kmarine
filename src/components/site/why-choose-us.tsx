'use client';

import Image from 'next/image';
import { ShieldCheck, Award, Globe2, Headphones, Check } from 'lucide-react';
import { useSite } from '@/store/site';
import { SectionHeading } from './section-heading';
import { Button } from '@/components/ui/button';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Reliability you can plan around',
    desc: 'Every shipment is multi-stage quality inspected with certificates of conformity. What we quote is what lands on your gangway — on the schedule we promised.',
  },
  {
    icon: Award,
    title: 'Genuine, OEM & reconditioned',
    desc: 'Genuine parts when the spec demands it, OEM-equivalent for the majority, and factory-reconditioned for exchange items. We declare every line, with full traceability.',
  },
  {
    icon: Globe2,
    title: 'Global sourcing network',
    desc: 'Bonded warehouses in Dubai, Rotterdam, Singapore and Houston, plus an OEM and aftermarket supplier network across 60+ countries. Hard-to-find parts are our speciality.',
  },
  {
    icon: Headphones,
    title: 'Technical support that has been to sea',
    desc: 'Our team are former chief engineers and superintendents. We understand the operational pressure, and we respond within one business hour — 24/7 for breakdowns.',
  },
];

export function WhyChooseUs() {
  const go = useSite((s) => s.go);
  const openRfq = useSite((s) => s.openRfq);

  return (
    <section className="bg-white py-16 md:py-24" id="why-us">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* image side */}
          <div className="relative order-last lg:order-first">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="/images/uploaded/02_marine_engine_closeup.jpg"
                alt="Close-up of a marine diesel engine"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/40 to-transparent" />
            </div>
            {/* floating stat card */}
            <div className="absolute -bottom-6 -right-2 hidden rounded-2xl border border-border bg-white p-5 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-brand/15 text-amber-brand">
                  <ShieldCheck className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-2xl font-extrabold text-navy">100%</p>
                  <p className="text-xs text-muted-foreground">Quality inspected</p>
                </div>
              </div>
            </div>
          </div>

          {/* content side */}
          <div>
            <SectionHeading
              eyebrow="Why choose ABC Marine"
              title="A spare parts partner engineered for uptime"
              description="Shipowners and fleet managers trust us because we combine deep marine engineering know-how with a global logistics network — and the discipline to do exactly what we say."
            />

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {PILLARS.map((p) => (
                <div
                  key={p.title}
                  className="group rounded-xl border border-border bg-slate-50/50 p-5 transition hover:border-amber-brand/40 hover:bg-white hover:shadow-md"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy/10 text-navy transition group-hover:bg-amber-brand/15 group-hover:text-amber-brand">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 text-base font-bold text-navy">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button className="bg-amber-brand text-navy hover:brightness-95" onClick={() => openRfq()}>
                Request a quote
              </Button>
              <Button variant="outline" onClick={() => go({ name: 'about' })}>
                Learn about us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
