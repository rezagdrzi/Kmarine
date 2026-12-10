'use client';

import { Phone, Mail, MapPin, Clock, Send, Ship, MessageCircle } from 'lucide-react';
import type { CatalogData } from '@/lib/types';
import { ContactForm } from './contact-form';
import { Card } from '@/components/ui/card';

export function ContactPage({ catalog }: { catalog: CatalogData | null }) {
  const s = catalog?.settings;

  const cards = [
    { icon: Phone, label: 'Phone', value: s?.phone, href: s?.phone ? `tel:${s.phone.replace(/\s/g, '')}` : null, sub: s?.phone2 || '24/7 urgent line' },
    { icon: Mail, label: 'Email', value: s?.email, href: s?.email ? `mailto:${s.email}` : null, sub: 'Sales & procurement team' },
    { icon: MapPin, label: 'Headquarters', value: s?.address, sub: [s?.city, s?.country].filter(Boolean).join(', ') || undefined, href: null },
    { icon: Clock, label: 'Working hours', value: s?.hours, sub: '24/7 breakdown response', href: null },
  ];

  return (
    <div className="bg-white">
      <section className="relative isolate overflow-hidden bg-navy-deep py-16 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/15 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-amber-brand">
            Get in touch
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Contact ABC Marine</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
            Tell us what you need — a single part, an overhaul kit or a long-term supply contract.
            Our team responds to every enquiry within one business hour.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 lg:grid-cols-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2">
              {cards.map((c) => (
                <Card key={c.label} className="flex flex-col gap-2 p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    {c.label}
                  </p>
                  {c.value ? (
                    c.href ? (
                      <a href={c.href} className="text-sm font-semibold text-navy hover:text-primary">
                        {c.value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-navy">{c.value}</p>
                    )
                  ) : (
                    <p className="text-sm text-slate-400">—</p>
                  )}
                  {c.sub && <p className="text-xs text-slate-500">{c.sub}</p>}
                </Card>
              ))}

              <Card className="bg-gradient-to-br from-navy-deep to-navy-lighter p-5 text-white sm:col-span-2">
                <div className="flex items-center gap-2">
                  <Ship className="h-5 w-5 text-amber-brand" />
                  <p className="text-sm font-semibold">24/7 breakdown response</p>
                </div>
                <p className="mt-2 text-xs text-slate-300">
                  Outside office hours our duty engineer is on call for urgent AOG situations.
                  Reach us directly on WhatsApp or the 24/7 line.
                </p>
                {s?.whatsapp && (
                  <a
                    href={`https://wa.me/${s.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-brand hover:underline"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> WhatsApp {s.whatsapp}
                  </a>
                )}
              </Card>
            </div>

            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* map placeholder */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="relative aspect-[16/6] overflow-hidden rounded-2xl border border-border bg-slate-100">
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-slate-500">
              <MapPin className="h-10 w-10 text-amber-brand" />
              <p className="mt-2 text-sm font-semibold text-slate-700">{s?.siteName}</p>
              <p className="text-xs">
                {[s?.address, s?.city, s?.country].filter(Boolean).join(', ')}
              </p>
            </div>
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.04)_1px,transparent_1px)] [background-size:40px_40px]" />
          </div>
        </div>
      </section>
    </div>
  );
}
