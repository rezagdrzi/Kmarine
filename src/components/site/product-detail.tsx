'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  Star,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  ShieldCheck,
  Truck,
  Clock,
  FileCheck,
  Package,
  ArrowLeft,
  Loader2,
  Bookmark,
  Check,
  Printer,
} from 'lucide-react';
import { fetchProduct } from '@/lib/api';
import type { Product } from '@/lib/types';
import { useSite } from '@/store/site';
import { ProductCard } from './product-card';
import { ZoomableImage } from './zoomable-image';
import { ShareBar } from './share-bar';
import { StickyProductBar } from './sticky-product-bar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from '@/components/ui/tabs';

export function ProductDetail({ slug }: { slug: string }) {
  const go = useSite((s) => s.go);
  const openRfq = useSite((s) => s.openRfq);
  const setSavedOpen = useSite((s) => s.setSavedOpen);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const toggleSaved = useSite((s) => s.toggleSaved);
  const isSaved = useSite((s) => s.isSaved(product?.id || ''));
  const pushRecent = useSite((s) => s.pushRecent);

  useEffect(() => {
    let m = true;
    fetchProduct(slug)
      .then((p) => {
        if (!m) return;
        setProduct(p);
        setLoading(false);
        pushRecent(p);
      })
      .catch(() => {
        if (!m) return;
        setError(true);
        setLoading(false);
      });
    return () => {
      m = false;
    };
  }, [slug, pushRecent]);

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center text-muted-foreground">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading product…
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <p className="mt-2 text-slate-500">
          The product you are looking for may have been moved or is no longer available.
        </p>
        <Button className="mt-6" onClick={() => go({ name: 'catalog' })}>
          Back to catalog
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* breadcrumb */}
        <nav className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
          <button onClick={() => go({ name: 'home' })} className="hover:text-primary">
            Home
          </button>
          <ChevronRight className="h-3 w-3" />
          <button onClick={() => go({ name: 'catalog' })} className="hover:text-primary">
            Products
          </button>
          {product.category && (
            <>
              <ChevronRight className="h-3 w-3" />
              <button
                onClick={() => go({ name: 'catalog', category: product.category!.slug })}
                className="hover:text-primary"
              >
                {product.category.name}
              </button>
            </>
          )}
          <ChevronRight className="h-3 w-3" />
          <span className="truncate text-slate-700">{product.name}</span>
        </nav>

        <Button
          variant="ghost"
          size="sm"
          className="mb-4 -ml-2 text-slate-500"
          onClick={() => go({ name: 'catalog', category: product.category?.slug })}
        >
          <ArrowLeft className="mr-1.5 h-4 w-4" /> Back to {product.category?.name || 'catalog'}
        </Button>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* image */}
          <div className="relative">
            {product.image ? (
              <ZoomableImage src={product.image} alt={product.name} priority />
            ) : (
              <div className="flex aspect-square w-full items-center justify-center rounded-2xl border border-border bg-muted/30 text-muted-foreground">
                <Package className="h-16 w-16" />
              </div>
            )}
            {product.certifications?.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {product.certifications.map((c) => (
                  <Badge key={c} variant="secondary" className="gap-1 py-1.5">
                    <ShieldCheck className="h-3 w-3 text-emerald-600" />
                    {c}
                  </Badge>
                ))}
              </div>
            )}

            {/* share + print */}
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4">
              <ShareBar name={product.name} slug={product.slug} />
              <Button
                variant="outline"
                size="sm"
                className="ml-auto"
                onClick={() => typeof window !== 'undefined' && window.print()}
              >
                <Printer className="mr-1.5 h-4 w-4" /> Print datasheet
              </Button>
            </div>
          </div>

          {/* info */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              {product.brand && <span className="font-medium text-slate-700">{product.brand.name}</span>}
              {product.origin && (
                <>
                  <span>·</span>
                  <span>{product.origin}</span>
                </>
              )}
              <span>·</span>
              <span>SKU: {product.sku}</span>
            </div>

            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              {product.name}
            </h1>

            <div className="mt-2 flex items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1">
                <Star className="h-4 w-4 fill-amber-400 text-amber-brand" />
                <span className="font-semibold text-navy">{product.rating.toFixed(1)}</span>
                <span className="text-slate-500">({product.reviewCount} reviews)</span>
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                  product.inStock
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-rose-100 text-rose-700'
                }`}
              >
                {product.inStock ? <CheckCircle2 className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                {product.inStock ? `In stock (${product.stockQty} available)` : 'Available on order'}
              </span>
            </div>

            {product.shortDescription && (
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {product.shortDescription}
              </p>
            )}

            {/* key facts */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-2">
              {[
                { icon: FileCheck, label: 'Part number', value: product.partNumber },
                { icon: Truck, label: 'Lead time', value: product.leadTime },
                { icon: Package, label: 'Weight', value: product.weight },
                { icon: Clock, label: 'Dimensions', value: product.dimensions },
              ].map((f) => (
                <div key={f.label} className="rounded-xl border border-border bg-slate-50/60 p-3">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                    <f.icon className="h-3.5 w-3.5" /> {f.label}
                  </span>
                  <p className="mt-0.5 text-sm font-semibold text-slate-800">{f.value || '—'}</p>
                </div>
              ))}
            </div>

            {/* price + cta */}
            <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50/60 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-amber-700">Price</p>
                <p className="text-2xl font-extrabold text-navy">{product.price || 'On Request'}</p>
                <p className="text-xs text-slate-500">Volume &amp; fleet discounts available</p>
              </div>
              <div className="flex flex-col gap-2">
                <Button
                  size="lg"
                  className="bg-amber-brand text-navy hover:brightness-95"
                  onClick={() =>
                    openRfq({ partName: product.name, partSku: product.sku, productId: product.id })
                  }
                >
                  Request a quote
                </Button>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => toggleSaved(product)}
                  >
                    {isSaved ? (
                      <>
                        <Check className="mr-1.5 h-4 w-4 text-emerald-500" /> Saved to list
                      </>
                    ) : (
                      <>
                        <Bookmark className="mr-1.5 h-4 w-4" /> Add to RFQ list
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    disabled={!isSaved}
                    onClick={() => setSavedOpen(true)}
                    title="Open RFQ list"
                  >
                    View list
                  </Button>
                </div>
              </div>
            </div>

            {/* trust */}
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <Trust icon={ShieldCheck} label="Quality inspected" />
              <Trust icon={Truck} label="Worldwide dispatch" />
              <Trust icon={Clock} label="48h express option" />
            </div>
          </div>
        </div>

        {/* tabbed info */}
        <div className="mt-12">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-xl border border-border bg-slate-50/60 p-1 sm:w-auto">
              <TabsTrigger value="description" className="data-[state=active]:bg-white data-[state=active]:text-navy data-[state=active]:shadow-sm">
                Description
              </TabsTrigger>
              <TabsTrigger value="specs" className="data-[state=active]:bg-white data-[state=active]:text-navy data-[state=active]:shadow-sm">
                Specifications
              </TabsTrigger>
              <TabsTrigger value="applications" className="data-[state=active]:bg-white data-[state=active]:text-navy data-[state=active]:shadow-sm">
                Applications
              </TabsTrigger>
              <TabsTrigger value="certifications" className="data-[state=active]:bg-white data-[state=active]:text-navy data-[state=active]:shadow-sm">
                Certifications
              </TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-6 rounded-2xl border border-border bg-white p-6">
              <p className="article-body whitespace-pre-line">{product.description}</p>
              {product.tags?.length > 0 && (
                <div className="mt-5 border-t border-border pt-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((t) => (
                      <button
                        key={t}
                        onClick={() => go({ name: 'catalog', q: t })}
                        className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600 hover:bg-amber-brand/15 hover:text-amber-brand dark:bg-slate-800"
                      >
                        #{t}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="specs" className="mt-6 rounded-2xl border border-border bg-white p-6">
              {product.specs?.length > 0 ? (
                <dl className="divide-y divide-border">
                  {product.specs.map((s) => (
                    <div key={s.key} className="grid grid-cols-1 gap-1 py-3 text-sm sm:grid-cols-3">
                      <dt className="text-muted-foreground">{s.key}</dt>
                      <dd className="font-medium text-navy sm:col-span-2">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="text-sm text-slate-500">No specifications listed.</p>
              )}
              <Button
                variant="outline"
                className="mt-4"
                onClick={() =>
                  openRfq({ partName: product.name, partSku: product.sku, productId: product.id })
                }
              >
                Request full datasheet
              </Button>
            </TabsContent>

            <TabsContent value="applications" className="mt-6 rounded-2xl border border-border bg-white p-6">
              {product.applications?.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {product.applications.map((a) => (
                    <Badge key={a} variant="outline" className="border-amber-brand/40 text-sm">
                      {a}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">No specific applications listed.</p>
              )}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: 'Part number', value: product.partNumber },
                  { label: 'Lead time', value: product.leadTime },
                  { label: 'Weight', value: product.weight },
                  { label: 'Dimensions', value: product.dimensions },
                ].map((f) => (
                  <div key={f.label} className="rounded-lg border border-border bg-slate-50/60 p-3 dark:bg-slate-900/40">
                    <p className="text-[11px] uppercase tracking-wide text-slate-400">{f.label}</p>
                    <p className="mt-0.5 text-sm font-semibold text-navy">{f.value || '—'}</p>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="certifications" className="mt-6 rounded-2xl border border-border bg-white p-6">
              {product.certifications?.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {product.certifications.map((c) => (
                    <Badge key={c} variant="secondary" className="gap-1 py-1.5">
                      <ShieldCheck className="h-3 w-3 text-emerald-600" />
                      {c}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">No certifications listed.</p>
              )}
              <p className="mt-4 text-xs text-muted-foreground">
                Certificates of conformity and origin are supplied on request with every shipment.
              </p>
            </TabsContent>
          </Tabs>
        </div>

        {/* related */}
        {product.related && product.related.length > 0 && (
          <div className="mt-14">
            <div className="mb-5 flex items-end justify-between">
              <h2 className="text-xl font-bold text-navy">Related products</h2>
              <Button variant="outline" size="sm" onClick={() => go({ name: 'catalog', category: product.category?.slug })}>
                View all
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {product.related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* sticky quick-action bar (appears on scroll) */}
      <StickyProductBar product={product} />
    </div>
  );
}

function Trust({ icon: IconC, label }: { icon: any; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-xl border border-border bg-slate-50/60 p-3">
      <IconC className="h-5 w-5 text-amber-600" />
      <span className="text-[11px] font-medium text-slate-600">{label}</span>
    </div>
  );
}
