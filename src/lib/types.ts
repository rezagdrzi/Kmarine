export type Spec = { key: string; value: string };

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  icon: string | null;
  order: number;
  featured: boolean;
  products?: Product[];
};

export type Brand = {
  id: string;
  name: string;
  slug: string;
  country: string | null;
  logo: string | null;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  sku: string;
  shortDescription: string | null;
  description: string;
  categoryId: string;
  brandId: string | null;
  image: string | null;
  gallery: string[];
  specs: Spec[];
  applications: string[];
  certifications: string[];
  partNumber: string | null;
  origin: string | null;
  weight: string | null;
  dimensions: string | null;
  leadTime: string | null;
  inStock: boolean;
  stockQty: number;
  featured: boolean;
  tags: string[];
  price: string | null;
  rating: number;
  reviewCount: number;
  order: number;
  category?: Category | null;
  brand?: Brand | null;
  related?: Product[];
};

export type Service = {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: string | null;
  features: string[];
  order: number;
};

export type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  image: string | null;
  author: string | null;
  published: boolean;
  publishedAt: string;
  readMinutes: number;
  tags: string[];
  featured: boolean;
  order: number;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string | null;
  company: string | null;
  content: string;
  rating: number;
  avatar: string | null;
  order: number;
};

export type Settings = {
  id: string;
  siteName: string;
  tagline: string | null;
  email: string | null;
  phone: string | null;
  phone2: string | null;
  address: string | null;
  city: string | null;
  country: string | null;
  hours: string | null;
  whatsapp: string | null;
  linkedin: string | null;
  facebook: string | null;
  instagram: string | null;
  youtube: string | null;
} | null;

export type CatalogData = {
  categories: Category[];
  brands: Brand[];
  services: Service[];
  testimonials: Testimonial[];
  settings: Settings;
  stats: { products: number; categories: number; brands: number };
};

export type ProductsResponse = {
  items: Product[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export type View =
  | { name: 'home' }
  | { name: 'catalog'; category?: string; brand?: string; q?: string }
  | { name: 'product'; slug: string }
  | { name: 'about' }
  | { name: 'contact' }
  | { name: 'services' }
  | { name: 'requests' }
  | { name: 'insights'; category?: string }
  | { name: 'article'; slug: string }
  | { name: 'compare' };
