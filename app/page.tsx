import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingCtas } from '@/components/layout/FloatingCtas';
import { Loader, ScrollProgress } from '@/components/layout/Loader';
import { CompareProvider } from '@/components/ui/CompareProvider';
import { Schema } from '@/components/Schema';

import { Hero } from '@/components/sections/Hero';
import { Stats } from '@/components/sections/Stats';
import { Categories } from '@/components/sections/Categories';
import { ProductSection } from '@/components/sections/ProductSection';
import { SmartHome } from '@/components/sections/SmartHome';
import { Deals } from '@/components/sections/Deals';
import { BestSellers } from '@/components/sections/BestSellers';
import { Accessories } from '@/components/sections/Accessories';
import { Emi } from '@/components/sections/Emi';
import { Brands } from '@/components/sections/Brands';
import { WhyShop } from '@/components/sections/WhyShop';
import { Compare } from '@/components/sections/Compare';
import { Gallery } from '@/components/sections/Gallery';
import { Testimonials } from '@/components/sections/Testimonials';
import { Services } from '@/components/sections/Services';
import { Blog } from '@/components/sections/Blog';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';
import { MapSection } from '@/components/sections/MapSection';
import { BeforeAfter } from '@/components/sections/BeforeAfter';
import { FinalCta } from '@/components/sections/FinalCta';

import {
  appliances,
  laptopCategories,
  laptops,
  phoneBrands,
  phones,
  televisions,
  tvCategories,
} from '@/lib/data';

const applianceCategories = [
  'Refrigerators',
  'Washing Machines',
  'Air Conditioners',
  'Microwave Ovens',
  'Water Purifiers',
  'Vacuum Cleaners',
  'Dishwashers',
];

export default function HomePage() {
  return (
    <CompareProvider>
      <Schema />
      <Loader />
      <ScrollProgress />
      <Header />

      <main>
        <Hero />
        <Stats />
        <Categories />

        <ProductSection
          id="smartphones"
          eyebrow="Smartphones"
          title="Flagship & Budget Phones"
          highlight="From 8 Top Brands"
          subtitle="Every launch, every variant, every colour — with instant exchange, bank cashback and free data transfer at the counter."
          products={phones}
          filters={phoneBrands}
          filterKey="brand"
          note="Exchange your old phone for an instant on-the-spot valuation."
          tinted
        />

        <ProductSection
          id="laptops"
          eyebrow="Laptops & Computers"
          title="Machines Built For"
          highlight="Work, Study & Gaming"
          subtitle="Gaming rigs, business ultrabooks, student laptops, custom desktops, monitors and printers — tested live in store before you buy."
          products={laptops}
          filters={laptopCategories}
          filterKey="category"
          note="Free Windows + Office setup, data migration and a 1-year accidental damage plan on select models."
        />

        <ProductSection
          id="televisions"
          eyebrow="Televisions"
          title="Cinema At Home,"
          highlight="From 43 To 85 Inches"
          subtitle="4K, QLED, OLED and Mini LED — compared side by side in our dark demo room, delivered and wall-mounted free."
          products={televisions}
          filters={tvCategories}
          filterKey="category"
          note="Free wall mount, installation and demo on every television above 43 inches."
          tinted
        />

        <ProductSection
          id="appliances"
          eyebrow="Home Appliances"
          title="Appliances That"
          highlight="Run Your Home"
          subtitle="Energy-rated refrigerators, washers, ACs, microwaves, purifiers and dishwashers with brand-certified installation."
          products={appliances}
          filters={applianceCategories}
          filterKey="category"
          note="All appliances carry full manufacturer warranty plus extended compressor/motor warranty where applicable."
        />

        <SmartHome />
        <Deals />
        <BestSellers />
        <Accessories />
        <Emi />
        <Brands />
        <WhyShop />
        <Compare />
        <Gallery />
        <Testimonials />
        <Services />
        <Blog />
        <Faq />
        <Contact />
        <MapSection />
        <BeforeAfter />
        <FinalCta />
      </main>

      <Footer />
      <FloatingCtas />
    </CompareProvider>
  );
}
