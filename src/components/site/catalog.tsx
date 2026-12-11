'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import {
  Search,
  SlidersHorizontal,
  X,
  Package,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
} from 'lucide-react';
import { fetchProducts } from '@/lib/api';
import type { CatalogData, Product, ProductsResponse } from '@/lib/types';
import { useSite } from '@/store/site';
import { ProductCard } from './product-card';
import { ProductListRow } from './product-list-row';
import { ProductGridSkeleton } from './product-skeleton';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Icon } from './icon';
import { LayoutGrid, List } from 'lucide-react';

export function Catalog({
  catalog,
  initial,
}: {
  catalog: CatalogData | null;
  initial?: { category?: string; brand?: string; q?: string };
}) {
  const go = useSite((s) => s.go);
  const cats = catalog?.categories ?? [];
  const brands = catalog?.brands ?? [];

  const [category, setCategory] = useState<string | undefined>(initial?.category);
  const [brand, setBrand] = useState<string | undefined>(initial?.brand);
  const [q, setQ] = useState<string | undefined>(initial?.q);
  const [sort, setSort] = useState<string>('order');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(12);
  const [data, setData] = useState<ProductsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [brandExpanded, setBrandExpanded] = useState<boolean>(!!initial?.brand);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('abc-catalog-view') as 'grid' | 'list') || 'grid';
    }
    return 'grid';
  });

  const toggleView = (mode: 'grid' | 'list') => {
    setViewMode(mode);
    if (typeof window !== 'undefined') localStorage.setItem('abc-catalog-view', mode);
  };

  useEffect(() => {
    let m = true;
    const t = setTimeout(() => {
      setLoading(true);
      fetchProducts({ category, brand, q, sort, inStock: inStockOnly, page, pageSize })
        .then((r) => {
          if (!m) return;
          setData(r);
          setLoading(false);
        })
        .catch(() => {
          if (!m) return;
          setData(null);
          setLoading(false);
        });
    }, 200);
    return () => {
      m = false;
      clearTimeout(t);
    };
  }, [category, brand, q, sort, inStockOnly, page, pageSize]);

  const activeCat = cats.find((c) => c.slug === category);

  const reset = () => {
    setCategory(undefined);
    setBrand(undefined);
    setQ(undefined);
    setInStockOnly(false);
    setPage(1);
  };

  const hasFilters = category || brand || q || inStockOnly;

  return (
    <div className="bg-sand">
      {/* page header */}
      <div className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <nav className="mb-3 flex items-center gap-1.5 text-xs text-muted-foreground">
            <button onClick={() => go({ name: 'home' })} className="hover:text-primary">
              Home
            </button>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground">Products</span>
            {activeCat && (
              <>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground">{activeCat.name}</span>
              </>
            )}
          </nav>
          <h1 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            {activeCat ? activeCat.name : q ? `Search: “${q}”` : 'Marine spare parts catalog'}
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            {activeCat?.description ||
              'Browse our full range of genuine, OEM-equivalent and reconditioned marine spare parts. Use the filters to narrow by category, brand or availability.'}
          </p>

          {/* search + sort bar */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={q ?? ''}
                onChange={(e) => {
                  setQ(e.target.value || undefined);
                  setPage(1);
                }}
                placeholder="Search part name, SKU, brand…"
                className="pl-9"
              />
              {q && (
                <button
                  onClick={() => setQ(undefined)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-mist"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                className="lg:hidden"
                onClick={() => setShowFilters((v) => !v)}
              >
                <SlidersHorizontal className="mr-1.5 h-4 w-4" /> Filters
              </Button>
              <Select value={sort} onValueChange={(v) => setSort(v)}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="order">Recommended</SelectItem>
                  <SelectItem value="name">Name (A-Z)</SelectItem>
                  <SelectItem value="rating">Top rated</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                </SelectContent>
              </Select>
              {/* grid / list view toggle */}
              <div className="hidden items-center rounded-md border border-border bg-white p-0.5 sm:flex">
                <button
                  onClick={() => toggleView('grid')}
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                  className={`flex h-8 w-8 items-center justify-center rounded transition ${
                    viewMode === 'grid'
                      ? 'bg-navy text-white'
                      : 'text-muted-foreground hover:bg-mist'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => toggleView('list')}
                  aria-label="List view"
                  aria-pressed={viewMode === 'list'}
                  className={`flex h-8 w-8 items-center justify-center rounded transition ${
                    viewMode === 'list'
                      ? 'bg-navy text-white'
                      : 'text-muted-foreground hover:bg-mist'
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
          {/* sidebar filters */}
          <aside className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
            <div className="sidebar-scroll sticky top-32 max-h-none space-y-6 rounded-2xl border border-border bg-white p-5 lg:max-h-[calc(100dvh-9.5rem)] lg:overflow-y-auto lg:overscroll-contain">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-navy">Filters</p>
                {hasFilters && (
                  <button onClick={reset} className="text-xs text-primary hover:underline">
                    Reset
                  </button>
                )}
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Categories
                </p>
                <div className="space-y-1">
                  <FilterRow
                    active={!category}
                    onClick={() => {
                      setCategory(undefined);
                      setPage(1);
                    }}
                    label="All categories"
                  />
                  {cats.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        setCategory(c.slug);
                        setPage(1);
                      }}
                      className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-sm transition hover:bg-accent ${
                        category === c.slug ? 'bg-primary/10 font-medium text-primary' : 'text-muted-foreground'
                      }`}
                    >
                      <Icon name={c.icon} className="h-4 w-4 shrink-0" />
                      <span className="min-w-0 flex-1 truncate">{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-border pt-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Brands
                </p>
                {/* All brands trigger — toggles the brand list open/closed */}
                <button
                  type="button"
                  onClick={() => setBrandExpanded((v) => !v)}
                  aria-expanded={brandExpanded}
                  aria-controls="catalog-brand-list"
                  className={`flex w-full items-center justify-between rounded-md px-2 py-2 text-left text-sm transition hover:bg-accent ${
                    !brand ? 'bg-primary/10 font-medium text-primary' : 'text-muted-foreground'
                  }`}
                >
                  <span>All brands</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 ease-out ${
                      brandExpanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden
                  />
                </button>
                {/* Collapsible brand list — smooth grid-rows transition */}
                <div
                  id="catalog-brand-list"
                  className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    brandExpanded ? 'mt-1 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="sidebar-scroll max-h-64 space-y-0.5 overflow-y-auto pr-1">
                      {brands.map((b) => {
                        const active = brand === b.slug;
                        return (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => {
                              setBrand(active ? undefined : b.slug);
                              setPage(1);
                            }}
                            aria-pressed={active}
                            className={`flex w-full items-center rounded-md px-2 py-2 text-left text-sm transition hover:bg-accent ${
                              active
                                ? 'bg-primary/10 font-medium text-primary'
                                : 'text-muted-foreground'
                            }`}
                          >
                            <span className="min-w-0 flex-1 truncate">{b.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-5">
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="inStock"
                    checked={inStockOnly}
                    onCheckedChange={(v) => {
                      setInStockOnly(v === true);
                      setPage(1);
                    }}
                  />
                  <Label htmlFor="inStock" className="text-sm text-foreground">
                    In stock only
                  </Label>
                </div>
              </div>
            </div>
          </aside>

          {/* results */}
          <div>
            {/* active filter chips */}
            {hasFilters && (
              <div className="mb-4 flex flex-wrap items-center gap-2">
                {activeCat && (
                  <Chip onClear={() => setCategory(undefined)}>{activeCat.name}</Chip>
                )}
                {brand && (
                  <Chip onClear={() => setBrand(undefined)}>
                    {brands.find((b) => b.slug === brand)?.name || brand}
                  </Chip>
                )}
                {q && <Chip onClear={() => setQ(undefined)}>“{q}”</Chip>}
                {inStockOnly && (
                  <Chip onClear={() => setInStockOnly(false)}>In stock</Chip>
                )}
                <button onClick={reset} className="text-xs text-primary hover:underline">
                  Clear all
                </button>
              </div>
            )}

            <div className="mb-4 flex items-center justify-between text-sm text-muted-foreground">
              <span>
                {loading ? 'Loading…' : `${data?.total ?? 0} product${(data?.total ?? 0) === 1 ? '' : 's'}`}
              </span>
              {!loading && data && data.totalPages > 1 && (
                <span>
                  Page {data.page} of {data.totalPages}
                </span>
              )}
            </div>

            {loading ? (
              <ProductGridSkeleton count={pageSize} />
            ) : !data || data.items.length === 0 ? (
              <EmptyState onReset={reset} />
            ) : viewMode === 'list' ? (
              <div className="flex flex-col gap-4">
                {data.items.map((p) => (
                  <ProductListRow key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
                {data.items.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}

            {/* pagination */}
            {!loading && data && data.totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                {Array.from({ length: Math.min(7, data.totalPages) }).map((_, i) => {
                  const p = i + 1;
                  return (
                    <Button
                      key={p}
                      size="sm"
                      variant={p === page ? 'default' : 'outline'}
                      onClick={() => setPage(p)}
                      className="w-9"
                    >
                      {p}
                    </Button>
                  );
                })}
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= data.totalPages}
                  onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
                >
                  Next
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterRow({
  active,
  onClick,
  label,
}: {
  active?: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-sm transition hover:bg-accent ${
        active ? 'bg-primary/10 font-medium text-primary' : 'text-muted-foreground'
      }`}
    >
      <span>{label}</span>
      {active && <CheckCircle2 className="h-4 w-4" />}
    </button>
  );
}

function Chip({ children, onClear }: { children: React.ReactNode; onClear: () => void }) {
  return (
    <Badge variant="secondary" className="gap-1 py-1.5">
      {children}
      <button onClick={onClear} aria-label="Remove filter" className="ml-1 rounded-full hover:bg-black/10">
        <X className="h-3 w-3" />
      </button>
    </Badge>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-white py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <Package className="h-7 w-7" />
      </span>
      <p className="text-base font-semibold text-navy">No products found</p>
      <p className="max-w-sm text-sm text-muted-foreground">
        Try adjusting your filters or search terms. If you can&apos;t find a specific part, send us
        a request and we&apos;ll source it for you.
      </p>
      <Button variant="outline" onClick={onReset}>
        Reset filters
      </Button>
    </div>
  );
}
