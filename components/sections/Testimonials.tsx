import { testimonials } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stagger, StaggerItem } from '@/components/ui/Reveal';
import { Stars } from '@/components/ui/Stars';

export function Testimonials() {
  return (
    <section id="reviews" className="section bg-white">
      <div className="container-xl">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="Rated 4.8 / 5 By"
          highlight="2,400+ Verified Buyers"
          subtitle="Real reviews from customers who bought, installed and lived with their products."
        />

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-retail-blue/40 hover:shadow-glow">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-gradient text-sm font-black text-white">
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-sm font-extrabold text-navy">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.location}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <Stars rating={t.rating} />
                  <span className="rounded-md bg-success/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-success">
                    ✓ Verified Purchase
                  </span>
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">&ldquo;{t.text}&rdquo;</p>

                <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-retail-blue">
                  Purchased: {t.product}
                </p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
