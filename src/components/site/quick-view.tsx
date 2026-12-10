'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  X,
  Star,
  CheckCircle2,
  AlertCircle,
  Package,
  Loader2,
  Bookmark,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { fetchProduct } from '@/lib/api';
import type { Product } from '@/lib/types';
import { useSite } from '@/store/site';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export function QuickView() {
  const slug = useSite((s) => s.quickViewSlug);
  const setQuickView = useSite((s) => s.setQuickView);
  const go = useSite((s) => s.go);
  const openRfq = useSite((s) => s.openRfq);
  const toggleSaved = useSite((s) => s.toggleSaved);
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState(false);
  // derived loading: true when we don't have a product matching the current slug
  const loading = !product || (!!slug && product.slug !== slug);

  useEffect(() => {
    if (!slug) return;
    let m = true;
    fetchProduct(slug)
      .then((p) => {
        if (!m) return;
        setProduct(p);
        setError(false);
      })
      .catch(() => {
        if (!m) return;
        setError(true);
      });
    return () => {
      m = false;
    };
  }, [slug]);

  const isSaved = useSite((s) => (product ? s.isSaved(product.id) : false));

  const close = () => setQuickView(null);

  const goToDetail = () => {
    if (!product) return;
    const s = product.slug;
    close();
    go({ name: 'product', slug: s });
  };

  return (
    <Dialog open={!!slug} onOpenChange={(o) => !o && close()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto p-0 sm:max-w-[760px]">
        <DialogTitle className="sr-only">Quick view</DialogTitle>
        <button
          onClick={close}
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-500 backdrop-blur transition hover:bg-slate-100 dark:bg-navy/80"
          aria-label="Close quick view"
        >
          <X className="h-4 w-4" />
        </button>

        {loading || !product ? (
          <div className="flex h-96 items-center justify-center text-muted-foreground">
            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading product…
          </div>
        ) : (
          <div className="grid gap-0 sm:grid-cols-2">
            {/* image */}
            <div className="relative aspect-square w-full overflow-hidden bg-muted/40">
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 380px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                  <Package className="h-12 w-12" />
                </div>
              )}
              <span
                className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                  product.inStock
                    ? 'bg-emerald-500 text-white'
                    : 'bg-rose-500 text-white'
                }`}
              >
                {product.inStock ? <CheckCircle2 className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                {product.inStock ? `In stock (${product.stockQty})` : 'On order'}
              </span>
            </div>

            {/* info */}
            <div className="flex flex-col gap-3 p-5">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="font-medium text-slate-700">
                  {product.brand?.name || 'OEM-equivalent'}
                </span>
                {product.origin && (
                  <>
                    <span>·</span>
                    <span>{product.origin}</span>
                  </>
                )}
                <span>·</span>
                <span>SKU {product.sku}</span>
              </div>

              <h2 className="text-lg font-bold leading-snug text-navy">
                {product.name}
              </h2>

              <div className="flex items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-brand" />
                  <span className="font-semibold">{product.rating.toFixed(1)}</span>
                  <span className="text-muted-foreground">({product.reviewCount})</span>
                </span>
                <span className="font-semibold text-primary">
                  {product.price || 'On Request'}
                </span>
              </div>

              {product.shortDescription && (
                <p className="line-clamp-3 text-xs leading-relaxed text-slate-600">
                  {product.shortDescription}
                </p>
              )}

              {product.specs?.length > 0 && (
                <div className="rounded-lg border border-border bg-slate-50/60 p-3 dark:bg-navy/40">
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    Key specs
                  </p>
                  <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
                    {product.specs.slice(0, 4).map((s) => (
                      <div key={s.key} className="flex flex-col">
                        <dt className="text-slate-500">{s.key}</dt>
                        <dd className="font-medium text-navy">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {product.certifications?.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {product.certifications.map((c) => (
                    <Badge key={c} variant="secondary" className="gap-1 text-[10px]">
                      <ShieldCheck className="h-2.5 w-2.5 text-emerald-600" />
                      {c}
                    </Badge>
                  ))}
                </div>
              )}

              <Separator className="my-1" />

              <div className="grid grid-cols-2 gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => toggleSaved(product)}
                >
                  <Bookmark className={`mr-1.5 h-3.5 w-3.5 ${isSaved ? 'fill-amber-400 text-amber-brand' : ''}`} />
                  {isSaved ? 'Saved' : 'Save'}
                </Button>
                <Button
                  size="sm"
                  className="bg-amber-brand text-navy hover:brightness-95"
                  onClick={() =>
                    openRfq({
                      partName: product.name,
                      partSku: product.sku,
                      productId: product.id,
                    })
                  }
                >
                  Request quote
                </Button>
              </div>

              <button
                onClick={goToDetail}
                className="mt-1 inline-flex items-center justify-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                View full details <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
