'use client';

import { Phone, Mail, MapPin, Clock, Ship, Send } from 'lucide-react';
import type { CatalogData } from '@/lib/types';
import { useSite } from '@/store/site';
import { ContactForm } from './contact-form';

export function Contact({ catalog }: { catalog: CatalogData | null }) {
  const s = catalog?.settings;
  const openRfq = useSite((st) => st.openRfq);

  const cards = [
    { icon: Phone, label: 'Phone', value: s?.phone, href: s?.phone ? `tel:${s.phone.replace(/\s/g, '')}` : null, sub: s?.phone2 },
    { icon: Mail, label: 'Email', value: s?.email, href: s?.email ? `mailto:${s.email}` : null, sub: 'Sales & procurement team' },
    { icon: MapPin, label: 'Headquarters', value: s?.address, sub: [s?.city, s?.country].filter(Boolean).join(', ') || undefined, href: null },
    { icon: Clock, label: 'Working hours', value: s?.hours, sub: '24/7 urgent breakdown line', href: null },
  ];

  return (
    <section className="bg-slate-50 py-16 md:py-24" id="contact">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-amber-600">
            Get in touch
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Contact ABC Marine
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            Tell us what you need — a single part, an overhaul kit or a long-term supply contract.
            Our team responds to every enquiry within one business hour.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2">
            {cards.map((c) => (
              <div
                key={c.label}
                className="flex flex-col gap-2 rounded-2xl border border-border bg-white p-5 transition-shadow hover:shadow-md"
              >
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
              </div>
            ))}

            <div className="rounded-2xl border border-border bg-gradient-to-br from-navy-deep to-navy-lighter p-5 text-white sm:col-span-2">
              <div className="flex items-center gap-2">
                <Ship className="h-5 w-5 text-amber-brand" />
                <p className="text-sm font-semibold">24/7 breakdown response</p>
              </div>
              <p className="mt-2 text-xs text-slate-300">
                Outside office hours, our duty engineer is on call for urgent AOG situations.
              </p>
              {s?.whatsapp && (
                <a
                  href={`https://wa.me/${s.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-brand hover:underline"
                >
                  <Send className="h-3.5 w-3.5" /> WhatsApp {s.whatsapp}
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-3">
            <ContactForm
              onSubmit={() => openRfq()}
              compact
            />
          </div>
        </div>
      </div>
    </section>
  );
}
