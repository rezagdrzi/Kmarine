'use client';

import Image from 'next/image';
import { ArrowRight, Phone } from 'lucide-react';
import { useSite } from '@/store/site';
import { Button } from '@/components/ui/button';

export function CTA() {
  const go = useSite((s) => s.go);
  const openRfq = useSite((s) => s.openRfq);

  return (
    <section className="relative isolate overflow-hidden bg-navy-deep py-20 text-white">
      <Image
        src="/images/uploaded/05_container_ship_at_sea.jpg"
        alt="Container ship at sea"
        fill
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/75 to-navy-deep/20" />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="max-w-2xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-amber-brand">
            Urgent breakdown support
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Vessel down? We respond within 30 minutes.
          </h2>
          <p className="mt-4 text-base text-slate-300">
            Send your parts list, part numbers, photos or engine model — our engineers will source,
            price and dispatch the required spares by the fastest route to your next port of call.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              onClick={() => openRfq()}
              className="bg-amber-brand text-navy hover:brightness-95"
            >
              Send urgent request <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              onClick={() => go({ name: 'contact' })}
              className="border-white/30 bg-white/5 text-white hover:bg-white/10"
            >
              <Phone className="mr-1.5 h-4 w-4" /> Call our 24/7 line
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
