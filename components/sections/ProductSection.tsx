'use client';

import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import type { Product } from '@/lib/data';
import { WA_DEFAULT } from '@/lib/site';
import { ProductCard } from '@/components/ui/ProductCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export function ProductSection({
  id,
  eyebrow,
  title,
  highlight,
  subtitle,
  products,
  filters,
  filterKey,
  note,
  tinted = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  products: Product[];
  filters: string[];
  filterKey: 'brand' | 'category';
  note?: string;
  tinted?: boolean;
}) {
  const [active, setActive] = useState('All');
  const tabs = ['All', ...filters];

  const visible = useMemo(
    () => (active === 'All' ? products : products.filter((p) => p[filterKey] === active)),
    [active, products, filterKey],
  );

  return (
    <section id={id} className={`section ${tinted ? 'bg-mist' : 'bg-white'}`}>
      <div className="container-xl">
        <SectionHeading eyebrow={eyebrow} title={title} highlight={highlight} subtitle={subtitle} />

        <Reveal className="mt-8 flex flex-wrap justify-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActive(tab)}
              aria-pressed={active === tab}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                active === tab
                  ? 'bg-navy text-white shadow-lift'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-retail-blue hover:text-retail-blue'
              }`}
            >
              {tab}
            </button>
          ))}
        </Reveal>

        <motion.div
          layout
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>

        {visible.length === 0 ? (
          <p className="mt-10 text-center text-sm text-slate-500">
            More models arriving in this range — message us on WhatsApp for live stock.
          </p>
        ) : null}

        <Reveal className="mt-10 flex flex-col items-center gap-4 rounded-2xl bg-brand-gradient-soft p-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-sm font-semibold text-navy">
            {note ?? 'Prices shown are indicative. Share your requirement for today’s best in-store price.'}
          </p>
          <div className="flex shrink-0 flex-wrap justify-center gap-2">
            <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" className="btn-whatsapp !px-4 !py-2.5 !text-xs">
              💬 Check Live Price
            </a>
            <a href="#compare" className="btn-ghost !px-4 !py-2.5 !text-xs">
              ⚖️ Compare Models
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
