'use client';

import { useRef } from 'react';
import { bestSellers } from '@/lib/data';
import { ProductCard } from '@/components/ui/ProductCard';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function BestSellers() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.85, 900), behavior: 'smooth' });
  };

  return (
    <section id="bestsellers" className="section bg-white">
      <div className="container-xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Best Sellers"
            title="Most Purchased &"
            highlight="Top Rated This Month"
            subtitle="The products our customers keep coming back for — verified by real showroom sales, not algorithms."
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              className="grid h-11 w-11 place-items-center rounded-xl border-2 border-slate-200 text-lg text-navy transition hover:border-retail-blue hover:text-retail-blue"
              aria-label="Scroll to previous products"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              className="grid h-11 w-11 place-items-center rounded-xl border-2 border-slate-200 text-lg text-navy transition hover:border-retail-blue hover:text-retail-blue"
              aria-label="Scroll to next products"
            >
              ›
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {bestSellers.map((p) => (
            <div key={p.id} className="w-[16rem] shrink-0 snap-start sm:w-[17.5rem]">
              <ProductCard product={p} compact />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
