'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { compareSets } from '@/lib/data';
import { waLink } from '@/lib/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { useCompare } from '@/components/ui/CompareProvider';

export function Compare() {
  const [active, setActive] = useState(compareSets[0].key);
  const set = compareSets.find((s) => s.key === active)!;
  const tray = useCompare();

  return (
    <section id="compare" className="section bg-white">
      <div className="container-xl">
        <SectionHeading
          eyebrow="Product Comparison Center"
          title="Compare Before You Buy,"
          highlight="Side By Side"
          subtitle="Specifications, real-world differences and an honest recommendation — the same advice our floor staff gives in store."
        />

        <Reveal className="mt-8 flex flex-wrap justify-center gap-2">
          {compareSets.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setActive(s.key)}
              aria-pressed={active === s.key}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                active === s.key
                  ? 'bg-navy text-white shadow-lift'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-retail-blue hover:text-retail-blue'
              }`}
            >
              {s.label}
            </button>
          ))}
        </Reveal>

        {tray.items.length > 0 ? (
          <p className="mt-6 rounded-xl bg-brand-gradient-soft px-4 py-3 text-center text-sm font-semibold text-navy">
            You selected {tray.items.map((i) => i.name).join(', ')} for comparison —{' '}
            <a
              href={waLink(
                `Hi! Please compare these products for me: ${tray.items.map((i) => `${i.brand} ${i.name}`).join(', ')}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="text-retail-blue underline"
            >
              get a personalised comparison on WhatsApp
            </a>
            .
          </p>
        ) : null}

        <motion.div
          key={set.key}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-8 overflow-hidden rounded-2xl border border-slate-200 shadow-card"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[42rem] border-collapse text-sm">
              <caption className="sr-only">Comparison of {set.label}</caption>
              <thead>
                <tr className="bg-navy text-white">
                  <th scope="col" className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider">
                    Feature
                  </th>
                  {set.items.map((item) => (
                    <th key={item} scope="col" className="px-5 py-4 text-left text-sm font-extrabold">
                      {item}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {set.rows.map((row, i) => (
                  <tr key={row.feature} className={i % 2 ? 'bg-mist' : 'bg-white'}>
                    <th scope="row" className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                      {row.feature}
                    </th>
                    {row.values.map((v, j) => (
                      <td key={`${row.feature}-${j}`} className="px-5 py-3.5 font-semibold text-navy">
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-4 border-t border-slate-200 bg-brand-gradient-soft p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-semibold text-navy">
              <span className="mr-1" aria-hidden="true">💡</span>
              {set.recommendation}
            </p>
            <a
              href={waLink(`Hi! Help me choose between: ${set.items.join(' vs ')}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp shrink-0 !px-4 !py-2.5 !text-xs"
            >
              💬 Ask An Expert
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
