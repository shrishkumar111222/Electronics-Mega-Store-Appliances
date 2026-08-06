'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { bestSellers, categories } from '@/lib/data';
import { WA_DEFAULT, site } from '@/lib/site';

const trust = [
  { label: '100+ Brands', emoji: '🏆' },
  { label: '50,000+ Customers', emoji: '😊' },
  { label: 'Easy EMI', emoji: '💳' },
  { label: 'Same Day Delivery', emoji: '🚚' },
  { label: 'Authorized Retailer', emoji: '✅' },
];

const banners = [
  { text: 'MEGA WEEKEND SALE · UP TO 55% OFF', tone: 'from-orange-500 to-red-600' },
  { text: 'NO COST EMI ON 20+ BANKS', tone: 'from-blue-600 to-indigo-700' },
  { text: 'FREE SAME-DAY DELIVERY IN CITY', tone: 'from-emerald-500 to-teal-700' },
  { text: 'EXCHANGE YOUR OLD DEVICE · INSTANT QUOTE', tone: 'from-violet-600 to-fuchsia-700' },
];

export function Hero() {
  const [slide, setSlide] = useState(0);
  const [banner, setBanner] = useState(0);
  const featured = bestSellers.slice(0, 4);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % featured.length), 4200);
    return () => clearInterval(t);
  }, [featured.length]);

  useEffect(() => {
    const t = setInterval(() => setBanner((b) => (b + 1) % banners.length), 3000);
    return () => clearInterval(t);
  }, []);

  const current = featured[slide];

  return (
    <section id="top" className="relative overflow-hidden bg-navy-gradient pb-20 pt-14 text-white sm:pt-16 lg:pb-28 lg:pt-20">
      {/* decorative */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-retail-blue/30 blur-[110px]" />
        <div className="absolute -right-20 top-40 h-96 w-96 rounded-full bg-offer-orange/25 blur-[130px]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:56px_56px]" />
      </div>

      <div className="container-xl relative">
        {/* rotating offer banner */}
        <div className="mb-8 flex justify-center lg:justify-start">
          <AnimatePresence mode="wait">
            <motion.span
              key={banner}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.35 }}
              className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${banners[banner].tone} px-5 py-2 text-[11px] font-black uppercase tracking-[.16em] shadow-lg sm:text-xs`}
            >
              🔥 {banners[banner].text}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl leading-[1.08] sm:text-5xl lg:text-[3.75rem]"
            >
              Everything Electronic,{' '}
              <span className="bg-gradient-to-r from-retail-blueLight via-white to-offer-orange bg-clip-text text-transparent">
                Under One Roof
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              Discover smartphones, laptops, televisions, appliances, smart home devices and exclusive
              deals from the world&apos;s leading technology brands — with authorized warranty, easy EMI
              and same-day delivery.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a href="#categories" className="btn-primary !px-6 !py-3.5 !text-base">
                🛒 Shop Collection
              </a>
              <a href="#deals" className="btn-offer !px-6 !py-3.5 !text-base">
                🔥 Today&apos;s Deals
              </a>
              <a
                href={WA_DEFAULT}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp !px-6 !py-3.5 !text-base"
              >
                💬 WhatsApp Order
              </a>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-9 flex flex-wrap gap-x-6 gap-y-3"
            >
              {trust.map((t) => (
                <li key={t.label} className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/10 text-xs" aria-hidden="true">
                    {t.emoji}
                  </span>
                  {t.label}
                </li>
              ))}
            </motion.ul>

            <p className="mt-8 text-xs text-slate-400">
              Visit us: {site.address.street}, {site.address.locality} · {site.hours}
            </p>
          </div>

          {/* Featured product carousel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="rounded-3xl border border-white/15 bg-white/[.06] p-5 backdrop-blur-xl shadow-[0_40px_100px_-40px_rgba(0,0,0,.9)]">
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full bg-offer-orange px-3 py-1 text-[10px] font-black uppercase tracking-wider">
                  Featured Today
                </span>
                <div className="flex gap-1.5" role="tablist" aria-label="Featured products">
                  {featured.map((f, i) => (
                    <button
                      key={f.id}
                      type="button"
                      role="tab"
                      aria-selected={i === slide}
                      aria-label={`Show ${f.name}`}
                      onClick={() => setSlide(i)}
                      className={`h-1.5 rounded-full transition-all ${
                        i === slide ? 'w-6 bg-white' : 'w-2 bg-white/35 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.4 }}
                >
                  <div
                    className={`relative grid h-56 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br ${current.tone}`}
                  >
                    <span className="animate-floaty text-7xl drop-shadow-2xl" aria-hidden="true">
                      {current.emoji}
                    </span>
                    <span className="absolute bottom-3 left-3 rounded-lg bg-black/40 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur">
                      {current.badge}
                    </span>
                  </div>

                  <div className="mt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-offer-orange">
                      {current.brand}
                    </p>
                    <h2 className="mt-1 text-xl font-extrabold">{current.name}</h2>
                    <p className="mt-1 text-xs text-slate-300">{current.specs.join(' · ')}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-2xl font-black">{current.price}</span>
                      <span className="rounded-lg bg-success/20 px-3 py-1 text-xs font-bold text-success">
                        No Cost EMI
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* floating category chips */}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {categories.slice(0, 4).map((c, i) => (
                <motion.a
                  key={c.name}
                  href={c.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  className="rounded-2xl border border-white/10 bg-white/[.06] p-3 text-center backdrop-blur transition hover:border-white/30 hover:bg-white/[.12]"
                >
                  <span className="block text-2xl" aria-hidden="true">
                    {c.emoji}
                  </span>
                  <span className="mt-1 block text-[11px] font-bold">{c.name}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
