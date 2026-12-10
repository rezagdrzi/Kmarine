'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { HelpCircle, MessageCircleQuestion } from 'lucide-react';
import { useSite } from '@/store/site';
import { Button } from '@/components/ui/button';

const FAQS = [
  {
    q: 'Do you supply genuine OEM parts or aftermarket equivalents?',
    a: 'Both. We supply genuine OEM parts when required, plus high-quality OEM-equivalent and factory-reconditioned alternatives for budget-sensitive operators. We always declare what we are quoting — no substitutions without your explicit approval.',
  },
  {
    q: 'How fast can you deliver to my vessel?',
    a: 'From bonded warehouses in Dubai, Rotterdam, Singapore and Houston we routinely dispatch in-stock items within 24–48 hours by air freight. Delivery to the next port of call is typically 2–5 days depending on destination and flight availability.',
  },
  {
    q: 'Can you source parts that are not listed in your catalog?',
    a: 'Yes — our procurement team specialises in hard-to-find items. Send us the part number, engine model, or even a photo, and we will source it through our global network of OEMs, workshops and authorised distributors.',
  },
  {
    q: 'Which classification society approvals do your parts carry?',
    a: 'Our parts carry approvals from all major societies including DNV, ABS, LR, BV, CCS and NK. Certificates of conformity and origin are supplied on request with every shipment.',
  },
  {
    q: 'How do I request a quote and how quickly will I get a response?',
    a: 'Use the "Request a Quote" button anywhere on the site, send an email, or message us on WhatsApp. During business hours (and for urgent breakdowns, 24/7) we respond within one hour with pricing and lead time.',
  },
  {
    q: 'Do you offer vendor-managed inventory (VMI) for fleets?',
    a: 'Yes. We hold critical spares on consignment in our warehouses, billed only when you draw, with real-time stock visibility and quarterly demand analytics to right-size your inventory.',
  },
  {
    q: 'What documentation comes with each shipment?',
    a: 'Every shipment includes packing list, commercial invoice, certificate of conformity, certificate of origin (on request), material test reports where applicable, and pre-shipment photos. Dangerous goods are packed and labelled to IATA/IMDG rules.',
  },
  {
    q: 'Which payment methods do you accept?',
    a: 'We accept bank transfer (SWIFT), letters of credit for larger orders, and corporate credit terms for established customers. Terms are agreed per order based on customer profile and order value.',
  },
];

export function Faq() {
  const openRfq = useSite((s) => s.openRfq);
  const go = useSite((s) => s.go);

  return (
    <section className="bg-white py-16 md:py-24" id="faq">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-10 lg:grid-cols-[360px_1fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
              <MessageCircleQuestion className="h-6 w-6" />
            </span>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-amber-600">
              Frequently asked
            </p>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Questions, answered
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Everything you need to know about sourcing marine spare parts with ABC Marine.
              Can&apos;t find your answer? Our team is one message away.
            </p>
            <div className="mt-6 flex flex-col gap-2">
              <Button onClick={() => openRfq()} className="bg-amber-brand text-navy hover:brightness-95">
                <HelpCircle className="mr-1.5 h-4 w-4" /> Ask a question
              </Button>
              <Button variant="outline" onClick={() => go({ name: 'contact' })}>
                Contact us
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-slate-50/40 p-2">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-b border-border/60 px-4 last:border-0"
                >
                  <AccordionTrigger className="text-left text-base font-semibold text-navy hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-slate-600">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
