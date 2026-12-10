'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';

export function ZoomableImage({
  src,
  alt,
  priority,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative aspect-square w-full overflow-hidden rounded-2xl border border-border bg-muted/30"
        aria-label={`Zoom image: ${alt}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          priority={priority}
        />
        <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow backdrop-blur transition group-hover:bg-amber-brand group-hover:text-white dark:bg-navy/80">
          <ZoomIn className="h-4 w-4" />
        </span>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[90vw] border-none bg-black/90 p-0 sm:max-w-[900px]">
          <DialogTitle className="sr-only">{alt} — full size</DialogTitle>
          <button
            onClick={() => setOpen(false)}
            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="relative h-[80vh] w-full">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="90vw"
              className="object-contain p-6"
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
