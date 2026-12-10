'use client';

import Image from 'next/image';
import { Check, ShieldCheck, Globe2, Users, Award, Anchor, Ship } from 'lucide-react';
import type { CatalogData } from '@/lib/types';
import { useSite } from '@/store/site';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function AboutPage({ catalog }: { catalog: CatalogData | null }) {
  const go = useSite((s) => s.go);
  const openRfq = useSite((s) => s.openRfq);
  const stats = catalog?.stats;

  return (
    <div className="bg-white">
      {/* hero */}
      <section className="relative isolate overflow-hidden bg-navy-deep py-20 text-white">
        <Image
          src="/images/uploaded/05_container_ship_at_sea.jpg"
          alt="Aerial view of a busy shipping port"
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-amber-brand">
              About ABC Marine
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              A partner, not just a supplier
            </h1>
            <p className="mt-4 text-base text-slate-300">
              Since 2008 we have helped shipowners, managers and yards source the right marine
              spare parts — at the right price, at the right time, anywhere in the world.
            </p>
          </div>
        </div>
      </section>

      {/* story */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
                <Image
                  src="/images/uploaded/04_marine_spare_parts.jpg"
                  alt="Marine spare parts warehouse"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-amber-600">
                Our story
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                From a one-room office to a global supply network
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                ABC Marine Spare Part was founded in Dubai in 2008 by a small team of former chief
                engineers and procurement officers who were frustrated by how hard it was to get
                reliable, well-documented spare parts to vessels on time. What started as a
                one-room office near Port Rashid has grown into a global network with bonded
                warehouses in Rotterdam, Singapore and Houston.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Today we supply genuine, OEM-equivalent and reconditioned parts for every major
                engine make and shipboard system. We are proud to remain independent — so we can
                always recommend the right solution for your operational reality, not the one that
                suits a single OEM.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-4">
                <Pill value="2008" label="Founded" />
                <Pill value="60+" label="Countries" />
                <Pill value="1,200+" label="Vessels served" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* values */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-amber-600">
              What we stand for
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Values that guide every shipment
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, t: 'Integrity', d: 'We say what we can deliver, and we deliver what we say. No substituted parts without your explicit approval.' },
              { icon: Globe2, t: 'Reach', d: 'A worldwide network of OEM partners, workshops and bonded warehouses means we get the part to your port — fast.' },
              { icon: Users, t: 'Expertise', d: 'Our team are former chief engineers and superintendents. We understand your operational pressure.' },
              { icon: Award, t: 'Quality', d: 'Multi-stage QC on every shipment, with certificates of conformity and origin supplied as standard.' },
            ].map((v) => (
              <Card key={v.t} className="flex flex-col items-start gap-3 p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="text-base font-bold text-navy">{v.t}</h3>
                <p className="text-sm text-slate-600">{v.d}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* stats band */}
      {stats && (
        <section className="bg-navy-deep py-16 text-white">
          <div className="mx-auto max-w-7xl px-4">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-4">
              <Band value={`${stats.products}+`} label="Parts in catalog" />
              <Band value={`${stats.categories}`} label="Categories" />
              <Band value={`${stats.brands}+`} label="OEM brands" />
              <Band value="15+" label="Years of service" />
            </div>
          </div>
        </section>
      )}

      {/* certifications */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-amber-600">
              Approvals &amp; memberships
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Certified and class-approved
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
              Our parts carry approvals from all major classification societies. We are an
              audited supplier and member of leading maritime industry associations.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
            {['DNV','ABS','LR','BV','CCS','NK'].map((c) => (
              <div key={c} className="flex flex-col items-center justify-center rounded-2xl border border-border bg-slate-50/60 p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                  <Anchor className="h-6 w-6" />
                </span>
                <p className="mt-2 text-sm font-bold text-navy">{c}</p>
                <p className="text-[10px] uppercase tracking-wide text-slate-400">Class society</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* cta */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <Ship className="mx-auto h-10 w-10 text-amber-brand" />
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Let&apos;s keep your fleet moving
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-slate-600">
            Send us your next requirement list and discover why 1,200+ vessels trust ABC Marine
            with their spare parts supply.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button className="bg-amber-brand text-navy hover:brightness-95" onClick={() => openRfq()}>
              Request a quote
            </Button>
            <Button variant="outline" onClick={() => go({ name: 'contact' })}>
              Contact us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function Pill({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-border bg-slate-50/60 p-4 text-center">
      <p className="text-2xl font-extrabold text-navy">{value}</p>
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
    </div>
  );
}

function Band({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 px-4 py-8 text-center">
      <span className="text-4xl font-extrabold text-white">{value}</span>
      <span className="text-xs uppercase tracking-wide text-slate-400">{label}</span>
    </div>
  );
}
