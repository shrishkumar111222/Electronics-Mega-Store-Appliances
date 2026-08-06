'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { navigation } from '@/lib/data';
import { site, WA_DEFAULT } from '@/lib/site';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const searchHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi! I'm looking for: ${query || 'a product'}. Do you have it in stock?`,
  )}`;

  return (
    <header className="sticky top-0 z-50">
      {/* Top utility bar */}
      <div className="hidden bg-navy text-white lg:block">
        <div className="container-xl flex h-10 items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <a href={`tel:${site.phone}`} className="flex items-center gap-1.5 hover:text-offer-orange">
              <span aria-hidden="true">📞</span> {site.phoneDisplay}
            </a>
            <span className="flex items-center gap-1.5 text-slate-300">
              <span aria-hidden="true">📍</span> {site.address.street}, {site.address.locality}
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <span aria-hidden="true">🕒</span> {site.hours}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="rounded-full bg-success/15 px-3 py-1 font-semibold text-success">
              Authorized Multi-Brand Retailer
            </span>
            <a href="#emi" className="font-semibold text-offer-orange hover:underline">
              No Cost EMI Available →
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`border-b bg-white/95 backdrop-blur transition-shadow ${
          scrolled ? 'border-slate-200 shadow-[0_10px_30px_-20px_rgba(15,23,42,.5)]' : 'border-transparent'
        }`}
      >
        <div className="container-xl flex h-16 items-center gap-4 lg:h-[4.5rem]">
          <a href="#top" className="flex shrink-0 items-center gap-2.5" aria-label={`${site.name} home`}>
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient text-lg font-black text-white shadow-lift">
              ⚡
            </span>
            <span className="leading-tight">
              <span className="block text-base font-extrabold tracking-tight text-navy sm:text-lg">
                Volt<span className="text-retail-blue">Mart</span>
              </span>
              <span className="hidden text-[10px] font-semibold uppercase tracking-[.16em] text-slate-500 sm:block">
                Electronics Mega Store
              </span>
            </span>
          </a>

          {/* Search */}
          <form
            className="hidden flex-1 items-center md:flex"
            onSubmit={(e) => {
              e.preventDefault();
              window.open(searchHref, '_blank', 'noopener');
            }}
            role="search"
          >
            <label htmlFor="site-search" className="sr-only">
              Search products
            </label>
            <div className="flex w-full items-center overflow-hidden rounded-xl border-2 border-slate-200 bg-mist focus-within:border-retail-blue">
              <input
                id="site-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 10,000+ products — iPhone, OLED TV, inverter AC…"
                className="w-full bg-transparent px-4 py-2.5 text-sm outline-none placeholder:text-slate-400"
              />
              <button type="submit" className="bg-retail-blue px-4 py-2.5 text-sm font-bold text-white hover:bg-retail-blueDark">
                Search
              </button>
            </div>
          </form>

          <div className="ml-auto flex items-center gap-2">
            <a href="#categories" className="btn-primary hidden !px-4 xl:inline-flex">
              🛒 Shop Collection
            </a>
            <a href="#deals" className="btn-offer hidden !px-4 lg:inline-flex">
              🔥 Today&apos;s Deals
            </a>
            <a
              href={WA_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp hidden !px-4 sm:inline-flex"
            >
              💬 WhatsApp Order
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-xl border-2 border-slate-200 text-navy lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <span className="space-y-1">
                <span className="block h-0.5 w-5 bg-current" />
                <span className="block h-0.5 w-5 bg-current" />
                <span className="block h-0.5 w-5 bg-current" />
              </span>
            </button>
          </div>
        </div>

        {/* Mega nav */}
        <nav className="hidden border-t border-slate-100 lg:block" aria-label="Primary">
          <div className="container-xl" onMouseLeave={() => setOpenMenu(null)}>
            <ul className="flex items-center gap-1">
              {navigation.map((item) => (
                <li key={item.label} className="relative">
                  <a
                    href={item.href}
                    onMouseEnter={() => setOpenMenu(item.columns ? item.label : null)}
                    onFocus={() => setOpenMenu(item.columns ? item.label : null)}
                    className="flex items-center gap-1 px-3 py-3 text-sm font-semibold text-slate-700 transition-colors hover:text-retail-blue"
                  >
                    {item.label}
                    {item.columns ? <span className="text-[10px] text-slate-400">▾</span> : null}
                  </a>

                  <AnimatePresence>
                    {item.columns && openMenu === item.label ? (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-0 top-full z-50 w-[62rem] max-w-[92vw] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-glow"
                      >
                        <div className="grid grid-cols-5">
                          {item.columns.map((col) => (
                            <div key={col.title} className="border-r border-slate-100 p-5 last:border-r-0">
                              <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-retail-blue">
                                {col.title}
                              </p>
                              <ul className="space-y-2">
                                {col.links.map((link) => (
                                  <li key={link.label}>
                                    <a
                                      href={link.href}
                                      className="text-sm text-slate-600 transition-colors hover:text-navy hover:underline"
                                    >
                                      {link.label}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                          {item.featured ? (
                            <div className="bg-brand-gradient-soft p-5">
                              <p className="text-sm font-extrabold text-navy">{item.featured.title}</p>
                              <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.featured.text}</p>
                              <a href={item.featured.href} className="btn-offer mt-4 !px-4 !py-2 !text-xs">
                                {item.featured.cta}
                              </a>
                            </div>
                          ) : null}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-navy/60 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              className="fixed right-0 top-0 z-50 flex h-full w-[85%] max-w-sm flex-col overflow-y-auto bg-white p-5 lg:hidden"
              role="dialog"
              aria-label="Mobile navigation"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-lg font-extrabold text-navy">Menu</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-xl border-2 border-slate-200 text-xl"
                  aria-label="Close menu"
                >
                  ✕
                </button>
              </div>

              <ul className="space-y-1">
                {navigation.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-4 py-3 text-base font-semibold text-navy hover:bg-mist"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6 grid gap-2">
                <a href="#categories" onClick={() => setMobileOpen(false)} className="btn-primary w-full">
                  🛒 Shop Collection
                </a>
                <a href="#deals" onClick={() => setMobileOpen(false)} className="btn-offer w-full">
                  🔥 Today&apos;s Deals
                </a>
                <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">
                  💬 WhatsApp Order
                </a>
                <a href={`tel:${site.phone}`} className="btn-ghost w-full">
                  📞 {site.phoneDisplay}
                </a>
              </div>

              <p className="mt-6 rounded-xl bg-mist p-4 text-xs leading-relaxed text-slate-600">
                <strong className="block text-navy">{site.address.street}</strong>
                {site.address.locality}, {site.address.region} {site.address.postalCode}
                <span className="mt-2 block">{site.hours}</span>
              </p>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
