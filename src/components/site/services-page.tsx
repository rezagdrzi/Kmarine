'use client';

import { ArrowRight, Check, Ship, Globe2, Headphones, ShieldCheck, Boxes, Settings } from 'lucide-react';
import Image from 'next/image';
import type { CatalogData } from '@/lib/types';
import { useSite } from '@/store/site';
import { Icon } from './icon';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function ServicesPage({ catalog }: { catalog: CatalogData | null }) {
  const go = useSite((s) => s.go);
  const openRfq = useSite((s) => s.openRfq);
  const services = catalog?.services ?? [];

  return (
    <div className="bg-white">
      {/* hero */}
      <section className="relative isolate overflow-hidden bg-navy-deep py-20 text-white">
        <Image
          src="/images/uploaded/03_engine_room.jpg"
          alt="Marine engine room"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep via-navy-deep/80 to-navy-deep" />
        <div className="absolute inset-0 bg-gradient-to-r from-amber-brand/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-amber-brand">
            Our capabilities
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Marine spare parts supply, done right
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
            We combine deep marine engineering know-how with a global logistics network to keep
            your fleet operating. From a single critical spare to a full long-term supply contract,
            we have the reach and the rigour to deliver.
          </p>
        </div>
      </section>

      {/* services grid */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {services.map((s, i) => (
              <Card key={s.id} className="flex flex-col gap-4 p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-amber-600">
                      Service {String(i + 1).padStart(2, '0')}
                    </p>
                    <h3 className="text-lg font-bold text-navy">{s.title}</h3>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">{s.description}</p>
                {s.features?.length > 0 && (
                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
                <Button
                  variant="outline"
                  className="mt-auto self-start"
                  onClick={() => openRfq()}
                >
                  Enquire about this service <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* process */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-amber-600">
              How we work
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              A simple, transparent process
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
            {[
              { icon: Headphones, n: '01', t: 'Send your enquiry', d: 'Submit part numbers, photos or an engine model via our RFQ form, email or WhatsApp.' },
              { icon: Globe2, n: '02', t: 'We source & quote', d: 'Our procurement team identifies the right part — genuine, OEM-equivalent or reconditioned — and quotes within the hour.' },
              { icon: ShieldCheck, n: '03', t: 'Quality inspection', d: 'Every part passes through multi-stage QC. Certificates of conformity and origin are supplied.' },
              { icon: Ship, n: '04', t: 'Express delivery', d: 'Air, sea or bonded warehouse dispatch to any port or vessel — with full export documentation.' },
            ].map((step) => (
              <div key={step.n} className="relative rounded-2xl border border-border bg-white p-6">
                <span className="absolute right-4 top-4 text-3xl font-extrabold text-slate-100">
                  {step.n}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                  <step.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-base font-bold text-navy">{step.t}</h3>
                <p className="mt-1 text-sm text-slate-600">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* inventory / VMI */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-amber-600">
                Inventory programs
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Keep critical spares ready, cut procurement overhead
              </h2>
              <p className="mt-4 text-base text-slate-600">
                Our consignment stock and vendor-managed inventory (VMI) programs put critical
                spares on your doorstep — held in our bonded warehouses, ready for immediate
                dispatch, billed only when consumed.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Real-time visibility of your critical spares',
                  'Reduced stockouts and emergency procurement cost',
                  'Consignment billing — pay only when you draw',
                  'Quarterly demand analytics & right-sizing',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-brand" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex gap-3">
                <Button onClick={() => openRfq()}>Set up a VMI program</Button>
                <Button variant="outline" onClick={() => go({ name: 'contact' })}>
                  Talk to an engineer
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Boxes, t: '15,000+', l: 'Line items stocked' },
                { icon: Globe2, t: '4', l: 'Bonded warehouses' },
                { icon: Settings, t: '60+', l: 'Countries served' },
                { icon: Ship, t: '48h', l: 'Avg. express dispatch' },
              ].map((m) => (
                <div key={m.l} className="rounded-2xl border border-border bg-slate-50/60 p-6 text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                    <m.icon className="h-6 w-6" />
                  </span>
                  <p className="mt-3 text-3xl font-extrabold text-navy">{m.t}</p>
                  <p className="text-xs uppercase tracking-wide text-slate-500">{m.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
