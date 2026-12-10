'use client';

import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useSite } from '@/store/site';
import { fetchCatalog } from '@/lib/api';
import type { CatalogData } from '@/lib/types';
import { Header } from '@/components/site/header';
import { Footer } from '@/components/site/footer';
import { Home } from '@/components/site/home';
import { Catalog } from '@/components/site/catalog';
import { ProductDetail } from '@/components/site/product-detail';
import { ServicesPage } from '@/components/site/services-page';
import { AboutPage } from '@/components/site/about-page';
import { ContactPage } from '@/components/site/contact-page';
import { InsightsPage } from '@/components/site/insights-page';
import { ArticlePage } from '@/components/site/article-page';
import { ComparePage } from '@/components/site/compare-page';
import { RfqModal } from '@/components/site/rfq-modal';
import { SavedDrawer } from '@/components/site/saved-drawer';
import { CommandPalette } from '@/components/site/command-palette';
import { QuickView } from '@/components/site/quick-view';
import { BackToTop } from '@/components/site/back-to-top';
import { MyRequests } from '@/components/site/my-requests';

export default function Page() {
  const view = useSite((s) => s.view);
  const [catalog, setCatalog] = useState<CatalogData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let m = true;
    fetchCatalog()
      .then((c) => m && (setCatalog(c), setLoading(false)))
      .catch(() => m && (setCatalog(null), setLoading(false)));
    return () => {
      m = false;
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header catalog={catalog} />

      <main className="flex-1">
        {loading ? (
          <div className="flex h-[60vh] items-center justify-center text-muted-foreground">
            <div className="flex flex-col items-center gap-3">
              <span className="h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-amber-500" />
              <span className="text-sm">Loading catalog…</span>
            </div>
          </div>
        ) : view.name === 'home' ? (
          <Home catalog={catalog} />
        ) : view.name === 'catalog' ? (
          <Catalog
            key={`${view.category || ''}-${view.brand || ''}-${view.q || ''}`}
            catalog={catalog}
            initial={{ category: view.category, brand: view.brand, q: view.q }}
          />
        ) : view.name === 'product' ? (
          <ProductDetail key={view.slug} slug={view.slug} />
        ) : view.name === 'services' ? (
          <ServicesPage catalog={catalog} />
        ) : view.name === 'about' ? (
          <AboutPage catalog={catalog} />
        ) : view.name === 'contact' ? (
          <ContactPage catalog={catalog} />
        ) : view.name === 'requests' ? (
          <MyRequests />
        ) : view.name === 'insights' ? (
          <InsightsPage initialCategory={view.category} />
        ) : view.name === 'article' ? (
          <ArticlePage key={view.slug} slug={view.slug} />
        ) : view.name === 'compare' ? (
          <ComparePage />
        ) : null}
      </main>

      <Footer catalog={catalog} />

      <RfqModal />
      <SavedDrawer />
      <CommandPalette />
      <QuickView />
      <BackToTop />

      {/* floating WhatsApp */}
      {catalog?.settings?.whatsapp && (
        <a
          href={`https://wa.me/${catalog.settings.whatsapp.replace(/[^0-9]/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg transition hover:scale-110 hover:bg-emerald-600"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
      )}
    </div>
  );
}
