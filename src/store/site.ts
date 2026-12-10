'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, View } from '@/lib/types';

export type SavedPart = {
  id: string;
  slug: string;
  name: string;
  sku: string;
  image: string | null;
  partNumber: string | null;
  price: string | null;
  brand?: string | null;
  quantity: number;
  note?: string;
};

export type RecentPart = {
  id: string;
  slug: string;
  name: string;
  image: string | null;
  price: string | null;
  brand?: string | null;
  viewedAt: number;
};

export type MyRequest = {
  id: string;
  createdAt: number;
  name: string;
  email: string;
  company?: string;
  port?: string;
  message: string;
  parts: { name: string; sku: string; qty: number }[];
  status: string;
};

type SiteState = {
  view: View;
  go: (view: View) => void;
  rfqOpen: boolean;
  rfqPartName?: string;
  rfqPartSku?: string;
  rfqProductId?: string;
  openRfq: (p?: { partName?: string; partSku?: string; productId?: string }) => void;
  closeRfq: () => void;
  mobileNavOpen: boolean;
  setMobileNav: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  quickViewSlug: string | null;
  setQuickView: (slug: string | null) => void;
  // Saved parts / RFQ list
  saved: SavedPart[];
  savedOpen: boolean;
  setSavedOpen: (open: boolean) => void;
  toggleSaved: (p: Product) => void;
  isSaved: (id: string) => boolean;
  updateQty: (id: string, qty: number) => void;
  updateNote: (id: string, note: string) => void;
  removeSaved: (id: string) => void;
  clearSaved: () => void;
  // Recently viewed
  recent: RecentPart[];
  pushRecent: (p: Product) => void;
  // My requests
  requests: MyRequest[];
  addRequest: (r: MyRequest) => void;
  removeRequest: (id: string) => void;
  // Compare list
  compare: string[]; // product ids
  toggleCompare: (id: string) => void;
  isComparing: (id: string) => boolean;
  clearCompare: () => void;
  // hydrated flag (persist)
  _hydrated: boolean;
};

export const useSite = create<SiteState>()(
  persist(
    (set, get) => ({
      view: { name: 'home' },
      go: (view) => {
        set({ view, mobileNavOpen: false, searchOpen: false });
        if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      rfqOpen: false,
      openRfq: (p) =>
        set({
          rfqOpen: true,
          rfqPartName: p?.partName,
          rfqPartSku: p?.partSku,
          rfqProductId: p?.productId,
        }),
      closeRfq: () => set({ rfqOpen: false }),
      mobileNavOpen: false,
      setMobileNav: (open) => set({ mobileNavOpen: open }),
      searchOpen: false,
      setSearchOpen: (open) => set({ searchOpen: open }),
      quickViewSlug: null,
      setQuickView: (slug) => set({ quickViewSlug: slug }),
      saved: [],
      savedOpen: false,
      setSavedOpen: (open) => set({ savedOpen: open }),
      toggleSaved: (p) => {
        const exists = get().saved.find((s) => s.id === p.id);
        if (exists) {
          set({ saved: get().saved.filter((s) => s.id !== p.id) });
        } else {
          set({
            saved: [
              ...get().saved,
              {
                id: p.id,
                slug: p.slug,
                name: p.name,
                sku: p.sku,
                image: p.image,
                partNumber: p.partNumber,
                price: p.price,
                brand: p.brand?.name,
                quantity: 1,
              },
            ],
          });
        }
      },
      isSaved: (id) => !!get().saved.find((s) => s.id === id),
      updateQty: (id, qty) =>
        set({
          saved: get().saved.map((s) =>
            s.id === id ? { ...s, quantity: Math.max(1, qty) } : s
          ),
        }),
      updateNote: (id, note) =>
        set({
          saved: get().saved.map((s) => (s.id === id ? { ...s, note } : s)),
        }),
      removeSaved: (id) => set({ saved: get().saved.filter((s) => s.id !== id) }),
      clearSaved: () => set({ saved: [] }),
      recent: [],
      pushRecent: (p) => {
        const next = [
          {
            id: p.id,
            slug: p.slug,
            name: p.name,
            image: p.image,
            price: p.price,
            brand: p.brand?.name,
            viewedAt: Date.now(),
          },
          ...get().recent.filter((r) => r.id !== p.id),
        ].slice(0, 8);
        set({ recent: next });
      },
      requests: [],
      addRequest: (r) => set({ requests: [r, ...get().requests].slice(0, 50) }),
      removeRequest: (id) => set({ requests: get().requests.filter((r) => r.id !== id) }),
      compare: [],
      toggleCompare: (id) => {
        const exists = get().compare.includes(id);
        if (exists) {
          set({ compare: get().compare.filter((c) => c !== id) });
        } else if (get().compare.length < 4) {
          set({ compare: [...get().compare, id] });
        }
      },
      isComparing: (id) => get().compare.includes(id),
      clearCompare: () => set({ compare: [] }),
      _hydrated: false,
    }),
    {
      name: 'abc-marine-store',
      partialize: (s) => ({
        saved: s.saved,
        recent: s.recent,
        requests: s.requests,
        compare: s.compare,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) state._hydrated = true;
      },
    }
  )
);
