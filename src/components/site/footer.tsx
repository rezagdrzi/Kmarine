'use client';

import { Anchor, Phone, Mail, MapPin, Linkedin, Facebook, Instagram, Youtube, Ship } from 'lucide-react';
import type { CatalogData } from '@/lib/types';
import { useSite } from '@/store/site';
import { NewsletterSignup } from './newsletter-signup';

export function Footer({ catalog }: { catalog: CatalogData | null }) {
  const go = useSite((s) => s.go);
  const openRfq = useSite((s) => s.openRfq);
  const s = catalog?.settings;
  const cats = (catalog?.categories ?? []).slice(0, 6);
  const services = (catalog?.services ?? []).slice(0, 6);

  return (
    <footer className="mt-auto bg-navy-deep text-slate-300">
      {/* newsletter / CTA strip */}
      <div className="border-b border-white/10 bg-gradient-to-r from-amber-500/15 to-transparent">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 md:flex-row">
          <div>
            <p className="text-lg font-bold text-white">Get spare parts pricing in 30 minutes</p>
            <p className="text-sm text-slate-300">
              Send us your requirement list — we respond fast, around the clock.
            </p>
          </div>
          <button
            onClick={() => openRfq()}
            className="rounded-full bg-amber-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-600"
          >
            Request a quote
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <button onClick={() => go({ name: 'home' })} className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 text-white shadow">
                <Anchor className="h-5 w-5" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-base font-extrabold text-white">
                  ABC<span className="text-amber-brand"> Marine</span>
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">
                  Spare Part Supplier
                </span>
              </span>
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Independent global supplier of genuine, OEM-equivalent and reconditioned marine
              spare parts. Sourcing, inspection and express delivery to any port worldwide since
              2008.
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {s?.phone && (
                <li>
                  <a href={`tel:${s.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 hover:text-amber-brand">
                    <Phone className="h-4 w-4 text-amber-brand" /> {s.phone}
                  </a>
                </li>
              )}
              {s?.email && (
                <li>
                  <a href={`mailto:${s.email}`} className="inline-flex items-center gap-2 hover:text-amber-brand">
                    <Mail className="h-4 w-4 text-amber-brand" /> {s.email}
                  </a>
                </li>
              )}
              {s?.address && (
                <li className="inline-flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-brand" />
                  <span>{[s.address, s.city, s.country].filter(Boolean).join(', ')}</span>
                </li>
              )}
            </ul>
            <div className="mt-5 flex items-center gap-2">
              {s?.linkedin && <Social href={s.linkedin} icon={Linkedin} label="LinkedIn" />}
              {s?.facebook && <Social href={s.facebook} icon={Facebook} label="Facebook" />}
              {s?.instagram && <Social href={s.instagram} icon={Instagram} label="Instagram" />}
              {s?.youtube && <Social href={s.youtube} icon={Youtube} label="YouTube" />}
            </div>

            <div className="mt-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Subscribe to our insights
              </p>
              <NewsletterSignup />
            </div>
          </div>

          <FooterCol title="Categories">
            {cats.map((c) => (
              <FooterLink key={c.id} onClick={() => go({ name: 'catalog', category: c.slug })}>
                {c.name}
              </FooterLink>
            ))}
            <FooterLink onClick={() => go({ name: 'catalog' })}>View all →</FooterLink>
          </FooterCol>

          <FooterCol title="Services">
            {services.map((sv) => (
              <FooterLink key={sv.id} onClick={() => go({ name: 'services' })}>
                {sv.title}
              </FooterLink>
            ))}
            <FooterLink onClick={() => go({ name: 'services' })}>All services →</FooterLink>
          </FooterCol>

          <FooterCol title="Company">
            <FooterLink onClick={() => go({ name: 'home' })}>Home</FooterLink>
            <FooterLink onClick={() => go({ name: 'about' })}>About us</FooterLink>
            <FooterLink onClick={() => go({ name: 'insights' })}>Insights</FooterLink>
            <FooterLink onClick={() => go({ name: 'contact' })}>Contact</FooterLink>
            <FooterLink onClick={() => go({ name: 'requests' })}>My Requests</FooterLink>
            <FooterLink onClick={() => go({ name: 'compare' })}>Compare parts</FooterLink>
            <FooterLink onClick={() => openRfq()}>Request a quote</FooterLink>
            <FooterLink onClick={() => go({ name: 'catalog' })}>Browse catalog</FooterLink>
          </FooterCol>
        </div>
      </div>

      <div className="border-t border-white/10 bg-navy-deep">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} {s?.siteName || 'ABC Marine Spare Part'}. All rights
            reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <Ship className="h-3.5 w-3.5 text-amber-brand" />
            Independent supplier — not affiliated with any OEM. All trademarks belong to their
            respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{title}</p>
      <ul className="space-y-2 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <li>
      <button onClick={onClick} className="text-left text-slate-400 hover:text-amber-brand">
        {children}
      </button>
    </li>
  );
}

function Social({ href, icon: IconC, label }: { href: string; icon: any; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:border-amber-brand hover:bg-amber-brand/15 hover:text-amber-brand"
    >
      <IconC className="h-4 w-4" />
    </a>
  );
}
