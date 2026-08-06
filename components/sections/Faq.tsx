'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { faqs } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { WA_DEFAULT } from '@/lib/site';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section bg-mist">
      <div className="container-xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions Customers"
          highlight="Ask Us Every Day"
          subtitle="Still unsure about something? Message us on WhatsApp — we usually reply within a few minutes."
        />

        <Reveal className="mx-auto mt-12 max-w-3xl space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                  isOpen ? 'border-retail-blue/40 shadow-glow' : 'border-slate-200 shadow-card'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-extrabold text-navy sm:text-base">{f.q}</span>
                    <span
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-sm font-black transition-all duration-300 ${
                        isOpen ? 'rotate-45 bg-retail-blue text-white' : 'bg-mist text-slate-500'
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`faq-panel-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{f.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>

        <Reveal className="mt-8 text-center">
          <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            💬 Ask Us Anything On WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}
