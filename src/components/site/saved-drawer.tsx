'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Trash2,
  Plus,
  Minus,
  X,
  ShoppingBag,
  Send,
  CheckCircle2,
  Loader2,
  Package,
} from 'lucide-react';
import { useSite } from '@/store/site';
import { submitInquiry } from '@/lib/api';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';

export function SavedDrawer() {
  const open = useSite((s) => s.savedOpen);
  const setOpen = useSite((s) => s.setSavedOpen);
  const saved = useSite((s) => s.saved);
  const updateQty = useSite((s) => s.updateQty);
  const updateNote = useSite((s) => s.updateNote);
  const removeSaved = useSite((s) => s.removeSaved);
  const clearSaved = useSite((s) => s.clearSaved);
  const addRequest = useSite((s) => s.addRequest);
  const go = useSite((s) => s.go);
  const { toast } = useToast();

  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [contact, setContact] = useState({ name: '', email: '', company: '', port: '' });

  const submit = async () => {
    if (saved.length === 0) return;
    if (!contact.name || !contact.email) {
      toast({
        title: 'Missing details',
        description: 'Please add your name and email.',
        variant: 'destructive',
      });
      return;
    }
    setLoading(true);
    try {
      const lines = saved
        .map(
          (s, i) =>
            `${i + 1}. ${s.name} — SKU: ${s.sku}${
              s.partNumber ? ` / P/N: ${s.partNumber}` : ''
            } — Qty: ${s.quantity}${s.note ? ` — Note: ${s.note}` : ''}`
        )
        .join('\n');
      const message = `Bulk RFQ (${saved.length} line items):\n\n${lines}\n\nDelivery port: ${
        contact.port || 'TBD'
      }`;
      const res = await submitInquiry({
        name: contact.name,
        email: contact.email,
        company: contact.company,
        port: contact.port,
        message,
      });
      addRequest({
        id: res.id,
        createdAt: Date.now(),
        name: contact.name,
        email: contact.email,
        company: contact.company || undefined,
        port: contact.port || undefined,
        message,
        parts: saved.map((s) => ({ name: s.name, sku: s.sku, qty: s.quantity })),
        status: 'new',
      });
      setDone(true);
      clearSaved();
    } catch (e: any) {
      toast({
        title: 'Submission failed',
        description: e?.message || 'Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-[460px]">
        <SheetHeader className="border-b p-5">
          <div className="flex items-center justify-between">
            <div>
              <SheetTitle className="flex items-center gap-2 text-lg">
                <ShoppingBag className="h-5 w-5 text-amber-brand" />
                My RFQ List
              </SheetTitle>
              <SheetDescription className="mt-1">
                {saved.length === 0
                  ? 'Save parts here and request them all in one quote.'
                  : `${saved.length} part${saved.length === 1 ? '' : 's'} ready to quote.`}
              </SheetDescription>
            </div>
            <SheetClose asChild>
              <Button variant="ghost" size="icon" aria-label="Close">
                <X className="h-4 w-4" />
              </Button>
            </SheetClose>
          </div>
        </SheetHeader>

        {done ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <CheckCircle2 className="h-14 w-14 text-emerald-500" />
            <h3 className="text-lg font-bold">Bulk RFQ sent!</h3>
            <p className="max-w-xs text-sm text-muted-foreground">
              Our procurement team will respond within one business hour with pricing and
              availability for every line item.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setDone(false);
                setOpen(false);
              }}
            >
              Continue browsing
            </Button>
          </div>
        ) : saved.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <Package className="h-8 w-8" />
            </span>
            <h3 className="text-base font-bold">No parts saved yet</h3>
            <p className="max-w-xs text-sm text-muted-foreground">
              Browse the catalog and tap the bookmark icon on any product to build a multi-item
              request for quote.
            </p>
            <Button
              onClick={() => {
                setOpen(false);
                go({ name: 'catalog' });
              }}
            >
              Browse catalog
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1">
              <div className="divide-y">
                {saved.map((s) => (
                  <div key={s.id} className="flex gap-3 p-4">
                    <button
                      onClick={() => {
                        setOpen(false);
                        go({ name: 'product', slug: s.slug });
                      }}
                      className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border bg-muted/40"
                    >
                      {s.image ? (
                        <Image
                          src={s.image}
                          alt={s.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      ) : (
                        <Package className="m-auto h-6 w-6 text-muted-foreground" />
                      )}
                    </button>
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <p className="line-clamp-2 text-sm font-semibold leading-snug">{s.name}</p>
                      <p className="text-xs text-muted-foreground">
                        SKU: {s.sku}
                        {s.brand ? ` · ${s.brand}` : ''}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <div className="flex items-center rounded-md border">
                          <button
                            onClick={() => updateQty(s.id, s.quantity - 1)}
                            className="flex h-7 w-7 items-center justify-center text-muted-foreground hover:bg-accent"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">
                            {s.quantity}
                          </span>
                          <button
                            onClick={() => updateQty(s.id, s.quantity + 1)}
                            className="flex h-7 w-7 items-center justify-center text-muted-foreground hover:bg-accent"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeSaved(s.id)}
                          className="ml-auto flex h-7 w-7 items-center justify-center rounded-md text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                          aria-label="Remove from list"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <Input
                        value={s.note || ''}
                        onChange={(e) => updateNote(s.id, e.target.value)}
                        placeholder="Note (deadline, port…)"
                        className="mt-1 h-8 text-xs"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="border-t bg-muted/30 p-4">
              <div className="mb-3 grid grid-cols-2 gap-2">
                <div className="grid gap-1">
                  <Label htmlFor="rfq-name" className="text-xs">Name *</Label>
                  <Input
                    id="rfq-name"
                    value={contact.name}
                    onChange={(e) => setContact({ ...contact, name: e.target.value })}
                    className="h-8 text-sm"
                    placeholder="John Smith"
                  />
                </div>
                <div className="grid gap-1">
                  <Label htmlFor="rfq-email" className="text-xs">Email *</Label>
                  <Input
                    id="rfq-email"
                    type="email"
                    value={contact.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                    className="h-8 text-sm"
                    placeholder="you@co.com"
                  />
                </div>
                <div className="grid gap-1">
                  <Label htmlFor="rfq-company" className="text-xs">Company</Label>
                  <Input
                    id="rfq-company"
                    value={contact.company}
                    onChange={(e) => setContact({ ...contact, company: e.target.value })}
                    className="h-8 text-sm"
                    placeholder="Shipping Co."
                  />
                </div>
                <div className="grid gap-1">
                  <Label htmlFor="rfq-port" className="text-xs">Delivery port</Label>
                  <Input
                    id="rfq-port"
                    value={contact.port}
                    onChange={(e) => setContact({ ...contact, port: e.target.value })}
                    className="h-8 text-sm"
                    placeholder="Rotterdam, NL"
                  />
                </div>
              </div>
              <Separator className="my-2" />
              <Button
                onClick={submit}
                disabled={loading}
                className="w-full bg-amber-brand text-navy hover:brightness-95"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" /> Request quote for {saved.length} item
                    {saved.length === 1 ? '' : 's'}
                  </>
                )}
              </Button>
              <button
                onClick={clearSaved}
                className="mt-2 w-full text-center text-xs text-muted-foreground hover:text-rose-500"
              >
                Clear all
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
