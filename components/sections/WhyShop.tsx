import { whyShop } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stagger, StaggerItem } from '@/components/ui/Reveal';

export function WhyShop() {
  return (
    <section id="why-us" className="section bg-mist">
      <div className="container-xl">
        <SectionHeading
          eyebrow="Why Shop With Us"
          title="15 Years Of Trust,"
          highlight="50,000+ Happy Customers"
          subtitle="We compete with online marketplaces on price — and beat them on service, warranty support and honest advice."
        />

        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyShop.map((w) => (
            <StaggerItem key={w.title}>
              <article className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-2 hover:border-retail-blue/40 hover:shadow-glow">
                <span className="inline-grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient-soft text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" aria-hidden="true">
                  {w.emoji}
                </span>
                <h3 className="mt-4 text-base font-extrabold text-navy">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{w.desc}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
