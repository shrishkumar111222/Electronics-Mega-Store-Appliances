'use client';

import { useEffect, useState } from 'react';
import { deals } from '@/lib/data';
import { waLink } from '@/lib/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, Stagger, StaggerItem } from '@/components/ui/Reveal';

function useMidnightCountdown() {
  const [left, setLeft] = useState<{ h: string; m: string; s: string } | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now);
      end.setHours(23, 59, 59, 999);
      const diff = Math.max(0, end.getTime() - now.getTime());
      const h = Math.floor(diff / 3_600_000);
      const m = Math.floor((diff % 3_600_000) / 60_000);
      const s = Math.floor((diff % 60_000) / 1000);
      setLeft({
        h: String(h).padStart(2, '0'),
        m: String(m).padStart(2, '0'),
        s: String(s).padStart(2, '0'),
      });
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  return left;
}

export function Deals() {
  const left = useMidnightCountdown();
  const [sent, setSent] = useState(false);

  return (
    <section id="deals" className="section bg-mist">
      <div className="container-xl">
        <SectionHeading
          eyebrow="Daily Deals"
          title="Today's"
          highlight="Best Deals"
          subtitle="Flash sales refreshed every morning at 10 AM. Claim a coupon on WhatsApp and we'll hold your product at the counter."
        />

        {/* countdown */}
        <Reveal className="mx-auto mt-8 flex w-fit items-center gap-3 rounded-2xl bg-navy px-6 py-4 text-white shadow-glow">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Deals reset in</span>
          <div className="flex items-center gap-1.5 font-mono text-2xl font-black">
            {left ? (
              <>
                <TimeBox v={left.h} l="HRS" />
                <span className="text-offer-orange">:</span>
                <TimeBox v={left.m} l="MIN" />
                <span className="text-offer-orange">:</span>
                <TimeBox v={left.s} l="SEC" />
              </>
            ) : (
              <span className="text-base font-semibold text-slate-400">Loading…</span>
            )}
          </div>
        </Reveal>

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {deals.map((d) => (
            <StaggerItem key={d.code}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-glow">
                <div className={`relative h-32 bg-gradient-to-br ${d.tone} p-4 text-white`}>
                  <span className="absolute right-3 top-3 rounded-lg bg-black/25 px-2 py-1 text-[10px] font-black uppercase tracking-wider backdrop-blur">
                    Limited Time
                  </span>
                  <span className="text-4xl transition-transform duration-500 group-hover:scale-110" aria-hidden="true">
                    {d.emoji}
                  </span>
                  <p className="mt-2 text-3xl font-black leading-none">
                    {d.off} <span className="text-sm font-bold uppercase">off</span>
                  </p>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-sm font-extrabold text-navy">{d.title}</h3>
                  <p className="mt-1 text-xs text-slate-600">{d.product}</p>
                  <p className="mt-3 text-[11px] font-bold text-success">✓ {d.note}</p>

                  <div className="mt-4 rounded-xl border border-dashed border-offer-orange/50 bg-offer-orange/5 px-3 py-2 text-center">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Coupon Code</span>
                    <p className="font-mono text-base font-black text-offer-orange">{d.code}</p>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                      <span>Stock claimed</span>
                      <span>{d.stock}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-brand-gradient transition-[width] duration-1000"
                        style={{ width: `${d.stock}%` }}
                      />
                    </div>
                  </div>

                  <a
                    href={waLink(`Hi! I want to claim the deal "${d.title}" using coupon ${d.code}. Please confirm availability.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-offer mt-5 w-full !py-2.5 !text-xs"
                  >
                    Claim Offer
                  </a>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Deals lead capture */}
        <Reveal className="mt-12 overflow-hidden rounded-3xl bg-navy-gradient p-6 text-white sm:p-10">
          <div className="grid items-center gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h3 className="text-2xl font-extrabold sm:text-3xl">Get tomorrow&apos;s deals before anyone else</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Drop your number and we&apos;ll send you the daily deal list, festive offers and price-drop
                alerts on WhatsApp. No spam — just genuine offers from the showroom floor.
              </p>
            </div>
            <form
              className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <label htmlFor="deal-phone" className="sr-only">
                Mobile number
              </label>
              <input
                id="deal-phone"
                type="tel"
                required
                pattern="[0-9+ ]{8,15}"
                placeholder="Your WhatsApp number"
                className="w-full rounded-xl border-2 border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-offer-orange focus:outline-none"
              />
              <button type="submit" className="btn-offer shrink-0">
                🔥 Send Me Deals
              </button>
              <p aria-live="polite" className="sr-only">
                {sent ? 'Thank you, we will contact you on WhatsApp.' : ''}
              </p>
            </form>
          </div>
          {sent ? (
            <p className="mt-4 rounded-xl bg-success/15 px-4 py-3 text-sm font-semibold text-success">
              ✓ You&apos;re on the list! This is a demo form — connect it to WhatsApp, email or your CRM on launch.
            </p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}

function TimeBox({ v, l }: { v: string; l: string }) {
  return (
    <span className="flex flex-col items-center">
      <span className="rounded-lg bg-white/10 px-3 py-1.5 tabular-nums">{v}</span>
      <span className="mt-1 text-[9px] font-sans font-bold tracking-wider text-slate-400">{l}</span>
    </span>
  );
}
