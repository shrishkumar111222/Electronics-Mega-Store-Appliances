'use client';

import { motion } from 'framer-motion';
import type { Product } from '@/lib/data';
import { waLink } from '@/lib/site';
import { Stars } from './Stars';
import { useCompare } from './CompareProvider';

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const compare = useCompare();
  const selected = compare.has(product.id);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-colors hover:border-retail-blue/40 hover:shadow-glow"
    >
      <div className={`thumb ${compact ? 'h-36' : 'h-44'} m-3 mb-0`}>
        <div
          className={`absolute inset-0 bg-gradient-to-br ${product.tone} opacity-[0.14] transition-opacity duration-300 group-hover:opacity-25`}
          aria-hidden="true"
        />
        <span
          className="relative text-5xl transition-transform duration-500 group-hover:scale-110"
          aria-hidden="true"
        >
          {product.emoji}
        </span>
        {product.badge ? (
          <span className="absolute left-2 top-2 rounded-md bg-navy px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            {product.badge}
          </span>
        ) : null}
        {product.discount ? (
          <span className="absolute right-2 top-2 rounded-md bg-offer-orange px-2 py-1 text-[10px] font-extrabold text-white">
            {product.discount}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-retail-blue">{product.brand}</p>
          <h3 className="mt-0.5 text-base font-bold leading-snug text-navy">{product.name}</h3>
        </div>

        <ul className="space-y-1 text-xs text-slate-600">
          {product.specs.slice(0, compact ? 2 : 4).map((spec) => (
            <li key={spec} className="flex items-start gap-1.5">
              <span className="mt-[3px] block h-1.5 w-1.5 shrink-0 rounded-full bg-retail-blue/60" aria-hidden="true" />
              {spec}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Stars rating={product.rating} />
          <span className="font-semibold text-navy">{product.rating.toFixed(1)}</span>
          <span>({product.reviews.toLocaleString('en-IN')})</span>
        </div>

        <div className="mt-auto">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-extrabold text-navy">{product.price}</span>
            {product.mrp ? <span className="text-xs text-slate-400 line-through">{product.mrp}</span> : null}
          </div>
          <p className="mt-0.5 text-[11px] font-semibold text-success">No Cost EMI available · In stock</p>

          <div className="mt-3 flex gap-2">
            <a
              href={waLink(`Hi! I'd like to enquire about the ${product.brand} ${product.name} (${product.price}). Is it in stock?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex-1 !px-3 !py-2.5 !text-xs"
            >
              Enquire Now
            </a>
            <button
              type="button"
              onClick={() =>
                compare.toggle({
                  id: product.id,
                  name: product.name,
                  brand: product.brand,
                  emoji: product.emoji,
                })
              }
              aria-pressed={selected}
              className={`btn !px-3 !py-2.5 !text-xs ${
                selected
                  ? 'bg-navy text-white'
                  : 'border-2 border-slate-200 bg-white text-slate-600 hover:border-retail-blue hover:text-retail-blue'
              }`}
            >
              {selected ? '✓ Added' : 'Compare'}
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
