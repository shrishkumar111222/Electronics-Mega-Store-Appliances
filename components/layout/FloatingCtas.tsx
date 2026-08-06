'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { site, WA_DEFAULT, WA_DEMO } from '@/lib/site';

export function FloatingCtas() {
  const [show, setShow] = useState(false);
  const [badge, setBadge] = useState(true);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Price badge (desktop) */}
      <AnimatePresence>
        {badge ? (
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            className="fixed bottom-6 left-6 z-40 hidden max-w-[15rem] rounded-2xl border border-slate-200 bg-white p-4 shadow-glow lg:block"
          >
            <button
              type="button"
              onClick={() => setBadge(false)}
              className="absolute right-2 top-2 text-xs text-slate-400 hover:text-navy"
              aria-label="Dismiss offer badge"
            >
              ✕
            </button>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Own a store?</p>
            <p className="mt-1 text-sm font-extrabold leading-snug text-navy">
              Get this website from <span className="text-offer-orange">{site.demoPrice}</span>
            </p>
            <a href={WA_DEMO} target="_blank" rel="noopener noreferrer" className="btn-primary mt-3 w-full !py-2 !text-xs">
              Request FREE Demo
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* WhatsApp floating button */}
      <a
        href={WA_DEFAULT}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-24 right-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_40px_-10px_rgba(37,211,102,.7)] transition-transform hover:scale-110 lg:bottom-6 lg:right-6"
      >
        <span className="absolute inset-0 animate-pulseRing rounded-full bg-[#25D366]" aria-hidden="true" />
        <svg viewBox="0 0 24 24" className="relative h-7 w-7" fill="currentColor" aria-hidden="true">
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15s-.77.96-.94 1.16c-.17.2-.35.22-.65.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.38-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 004.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91C21.95 6.45 17.5 2 12.04 2z" />
        </svg>
      </a>

      {/* Sticky demo button (desktop, on scroll) */}
      <AnimatePresence>
        {show ? (
          <motion.a
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            href={WA_DEMO}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-24 z-40 hidden rounded-full bg-brand-gradient px-5 py-3 text-sm font-bold text-white shadow-glow transition-transform hover:scale-105 lg:inline-flex"
          >
            🚀 Request FREE Website Demo
          </motion.a>
        ) : null}
      </AnimatePresence>

      {/* Mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 gap-px border-t border-slate-200 bg-white lg:hidden">
        <a href={`tel:${site.phone}`} className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-bold text-navy">
          <span className="text-lg" aria-hidden="true">📞</span>
          Call Now
        </a>
        <a
          href={WA_DEFAULT}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-0.5 bg-[#25D366] py-2.5 text-[11px] font-bold text-white"
        >
          <span className="text-lg" aria-hidden="true">💬</span>
          WhatsApp
        </a>
        <a
          href={WA_DEMO}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-0.5 bg-offer-orange py-2.5 text-[11px] font-bold text-white"
        >
          <span className="text-lg" aria-hidden="true">🚀</span>
          Free Demo
        </a>
      </div>
    </>
  );
}
