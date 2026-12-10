'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Bookmark, Check, Package } from 'lucide-react';
import type { Product } from '@/lib/types';
import { useSite } from '@/store/site';
import { Button } from '@/components/ui/button';

/**
 * Sticky bottom action bar shown on the product detail page once the user
 * scrolls past the main CTA. Keeps price + stock + Add to RFQ always reachable.
 */
export function StickyProductBar({ product }: { product: Product }) {
  const openRfq = useSite((s) => s.openRfq);
  const toggleSaved = useSite((s) => s.toggleSaved);
  const isSaved = useSite((s) => s.isSaved(product.id));
  const go = useSite((s) => s.go);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // show after the primary CTA scrolls out of view
      setShow(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 animate-[viewFade_0.2s_ease-out] border-t border-border bg-white/95 shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.18)] backdrop-blur dark:bg-navy/95 print:hidden"
      role="region"
      aria-label="Product quick actions"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5">
        <button
          onClick={() => go({ name: 'product', slug: product.slug })}
          className="relative hidden h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-border bg-muted/40 sm:block"
          aria-label={product.name}
        >
          {product.image ? (
            <Image src={product.image} alt={product.name} fill sizes="44px" className="object-cover" />
          ) : (
            <Package className="m-auto h-5 w-5 text-muted-foreground" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <p className="line-clamp-1 text-sm font-semibold text-navy">{product.name}</p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="font-mono">SKU {product.sku}</span>
            <span aria-hidden>·</span>
            <span className={product.inStock ? 'text-emerald-600' : 'text-amber-brand'}>
              {product.inStock ? `In stock (${product.stockQty})` : 'On request'}
            </span>
          </div>
        </div>

        <div className="hidden shrink-0 items-center gap-1 md:flex">
          <span className="text-xs text-muted-foreground">Price</span>
          <span className="text-sm font-bold text-navy">{product.price || 'On Request'}</span>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="shrink-0"
          onClick={() => toggleSaved(product)}
          aria-label={isSaved ? 'Remove from RFQ list' : 'Add to RFQ list'}
        >
          {isSaved ? (
            <>
              <Check className="mr-1.5 h-4 w-4 text-emerald-500" /> Saved
            </>
          ) : (
            <>
              <Bookmark className="mr-1.5 h-4 w-4" /> Save
            </>
          )}
        </Button>
        <Button
          size="sm"
          className="shrink-0 bg-amber-brand text-navy hover:brightness-95"
          onClick={() =>
            openRfq({ partName: product.name, partSku: product.sku, productId: product.id })
          }
        >
          Add to RFQ
        </Button>
      </div>
    </div>
  );
}
