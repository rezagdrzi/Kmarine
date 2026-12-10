'use client';

import { useState } from 'react';
import { Mail, Loader2, CheckCircle2, ArrowRight } from 'lucide-react';
import { submitInquiry } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const { toast } = useToast();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({
        title: 'Enter a valid email',
        description: 'Please provide a valid email address.',
        variant: 'destructive',
      });
      return;
    }
    setLoading(true);
    try {
      await submitInquiry({
        name: 'Newsletter subscriber',
        email,
        message:
          'Newsletter subscription — please add me to the ABC Marine insights mailing list for maintenance, procurement and compliance updates.',
      });
      setDone(true);
      toast({
        title: 'Subscribed!',
        description: 'You are on the list. Watch for our next insight.',
      });
    } catch (e: any) {
      toast({
        title: 'Subscription failed',
        description: e?.message || 'Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
        You&apos;re subscribed. Welcome aboard.
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative w-full max-w-sm">
      <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <Input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        aria-label="Email for newsletter"
        className="h-10 border-white/15 bg-white/5 pl-9 pr-24 text-sm text-white placeholder:text-slate-400 focus:border-amber-brand focus-visible:border-amber-brand"
      />
      <Button
        type="submit"
        disabled={loading}
        size="sm"
        className="absolute right-1 top-1/2 h-8 -translate-y-1/2 bg-amber-brand px-2.5 text-xs text-white hover:bg-amber-600"
      >
        {loading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <>
            Subscribe <ArrowRight className="ml-1 h-3 w-3" />
          </>
        )}
      </Button>
    </form>
  );
}
