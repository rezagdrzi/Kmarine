'use client';

import type { CatalogData } from '@/lib/types';
import { Hero } from './hero';
import { Brands } from './brands';
import { Categories } from './categories';
import { FeaturedProducts } from './featured-products';
import { WhyChooseUs } from './why-choose-us';
import { Services } from './services';
import { InsightsTeaser } from './insights-teaser';
import { Testimonials } from './testimonials';
import { Faq } from './faq';
import { RecentlyViewed } from './recently-viewed';
import { Contact } from './contact';

export function Home({ catalog }: { catalog: CatalogData | null }) {
  return (
    <>
      <Hero catalog={catalog} />
      <Categories catalog={catalog} />
      <FeaturedProducts />
      <WhyChooseUs />
      <Services catalog={catalog} />
      <Brands catalog={catalog} />
      <InsightsTeaser />
      <Testimonials catalog={catalog} />
      <Faq />
      <RecentlyViewed />
      <Contact catalog={catalog} />
    </>
  );
}
