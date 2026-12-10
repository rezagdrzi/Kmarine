'use client';

import { useState } from 'react';
import {
  Clock,
  Mail,
  Ship,
  Package,
  Trash2,
  CheckCircle2,
  Search,
  ChevronRight,
  Inbox,
} from 'lucide-react';
import { useSite } from '@/store/site';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

const STATUS_STYLE: Record<string, string> = {
  new: 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
  contacted: 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-brand',
  quoted: 'bg-violet-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300',
  closed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
};

function timeAgo(ts: number) {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.floor(h / 24);
  return `${d} d ago`;
}

export function MyRequests() {
  const requests = useSite((s) => s.requests);
  const removeRequest = useSite((s) => s.removeRequest);
  const go = useSite((s) => s.go);
  const openRfq = useSite((s) => s.openRfq);
  const [filter, setFilter] = useState<string>('all');

  const filtered = filter === 'all' ? requests : requests.filter((r) => r.status === filter);

  return (
    <div className="bg-slate-50">
      {/* header */}
      <div className="border-b bg-white">
        <div className="mx-auto max-w-5xl px-4 py-10">
          <nav className="mb-3 flex items-center gap-1.5 text-xs text-slate-500">
            <button onClick={() => go({ name: 'home' })} className="hover:text-primary">
              Home
            </button>
            <ChevronRight className="h-3 w-3" />
            <span className="text-slate-700">My Requests</span>
          </nav>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
              <Inbox className="h-6 w-6" />
            </span>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
                My Requests
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Track the spare part enquiries you&apos;ve submitted to ABC Marine. Stored
                locally in your browser.
              </p>
            </div>
          </div>

          {/* status filter pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {['all', 'new', 'contacted', 'quoted', 'closed'].map((f) => {
              const count =
                f === 'all' ? requests.length : requests.filter((r) => r.status === f).length;
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium capitalize transition ${
                    filter === f
                      ? 'bg-navy text-white'
                      : 'border border-border bg-white text-slate-600 hover:bg-slate-100 dark:bg-navy dark:text-slate-300'
                  }`}
                >
                  {f} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8">
        {requests.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-white py-16 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <Package className="h-8 w-8" />
            </span>
            <h2 className="text-lg font-bold text-navy">No requests yet</h2>
            <p className="max-w-sm text-sm text-slate-500">
              When you submit a quote request — single part or bulk RFQ — it appears here so you
              can track its status and resend if needed.
            </p>
            <div className="mt-2 flex gap-3">
              <Button onClick={() => go({ name: 'catalog' })}>Browse catalog</Button>
              <Button variant="outline" onClick={() => openRfq()}>
                Request a quote
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((r) => (
              <Card key={r.id} className="overflow-hidden p-0">
                <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className={STATUS_STYLE[r.status] || 'bg-slate-100 text-slate-700'}>
                        {r.status}
                      </Badge>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                        <Clock className="h-3 w-3" /> {timeAgo(r.createdAt)}
                      </span>
                      <span className="text-xs text-slate-400">·</span>
                      <span className="text-xs font-mono text-slate-500">{r.id.slice(-8)}</span>
                    </div>

                    <div className="mt-2 grid gap-1 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <Mail className="h-3.5 w-3.5 text-amber-brand" /> {r.email}
                      </span>
                      {r.company && (
                        <span className="inline-flex items-center gap-1.5">
                          <Ship className="h-3.5 w-3.5 text-amber-brand" /> {r.company}
                          {r.port ? ` · ${r.port}` : ''}
                        </span>
                      )}
                    </div>

                    {r.parts.length > 0 && (
                      <div className="mt-3 rounded-lg border border-border bg-slate-50/60 p-3 dark:bg-navy/40">
                        <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                          {r.parts.length} part{r.parts.length === 1 ? '' : 's'}
                        </p>
                        <ul className="space-y-1 text-xs">
                          {r.parts.map((p, i) => (
                            <li key={i} className="flex items-start justify-between gap-2">
                              <span className="min-w-0 truncate text-slate-700">
                                {p.name}{' '}
                                <span className="text-slate-400">· {p.sku}</span>
                              </span>
                              <span className="shrink-0 font-medium text-navy">
                                ×{p.qty}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-slate-600">
                      {r.message}
                    </p>
                  </div>

                  <div className="flex shrink-0 gap-2 sm:flex-col">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        openRfq({
                          partName: r.parts[0]?.name,
                          partSku: r.parts[0]?.sku,
                        })
                      }
                    >
                      Resend
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                      onClick={() => removeRequest(r.id)}
                    >
                      <Trash2 className="mr-1 h-3.5 w-3.5" /> Delete
                    </Button>
                  </div>
                </div>
              </Card>
            ))}

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
              <Search className="h-3.5 w-3.5" />
              Status updates are local-only. Our team will email you the live quote status.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
