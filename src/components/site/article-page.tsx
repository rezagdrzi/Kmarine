'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  ArrowLeft,
  Clock,
  ChevronRight,
  Calendar,
  User,
  Loader2,
  ArrowRight,
  Tag,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { fetchArticle } from '@/lib/api';
import type { Article } from '@/lib/types';
import { useSite } from '@/store/site';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function ArticlePage({ slug }: { slug: string }) {
  const go = useSite((s) => s.go);
  const openRfq = useSite((s) => s.openRfq);
  const [article, setArticle] = useState<(Article & { related: Article[] }) | null>(null);
  const [loadedSlug, setLoadedSlug] = useState<string>('');
  const [error, setError] = useState(false);
  const loading = loadedSlug !== slug;

  useEffect(() => {
    let m = true;
    fetchArticle(slug)
      .then((a) => {
        if (!m) return;
        setArticle(a);
        setError(false);
        setLoadedSlug(slug);
      })
      .catch(() => {
        if (!m) return;
        setError(true);
        setLoadedSlug(slug);
      });
    return () => {
      m = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center text-muted-foreground">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading article…
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Article not found</h1>
        <Button className="mt-6" onClick={() => go({ name: 'insights' })}>
          Back to Insights
        </Button>
      </div>
    );
  }

  const published = new Date(article.publishedAt);

  return (
    <div className="bg-white">
      {/* hero */}
      <div className="relative isolate overflow-hidden bg-navy-deep text-white">
        {article.image && (
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="100vw"
            className="object-cover opacity-25"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/40" />
        <div className="relative mx-auto max-w-3xl px-4 py-14">
          <nav className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
            <button onClick={() => go({ name: 'home' })} className="hover:text-amber-brand">
              Home
            </button>
            <ChevronRight className="h-3 w-3" />
            <button onClick={() => go({ name: 'insights' })} className="hover:text-amber-brand">
              Insights
            </button>
            <ChevronRight className="h-3 w-3" />
            <span className="truncate text-slate-200">{article.category}</span>
          </nav>
          <Badge className="bg-amber-brand text-white hover:bg-amber-brand">
            {article.category}
          </Badge>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-3 text-base text-slate-300">{article.excerpt}</p>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-400">
            {article.author && (
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-amber-brand" /> {article.author}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-amber-brand" />
              {published.toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-amber-brand" /> {article.readMinutes} min read
            </span>
          </div>
        </div>
      </div>

      {/* body */}
      <div className="mx-auto max-w-3xl px-4 py-12">
        <Button
          variant="ghost"
          size="sm"
          className="mb-6 -ml-2 text-slate-500"
          onClick={() => go({ name: 'insights' })}
        >
          <ArrowLeft className="mr-1.5 h-4 w-4" /> All Insights
        </Button>

        <article className="article-body max-w-none">
          <ReactMarkdown>{article.content}</ReactMarkdown>
        </article>

        {/* tags */}
        {article.tags?.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-border pt-6">
            <Tag className="h-4 w-4 text-slate-400" />
            {article.tags.map((t) => (
              <button
                key={t}
                onClick={() => go({ name: 'insights' })}
                className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600 hover:bg-amber-100 hover:text-amber-700 dark:bg-slate-800"
              >
                #{t}
              </button>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50/60 p-6 sm:flex-row">
          <div>
            <h3 className="text-base font-bold text-navy">
              Need parts or advice on this topic?
            </h3>
            <p className="text-sm text-slate-600">
              Our engineers and procurement team are ready to help — typical response under one
              hour.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              className="bg-amber-brand text-navy hover:brightness-95"
              onClick={() => openRfq()}
            >
              Request a quote
            </Button>
            <Button variant="outline" onClick={() => go({ name: 'catalog' })}>
              Browse parts
            </Button>
          </div>
        </div>
      </div>

      {/* related */}
      {article.related?.length > 0 && (
        <div className="border-t border-border bg-slate-50 py-12">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="mb-6 text-xl font-bold text-navy">Related reading</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {article.related.map((r) => (
                <Card
                  key={r.id}
                  className="group flex cursor-pointer flex-col overflow-hidden p-0 transition hover:-translate-y-1 hover:shadow-md"
                  onClick={() => go({ name: 'article', slug: r.slug })}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                    {r.image && (
                      <Image
                        src={r.image}
                        alt={r.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5 p-4">
                    <span className="text-xs font-semibold text-amber-600">{r.category}</span>
                    <h3 className="line-clamp-2 text-sm font-bold leading-snug text-navy">
                      {r.title}
                    </h3>
                    <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      Read <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
