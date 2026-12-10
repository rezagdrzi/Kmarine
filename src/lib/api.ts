import type {
  CatalogData,
  Product,
  ProductsResponse,
  Article,
} from './types';

const base = process.env.NEXT_PUBLIC_BASE_URL || '';

async function getJSON<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) {
    const txt = await res.text().catch(() => '');
    throw new Error(`Request failed (${res.status}): ${txt}`);
  }
  return (await res.json()) as T;
}

export async function fetchCatalog(): Promise<CatalogData> {
  return getJSON<CatalogData>('/api/catalog');
}

export async function fetchProducts(params: {
  category?: string;
  brand?: string;
  q?: string;
  featured?: boolean;
  inStock?: boolean;
  sort?: string;
  page?: number;
  pageSize?: number;
}): Promise<ProductsResponse> {
  const qs = new URLSearchParams();
  if (params.category) qs.set('category', params.category);
  if (params.brand) qs.set('brand', params.brand);
  if (params.q) qs.set('q', params.q);
  if (params.featured) qs.set('featured', 'true');
  if (params.inStock) qs.set('inStock', 'true');
  if (params.sort) qs.set('sort', params.sort);
  if (params.page) qs.set('page', String(params.page));
  if (params.pageSize) qs.set('pageSize', String(params.pageSize));
  return getJSON<ProductsResponse>(`/api/products?${qs.toString()}`);
}

export async function fetchProduct(slug: string): Promise<Product> {
  return getJSON<Product>(`/api/products/${slug}`);
}

export async function fetchArticle(slug: string): Promise<Article & { related: Article[] }> {
  return getJSON<Article & { related: Article[] }>(`/api/articles/${slug}`);
}

export async function fetchArticles(params: {
  category?: string;
  featured?: boolean;
  limit?: number;
} = {}): Promise<{ items: Article[]; categories: string[] }> {
  const qs = new URLSearchParams();
  if (params.category) qs.set('category', params.category);
  if (params.featured) qs.set('featured', 'true');
  if (params.limit) qs.set('limit', String(params.limit));
  return getJSON<{ items: Article[]; categories: string[] }>(
    `/api/articles?${qs.toString()}`
  );
}

export async function submitInquiry(data: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  vessel?: string;
  port?: string;
  message: string;
  productId?: string;
  partNumber?: string;
  quantity?: number;
}): Promise<{ ok: boolean; id: string }> {
  const res = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error || 'Failed to submit');
  return json;
}

export { base };
