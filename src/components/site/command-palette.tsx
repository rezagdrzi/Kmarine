'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  Search,
  Package,
  Layers,
  ArrowRight,
  Home as HomeIcon,
  Info,
  Phone,
  Wrench,
} from 'lucide-react';
import { Command } from 'cmdk';
import { useSite } from '@/store/site';
import { fetchProducts, fetchCatalog } from '@/lib/api';
import type { CatalogData, Product } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';
import { Icon } from './icon';

export function CommandPalette() {
  const open = useSite((s) => s.searchOpen);
  const setOpen = useSite((s) => s.setSearchOpen);
  const go = useSite((s) => s.go);
  const [q, setQ] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [catalog, setCatalog] = useState<CatalogData | null>(null);

  // keyboard shortcut Cmd/Ctrl+K
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(!useSite.getState().searchOpen);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setOpen]);

  useEffect(() => {
    if (!catalog) {
      fetchCatalog().then(setCatalog).catch(() => {});
    }
  }, [catalog]);

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      setQ('');
      setResults([]);
    }
    setOpen(next);
  };

  useEffect(() => {
    let m = true;
    const t = setTimeout(() => {
      if (!q.trim()) {
        setResults([]);
        return;
      }
      fetchProducts({ q, pageSize: 6 })
        .then((r) => m && setResults(r.items))
        .catch(() => m && setResults([]));
    }, 200);
    return () => {
      m = false;
      clearTimeout(t);
    };
  }, [q]);

  const pick = (fn: () => void) => {
    fn();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="overflow-hidden p-0 sm:max-w-[600px] top-[15%] translate-y-0" >
        <DialogTitle className="sr-only">Quick search</DialogTitle>
        <Command className="rounded-lg" loop shouldFilter={false}>
          <div className="flex items-center border-b px-3">
            <Search className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
            <Command.Input
              autoFocus
              value={q}
              onValueChange={setQ}
              placeholder="Search parts, categories, or jump to a page…"
              className="flex h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <kbd className="ml-2 hidden rounded border bg-muted px-1.5 text-[10px] text-muted-foreground sm:inline">
              ESC
            </kbd>
          </div>

          <Command.List className="max-h-[60vh] overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
              {q ? `No results for "${q}".` : 'Start typing to search…'}
            </Command.Empty>

            {/* Quick navigation */}
            <Command.Group heading="Quick links" className="text-muted-foreground">
              <CmdItem
                icon={HomeIcon}
                label="Home"
                onSelect={() => pick(() => go({ name: 'home' }))}
              />
              <CmdItem
                icon={Package}
                label="Browse full catalog"
                onSelect={() => pick(() => go({ name: 'catalog' }))}
              />
              <CmdItem
                icon={Wrench}
                label="Services"
                onSelect={() => pick(() => go({ name: 'services' }))}
              />
              <CmdItem
                icon={Info}
                label="About ABC Marine"
                onSelect={() => pick(() => go({ name: 'about' }))}
              />
              <CmdItem
                icon={Phone}
                label="Contact us"
                onSelect={() => pick(() => go({ name: 'contact' }))}
              />
            </Command.Group>

            {/* Categories */}
            {catalog && !q && (
              <Command.Group heading="Categories" className="text-muted-foreground">
                {catalog.categories.map((c) => (
                  <CmdItem
                    key={c.id}
                    icon={(props: any) => <Icon name={c.icon} {...props} />}
                    label={c.name}
                    sub={c.description?.slice(0, 50)}
                    onSelect={() => pick(() => go({ name: 'catalog', category: c.slug }))}
                  />
                ))}
              </Command.Group>
            )}

            {/* Product results */}
            {results.length > 0 && (
              <Command.Group heading={`Products${q ? ` for "${q}"` : ''}`} className="text-muted-foreground">
                {results.map((p) => (
                  <Command.Item
                    key={p.id}
                    onSelect={() => pick(() => go({ name: 'product', slug: p.slug }))}
                    className="flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm aria-selected:bg-accent aria-selected:text-accent-foreground"
                  >
                    <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded border bg-muted/40">
                      {p.image && (
                        <Image src={p.image} alt={p.name} fill sizes="36px" className="object-cover" />
                      )}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate font-medium text-foreground">{p.name}</span>
                      <span className="truncate text-xs text-muted-foreground">
                        {p.brand?.name || 'OEM'} · SKU {p.sku}
                      </span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  </Command.Item>
                ))}
              </Command.Group>
            )}
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}

function CmdItem({
  icon: IconC,
  label,
  sub,
  onSelect,
}: {
  icon: any;
  label: string;
  sub?: string;
  onSelect: () => void;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm aria-selected:bg-accent aria-selected:text-accent-foreground"
    >
      <IconC className="h-4 w-4 shrink-0 text-muted-foreground" />
      <span className="flex flex-1 flex-col">
        <span className="text-foreground">{label}</span>
        {sub && <span className="truncate text-xs text-muted-foreground">{sub}</span>}
      </span>
    </Command.Item>
  );
}
