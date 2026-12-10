'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { submitInquiry } from '@/lib/api';
import { useSite } from '@/store/site';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

export function ContactForm({
  compact,
  prefilledPart,
  prefilledSku,
  productId,
  onDone,
}: {
  compact?: boolean;
  prefilledPart?: string;
  prefilledSku?: string;
  productId?: string;
  onDone?: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const addRequest = useSite((s) => s.addRequest);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get('name') || ''),
      email: String(fd.get('email') || ''),
      phone: String(fd.get('phone') || ''),
      company: String(fd.get('company') || ''),
      vessel: String(fd.get('vessel') || ''),
      port: String(fd.get('port') || ''),
      message: String(fd.get('message') || ''),
      partNumber: String(fd.get('partNumber') || prefilledSku || ''),
      quantity: Number(fd.get('quantity') || 0) || undefined,
      productId: productId,
    };
    if (!payload.name || !payload.email || !payload.message) {
      setError('Please fill in name, email and message.');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const res = await submitInquiry(payload);
      addRequest({
        id: res.id,
        createdAt: Date.now(),
        name: payload.name,
        email: payload.email,
        company: payload.company || undefined,
        port: payload.port || undefined,
        message: payload.message,
        parts: prefilledPart
          ? [
              {
                name: prefilledPart,
                sku: payload.partNumber || prefilledSku || '',
                qty: payload.quantity || 1,
              },
            ]
          : [],
        status: 'new',
      });
      setDone(true);
      onDone?.();
    } catch (err: any) {
      setError(err?.message || 'Failed to submit. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="h-12 w-12 text-emerald-500" />
        <h3 className="text-lg font-bold text-emerald-800">Request received</h3>
        <p className="max-w-sm text-sm text-emerald-700">
          Thank you. Our procurement team will get back to you within one business hour with
          pricing and availability.
        </p>
        <Button variant="outline" onClick={() => setDone(false)} className="mt-2">
          Send another request
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid grid-cols-1 gap-4 rounded-2xl border border-border bg-white p-6 shadow-sm sm:grid-cols-2"
    >
      <div className="grid gap-1.5 sm:col-span-1">
        <Label htmlFor="name">Full name *</Label>
        <Input id="name" name="name" placeholder="John Smith" required />
      </div>
      <div className="grid gap-1.5 sm:col-span-1">
        <Label htmlFor="email">Email *</Label>
        <Input id="email" name="email" type="email" placeholder="you@company.com" required />
      </div>
      <div className="grid gap-1.5 sm:col-span-1">
        <Label htmlFor="phone">Phone</Label>
        <Input id="phone" name="phone" placeholder="+971 50 555 0199" />
      </div>
      <div className="grid gap-1.5 sm:col-span-1">
        <Label htmlFor="company">Company</Label>
        <Input id="company" name="company" placeholder="Shipping Co." />
      </div>
      {!compact && (
        <>
          <div className="grid gap-1.5 sm:col-span-1">
            <Label htmlFor="vessel">Vessel / IMO</Label>
            <Input id="vessel" name="vessel" placeholder="MV Aurora, IMO 9xxxxxx" />
          </div>
          <div className="grid gap-1.5 sm:col-span-1">
            <Label htmlFor="port">Delivery port</Label>
            <Input id="port" name="port" placeholder="Rotterdam, NL" />
          </div>
        </>
      )}
      <div className="grid gap-1.5 sm:col-span-1">
        <Label htmlFor="partNumber">Part number / SKU</Label>
        <Input
          id="partNumber"
          name="partNumber"
          defaultValue={prefilledSku || ''}
          placeholder={prefilledSku || 'e.g. MAN-PC-5080'}
        />
      </div>
      <div className="grid gap-1.5 sm:col-span-1">
        <Label htmlFor="quantity">Quantity</Label>
        <Input id="quantity" name="quantity" type="number" min={1} placeholder="1" />
      </div>
      <div className="grid gap-1.5 sm:col-span-2">
        <Label htmlFor="message">Message / Requirement *</Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={compact ? 4 : 5}
          placeholder={
            prefilledPart
              ? `I would like a quote for: ${prefilledPart}`
              : 'Please describe the part(s) you need — part numbers, engine model, photos, delivery deadline and port.'
          }
        />
      </div>
      {error && (
        <p className="text-sm text-rose-600 sm:col-span-2" role="alert">
          {error}
        </p>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" disabled={loading} className="w-full sm:w-auto">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending…
            </>
            ) : (
              'Submit request'
          )}
        </Button>
      </div>
    </form>
  );
}
