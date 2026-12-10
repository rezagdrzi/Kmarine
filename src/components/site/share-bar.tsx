'use client';

import { useState } from 'react';
import { Link2, Share2, Mail, MessageCircle, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function ShareBar({ name, slug }: { name: string; slug: string }) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/?p=${slug}`
      : `/?p=${slug}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  const waText = encodeURIComponent(`Hi ABC Marine, I'd like a quote for: ${name} (${shareUrl})`);
  const mailSubject = encodeURIComponent(`Quote request: ${name}`);
  const mailBody = encodeURIComponent(
    `Hi ABC Marine,\n\nPlease quote the following part:\n${name}\n${shareUrl}\n\nQuantity:\nDelivery port:\n\nThanks,`
  );

  return (
    <div className="flex items-center gap-1.5">
      <span className="mr-1 text-xs font-medium text-slate-500">Share:</span>
      <Button
        variant="outline"
        size="sm"
        className="h-8 gap-1.5 px-2"
        onClick={copy}
        aria-label="Copy link"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-500" /> Copied
          </>
        ) : (
          <>
            <Link2 className="h-3.5 w-3.5" /> Copy link
          </>
        )}
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="h-8 gap-1.5 px-2" aria-label="Share options">
            <Share2 className="h-3.5 w-3.5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem asChild>
            <a
              href={`https://wa.me/?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MessageCircle className="h-4 w-4 text-emerald-500" /> WhatsApp
            </a>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <a
              href={`mailto:?subject=${mailSubject}&body=${mailBody}`}
              className="flex items-center gap-2"
            >
              <Mail className="h-4 w-4 text-amber-brand" /> Email
            </a>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={copy} className="flex items-center gap-2">
            <Link2 className="h-4 w-4 text-slate-500" /> Copy link
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
