'use client';

import { useState } from 'react';
import { site, WA_DEFAULT } from '@/lib/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

const details = [
  { label: 'Call Us', value: site.phoneDisplay, href: `tel:${site.phone}`, emoji: '📞' },
  { label: 'WhatsApp', value: site.phoneDisplay, href: WA_DEFAULT, emoji: '💬' },
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, emoji: '✉️' },
  {
    label: 'Store Address',
    value: `${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}`,
    href: site.mapDirections,
    emoji: '📍',
  },
  { label: 'Business Hours', value: site.hours, emoji: '🕒' },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="section bg-white">
      <div className="container-xl">
        <SectionHeading
          eyebrow="Contact"
          title="Talk To A"
          highlight="Product Specialist"
          subtitle="Tell us what you're looking for and we'll reply with live stock, the best price and EMI options — usually within minutes."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          {/* details */}
          <Reveal className="space-y-3">
            {details.map((d) => {
              const Wrapper = d.href ? 'a' : 'div';
              return (
                <Wrapper
                  key={d.label}
                  {...(d.href
                    ? { href: d.href, target: d.href.startsWith('http') ? '_blank' : undefined, rel: 'noopener noreferrer' }
                    : {})}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-retail-blue/40 hover:shadow-glow"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-gradient-soft text-xl" aria-hidden="true">
                    {d.emoji}
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {d.label}
                    </span>
                    <span className="mt-0.5 block text-sm font-bold text-navy">{d.value}</span>
                  </span>
                </Wrapper>
              );
            })}

            <div className="rounded-2xl bg-navy p-5 text-white">
              <p className="text-sm font-bold">Prefer to order instantly?</p>
              <p className="mt-1 text-xs text-slate-300">
                Send us the model name on WhatsApp and we&apos;ll confirm stock, price and delivery slot on the same chat.
              </p>
              <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-4 w-full">
                💬 WhatsApp Order Now
              </a>
            </div>
          </Reveal>

          {/* form */}
          <Reveal>
            <form
              className="rounded-2xl border border-slate-200 bg-mist p-6 shadow-card sm:p-8"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <h3 className="text-xl font-extrabold text-navy">Product Inquiry Form</h3>
              <p className="mt-1.5 text-sm text-slate-600">All fields marked * are required.</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Input id="c-name" label="Full name *" placeholder="Your name" />
                <Input id="c-phone" label="Mobile number *" type="tel" placeholder="10-digit mobile" />
                <Input id="c-email" label="Email" type="email" placeholder="you@example.com" required={false} />
                <div>
                  <label htmlFor="c-category" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Product category *
                  </label>
                  <select
                    id="c-category"
                    required
                    className="w-full rounded-xl border-2 border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-retail-blue focus:outline-none"
                  >
                    <option value="">Select a category</option>
                    <option>Smartphones</option>
                    <option>Laptops & Computers</option>
                    <option>Televisions</option>
                    <option>Home Appliances</option>
                    <option>Smart Home Devices</option>
                    <option>Audio & Accessories</option>
                    <option>Gaming Products</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="c-message" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    What are you looking for? *
                  </label>
                  <textarea
                    id="c-message"
                    required
                    rows={4}
                    placeholder="e.g. 65 inch OLED TV under ₹2,00,000 with wall mount and installation"
                    className="w-full rounded-xl border-2 border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-retail-blue focus:outline-none"
                  />
                </div>
                <label className="flex items-start gap-2 text-xs text-slate-600 sm:col-span-2">
                  <input type="checkbox" className="mt-0.5 h-4 w-4 accent-retail-blue" defaultChecked />
                  Send me deal alerts and new arrival updates on WhatsApp.
                </label>
              </div>

              <button type="submit" className="btn-primary mt-6 w-full !py-3.5 !text-base">
                📩 Send My Inquiry
              </button>

              <p aria-live="polite" className="mt-3 text-xs">
                {sent ? (
                  <span className="block rounded-xl bg-success/10 px-4 py-3 font-semibold text-success">
                    ✓ Thanks! Your inquiry has been recorded. Our specialist will contact you shortly. (Demo form —
                    hook it up to email, WhatsApp API or your CRM when the site goes live.)
                  </span>
                ) : (
                  <span className="text-slate-500">
                    We respond to every inquiry within business hours: {site.hours}.
                  </span>
                )}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Input({
  id,
  label,
  type = 'text',
  placeholder,
  required = true,
}: {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border-2 border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-retail-blue focus:outline-none"
      />
    </div>
  );
}
