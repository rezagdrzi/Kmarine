'use client';

import Image from 'next/image';
import {
  Star,
  CheckCircle2,
  AlertCircle,
  Package,
  Bookmark,
  Eye,
  GitCompare,
  ArrowRight,
} from 'lucide-react';
import type { Product } from '@/lib/types';
import { useSite } from '@/store/site';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function ProductListRow({ product }: { product: Product }) {
  const go = useSite((s) => s.go);
  const openRfq = useSite((s) => s.openRfq);
  const toggleSaved = useSite((s) => s.toggleSaved);
  const setQuickView = useSite((s) => s.setQuickView);
  const toggleCompare = useSite((s) => s.toggleCompare);
  const isSaved = useSite((s) => s.isSaved(product.id));
  const isComparing = useSite((s) => s.isComparing(product.slug));

  return (
    <Card className="group flex flex-col overflow-hidden p-0 transition-all hover:shadow-lg sm:flex-row">
      {/* image */}
      <button
        onClick={() => go({ name: 'product', slug: product.slug })}
        className="relative aspect-square w-full shrink-0 overflow-hidden bg-muted/40 sm:aspect-auto sm:h-44 sm:w-44"
        aria-label={`View ${product.name}`}
      >
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, 176px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <Package className="h-8 w-8" />
          </div>
        )}
        {product.featured && (
          <Badge className="absolute left-2 top-2 bg-amber-brand text-navy hover:bg-amber-brand">
            Featured
          </Badge>
        )}
      </button>

      {/* info */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="truncate font-medium text-navy">
            {product.brand?.name || 'OEM-equivalent'}
          </span>
          {product.origin && (
            <>
              <span aria-hidden>·</span>
              <span className="truncate">{product.origin}</span>
            </>
          )}
          <span aria-hidden>·</span>
          <span className="font-mono">SKU {product.sku}</span>
        </div>

        <button
          onClick={() => go({ name: 'product', slug: product.slug })}
          className="line-clamp-1 text-left text-base font-bold leading-snug text-navy hover:text-amber-brand"
        >
          {product.name}
        </button>

        {product.shortDescription && (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {product.shortDescription}
          </p>
        )}

        {/* inline spec chips */}
        {product.specs?.length > 0 && (
          <div className="mt-1 hidden flex-wrap gap-1.5 sm:flex">
            {product.specs.slice(0, 3).map((s) => (
              <span
                key={s.key}
                className="rounded-md border border-border bg-slate-50/60 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-900/40"
              >
                <span className="text-slate-400">{s.key}:</span>{' '}
                <span className="font-medium text-navy">{s.value}</span>
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center gap-3 pt-2 text-xs">
          <span
            className={`inline-flex items-center gap-1 font-medium ${
              product.inStock ? 'text-emerald-600' : 'text-amber-brand'
            }`}
          >
            {product.inStock ? (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                In stock ({product.stockQty})
              </>
            ) : (
              <>
                <AlertCircle className="h-3 w-3" /> On request
              </>
            )}
          </span>
          <span className="inline-flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-amber-brand text-amber-brand" />
            <span className="font-medium text-navy">{product.rating.toFixed(1)}</span>
            <span className="text-muted-foreground">({product.reviewCount})</span>
          </span>
        </div>
      </div>

      {/* actions */}
      <div className="flex shrink-0 flex-col gap-2 border-t border-border bg-slate-50/40 p-4 sm:w-52 sm:border-l sm:border-t-0 dark:bg-slate-900/30">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Price</span>
          <span className="text-sm font-bold text-navy">
            {product.price || 'On Request'}
          </span>
        </div>
        <Button
          size="sm"
          className="bg-amber-brand text-navy hover:brightness-95"
          onClick={() =>
            openRfq({ partName: product.name, partSku: product.sku, productId: product.id })
          }
        >
          Add to RFQ
        </Button>
        <div className="flex gap-1.5">
          <Button
            variant="outline"
            size="sm"
            className="h-8 flex-1 text-xs"
            onClick={() => setQuickView(product.slug)}
          >
            <Eye className="mr-1 h-3.5 w-3.5" /> View
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            aria-label={isSaved ? 'Remove from RFQ list' : 'Add to RFQ list'}
            onClick={() => toggleSaved(product)}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-amber-brand text-amber-brand' : ''}`} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className={`h-8 w-8 ${isComparing ? 'border-amber-brand text-amber-brand' : ''}`}
            aria-label={isComparing ? 'Remove from compare' : 'Add to compare'}
            onClick={() => toggleCompare(product.slug)}
          >
            <GitCompare className="h-3.5 w-3.5" />
          </Button>
        </div>
        <button
          onClick={() => go({ name: 'product', slug: product.slug })}
          className="inline-flex items-center justify-center gap-1 text-xs font-semibold text-primary hover:underline"
        >
          Details <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </Card>
  );
}
