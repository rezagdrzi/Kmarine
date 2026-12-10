'use client';

import Image from 'next/image';
import { Star, CheckCircle2, AlertCircle, Package, Bookmark, Eye, GitCompare } from 'lucide-react';
import type { Product } from '@/lib/types';
import { useSite } from '@/store/site';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function ProductCard({ product }: { product: Product }) {
  const go = useSite((s) => s.go);
  const openRfq = useSite((s) => s.openRfq);
  const toggleSaved = useSite((s) => s.toggleSaved);
  const setQuickView = useSite((s) => s.setQuickView);
  const toggleCompare = useSite((s) => s.toggleCompare);
  const isComparing = useSite((s) => s.isComparing(product.slug));
  const isSaved = useSite((s) => s.isSaved(product.id));

  return (
    <Card className="group relative flex flex-col overflow-hidden p-0 transition-all hover:-translate-y-1 hover:shadow-xl">
      <button
        onClick={() => go({ name: 'product', slug: product.slug })}
        className="relative aspect-square w-full overflow-hidden bg-muted/40"
        aria-label={`View ${product.name}`}
      >
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <Package className="h-10 w-10" />
          </div>
        )}
        {product.featured && (
          <Badge className="absolute left-3 top-3 bg-amber-brand text-white hover:bg-amber-brand">
            Featured
          </Badge>
        )}
        <span
          className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
            product.inStock
              ? 'bg-emerald-500/90 text-white'
              : 'bg-amber-brand/90 text-navy'
          }`}
        >
          {product.inStock ? (
            <>
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              In stock
            </>
          ) : (
            <>
              <AlertCircle className="h-3 w-3" />
              On request
            </>
          )}
        </span>
      </button>

      {/* quick view (appears on hover) */}
      <button
        onClick={() => setQuickView(product.slug)}
        aria-label="Quick view"
        className="absolute left-3 top-14 z-10 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full border border-border bg-white/90 text-slate-600 opacity-0 backdrop-blur transition-all hover:border-amber-300 hover:text-amber-brand group-hover:translate-y-0 group-hover:opacity-100 dark:bg-navy/90"
      >
        <Eye className="h-4 w-4" />
      </button>

      {/* save button */}
      <button
        onClick={() => toggleSaved(product)}
        aria-label={isSaved ? 'Remove from RFQ list' : 'Add to RFQ list'}
        className={`absolute right-3 top-14 z-10 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur transition ${
          isSaved
            ? 'border-amber-brand bg-amber-brand text-white'
            : 'border-border bg-white/90 text-slate-500 hover:border-amber-300 hover:text-amber-brand dark:bg-navy/90'
        }`}
      >
        <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
      </button>

      {/* compare button (bottom-center, hover) */}
      <button
        onClick={() => toggleCompare(product.slug)}
        aria-label={isComparing ? 'Remove from compare' : 'Add to compare'}
        className={`absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 translate-y-1 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur transition-all hover:translate-y-0 group-hover:translate-y-0 ${
          isComparing
            ? 'border-amber-brand bg-amber-brand text-white opacity-100'
            : 'border-border bg-white/90 text-slate-600 opacity-0 hover:border-amber-300 hover:text-amber-brand group-hover:opacity-100 dark:bg-navy/90'
        }`}
      >
        <GitCompare className="h-3.5 w-3.5" />
        {isComparing ? 'Comparing' : 'Compare'}
      </button>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="truncate">{product.brand?.name || 'OEM-equivalent'}</span>
          {product.origin && (
            <>
              <span aria-hidden>·</span>
              <span className="truncate">{product.origin}</span>
            </>
          )}
        </div>

        <button
          onClick={() => go({ name: 'product', slug: product.slug })}
          className="line-clamp-2 text-left text-sm font-semibold leading-snug hover:text-primary"
        >
          {product.name}
        </button>

        {product.shortDescription && (
          <p className="line-clamp-2 text-xs text-muted-foreground">{product.shortDescription}</p>
        )}

        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center gap-1 text-xs">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-brand" />
            <span className="font-medium">{product.rating.toFixed(1)}</span>
            <span className="text-muted-foreground">({product.reviewCount})</span>
          </div>
          <span className="text-xs font-medium text-primary">{product.price || 'On Request'}</span>
        </div>

        <div className="mt-1 flex gap-2">
          <Button
            size="sm"
            variant="outline"
            className="h-8 flex-1 text-xs"
            onClick={() => setQuickView(product.slug)}
          >
            Quick view
          </Button>
          <Button
            size="sm"
            className="h-8 flex-1 bg-amber-brand text-navy text-xs hover:brightness-95"
            onClick={() =>
              openRfq({ partName: product.name, partSku: product.sku, productId: product.id })
            }
          >
            Add to RFQ
          </Button>
        </div>
      </div>
    </Card>
  );
}
