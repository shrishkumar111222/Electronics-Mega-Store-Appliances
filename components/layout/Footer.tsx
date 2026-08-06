'use client';

import { useState } from 'react';
import { site } from '@/lib/site';

const columns = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Shop By Category', href: '#categories' },
      { label: "Today's Deals", href: '#deals' },
      { label: 'Best Sellers', href: '#bestsellers' },
      { label: 'Compare Products', href: '#compare' },
      { label: 'Store Gallery', href: '#gallery' },
      { label: 'Customer Reviews', href: '#reviews' },
    ],
  },
  {
    title: 'Categories',
    links: [
      { label: 'Smartphones', href: '#smartphones' },
      { label: 'Laptops & Computers', href: '#laptops' },
      { label: 'Televisions', href: '#televisions' },
      { label: 'Home Appliances', href: '#appliances' },
      { label: 'Smart Home Devices', href: '#smart-home' },
      { label: 'Audio & Accessories', href: '#accessories' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'EMI & Finance', href: '#emi' },
      { label: 'Delivery & Installation', href: '#services' },
      { label: 'After-Sales Support', href: '#services' },
      { label: 'Buying Guides', href: '#blog' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Contact Us', href: '#contact' },
    ],
  },
];

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-navy text-slate-300">
      <div className="container-xl py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(3,1fr)_1.3fr]">
          {/* brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient text-lg font-black text-white">
                ⚡
              </span>
              <span className="text-lg font-extrabold text-white">
                Volt<span className="text-retail-blueLight">Mart</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              {site.tagline}. An authorized multi-brand retailer with 10,000+ products, 100+ brands and 15 years
              of trust — under one roof.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <a href={`tel:${site.phone}`} className="block hover:text-white">
                📞 {site.phoneDisplay}
              </a>
              <a href={`mailto:${site.email}`} className="block hover:text-white">
                ✉️ {site.email}
              </a>
              <p>📍 {site.address.street}, {site.address.locality}</p>
              <p>🕒 {site.hours}</p>
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm transition-colors hover:text-offer-orange">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* newsletter */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">Newsletter</h3>
            <p className="mt-4 text-sm">
              Get deal alerts, new arrivals and festive offers straight to your inbox.
            </p>
            <form
              className="mt-4 space-y-2"
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
            >
              <label htmlFor="newsletter" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-xl border-2 border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-retail-blueLight focus:outline-none"
              />
              <button type="submit" className="btn-offer w-full !py-2.5 !text-xs">
                Subscribe
              </button>
              <p aria-live="polite" className="text-xs text-success">
                {subscribed ? '✓ Subscribed — demo form, connect your mailing list on launch.' : ''}
              </p>
            </form>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-white">Follow Us</p>
              <ul className="mt-3 flex gap-2">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-white/5 text-xs font-bold uppercase transition-all hover:-translate-y-0.5 hover:border-offer-orange hover:text-offer-orange"
                    >
                      {s.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-xl flex flex-col items-center justify-between gap-3 py-6 text-xs sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            Demo website for electronics &amp; home appliance businesses · Websites from {site.demoPrice} ·{' '}
            <a href={`tel:${site.phone}`} className="font-semibold text-offer-orange hover:underline">
              {site.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
