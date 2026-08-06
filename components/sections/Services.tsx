import { services } from '@/lib/data';
import { site, waLink } from '@/lib/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, Stagger, StaggerItem } from '@/components/ui/Reveal';

export function Services() {
  return (
    <section id="services" className="section bg-mist">
      <div className="container-xl">
        <SectionHeading
          eyebrow="Delivery & Installation"
          title="We Don't Stop At"
          highlight="The Billing Counter"
          subtitle="Delivery, installation, demo and after-sales service handled by our own team — one number for everything."
        />

        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <StaggerItem key={s.title}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-2 hover:border-retail-blue/40 hover:shadow-glow">
                <span className="absolute right-5 top-4 text-4xl font-black text-slate-100 transition-colors group-hover:text-retail-blue/10">
                  0{i + 1}
                </span>
                <span className="relative inline-grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient-soft text-2xl" aria-hidden="true">
                  {s.emoji}
                </span>
                <h3 className="relative mt-4 text-base font-extrabold text-navy">{s.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-navy p-6 text-white sm:flex-row">
          <p className="text-sm text-slate-300">
            <strong className="block text-base text-white">Need service on a product you already own?</strong>
            Call our service desk — {site.phoneDisplay} · {site.hours}
          </p>
          <div className="flex shrink-0 gap-2">
            <a href={`tel:${site.phone}`} className="btn-offer">
              📞 Call Service Desk
            </a>
            <a
              href={waLink('Hi! I need after-sales service support for a product I purchased.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              💬 WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
