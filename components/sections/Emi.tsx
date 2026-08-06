'use client';

import { useMemo, useState } from 'react';
import { emiOptions, financePartners } from '@/lib/data';
import { waLink } from '@/lib/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, Stagger, StaggerItem } from '@/components/ui/Reveal';

export function Emi() {
  const [amount, setAmount] = useState(60000);
  const [months, setMonths] = useState(9);
  const [sent, setSent] = useState(false);

  const emi = useMemo(() => Math.round(amount / months), [amount, months]);

  return (
    <section id="emi" className="section bg-white">
      <div className="container-xl">
        <SectionHeading
          eyebrow="EMI & Finance"
          title="Buy Today,"
          highlight="Pay In Easy Instalments"
          subtitle="No Cost EMI across 20+ banks and NBFCs, with paperless approval in under 10 minutes right at the billing counter."
        />

        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {emiOptions.map((o) => (
            <StaggerItem key={o.title}>
              <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-retail-blue/40 hover:shadow-glow">
                <span className="inline-grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient-soft text-2xl" aria-hidden="true">
                  {o.emoji}
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-navy">{o.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{o.desc}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        {/* EMI calculator + eligibility form */}
        <Reveal className="mt-12 grid gap-6 rounded-3xl border border-slate-200 bg-mist p-6 shadow-card lg:grid-cols-2 lg:p-10">
          <div>
            <h3 className="text-2xl font-extrabold text-navy">EMI Calculator</h3>
            <p className="mt-2 text-sm text-slate-600">
              Estimate your monthly instalment on a No Cost EMI plan.
            </p>

            <div className="mt-6">
              <div className="flex items-center justify-between text-sm font-semibold text-navy">
                <label htmlFor="emi-amount">Product price</label>
                <span className="text-retail-blue">₹{amount.toLocaleString('en-IN')}</span>
              </div>
              <input
                id="emi-amount"
                type="range"
                min={5000}
                max={300000}
                step={1000}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="mt-2 w-full accent-retail-blue"
              />
            </div>

            <div className="mt-5">
              <span className="text-sm font-semibold text-navy">Tenure</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {[3, 6, 9, 12, 18, 24].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMonths(m)}
                    aria-pressed={months === m}
                    className={`rounded-xl px-4 py-2 text-sm font-bold transition ${
                      months === m
                        ? 'bg-navy text-white shadow-lift'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-retail-blue hover:text-retail-blue'
                    }`}
                  >
                    {m} mo
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-brand-gradient p-[1px]">
              <div className="rounded-2xl bg-white px-5 py-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Your monthly EMI</p>
                <p className="mt-1 text-3xl font-black text-navy">
                  ₹{emi.toLocaleString('en-IN')}
                  <span className="ml-1 text-sm font-bold text-slate-500">/ month × {months}</span>
                </p>
                <p className="mt-1 text-xs font-semibold text-success">
                  ✓ No Cost EMI · zero interest · zero processing fee on select cards
                </p>
              </div>
            </div>
          </div>

          {/* Eligibility form */}
          <form
            className="rounded-2xl border border-slate-200 bg-white p-6"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <h3 className="text-xl font-extrabold text-navy">Check EMI Eligibility</h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Instant pre-approval. Takes less than a minute.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Field id="emi-name" label="Full name" placeholder="Your name" />
              <Field id="emi-phone" label="Mobile number" type="tel" placeholder="10-digit mobile" />
              <Field id="emi-city" label="City" placeholder="Your city" />
              <div>
                <label htmlFor="emi-card" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Payment method
                </label>
                <select
                  id="emi-card"
                  className="w-full rounded-xl border-2 border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-retail-blue focus:outline-none"
                >
                  <option>Credit Card EMI</option>
                  <option>Debit Card EMI</option>
                  <option>Cardless / Bajaj Finserv</option>
                  <option>Consumer Loan (NBFC)</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="emi-product" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Product you&apos;re interested in
                </label>
                <input
                  id="emi-product"
                  className="w-full rounded-xl border-2 border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-retail-blue focus:outline-none"
                  placeholder="e.g. 65 inch OLED TV, 1.5T inverter AC"
                />
              </div>
            </div>

            <button type="submit" className="btn-primary mt-5 w-full">
              💳 Check My Eligibility
            </button>
            <a
              href={waLink('Hi! I want to check my EMI eligibility for a purchase.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mt-2 w-full"
            >
              💬 Check On WhatsApp Instead
            </a>

            <p aria-live="polite" className="mt-3 text-xs">
              {sent ? (
                <span className="block rounded-xl bg-success/10 px-4 py-3 font-semibold text-success">
                  ✓ Request received. Our finance desk will call you within 15 minutes. (Demo form — connect it to
                  your CRM or WhatsApp API on launch.)
                </span>
              ) : (
                <span className="text-slate-500">
                  We never share your details. Approval subject to bank/NBFC terms.
                </span>
              )}
            </p>
          </form>
        </Reveal>

        {/* partners */}
        <Reveal className="mt-10">
          <p className="text-center text-xs font-bold uppercase tracking-[.16em] text-slate-500">
            Finance & Bank Partners
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {financePartners.map((p) => (
              <span
                key={p}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 shadow-sm transition hover:border-retail-blue hover:text-retail-blue"
              >
                {p}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  type = 'text',
  placeholder,
}: {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-xl border-2 border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-retail-blue focus:outline-none"
      />
    </div>
  );
}
