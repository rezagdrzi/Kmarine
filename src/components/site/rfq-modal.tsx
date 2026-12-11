'use client';

import { X } from 'lucide-react';
import { useSite } from '@/store/site';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';
import { ContactForm } from './contact-form';

export function RfqModal() {
  const open = useSite((s) => s.rfqOpen);
  const close = useSite((s) => s.closeRfq);
  const partName = useSite((s) => s.rfqPartName);
  const partSku = useSite((s) => s.rfqPartSku);
  const productId = useSite((s) => s.rfqProductId);

  return (
    <Dialog open={open} onOpenChange={(o) => !o && close()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[640px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-extrabold">
            Request a quote
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {partName
              ? `You are requesting a quote for "${partName}". Add quantity, delivery port and any notes — we respond within one business hour.`
              : 'Tell us what you need — part numbers, engine model or photos. Our procurement team responds within one business hour with pricing and availability.'}
          </DialogDescription>
        </DialogHeader>
        <DialogClose
          className="absolute right-4 top-4 rounded-full p-1 text-muted-foreground transition hover:bg-mist"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </DialogClose>
        <ContactForm
          prefilledPart={partName}
          prefilledSku={partSku}
          productId={productId}
          onDone={close}
        />
      </DialogContent>
    </Dialog>
  );
}
