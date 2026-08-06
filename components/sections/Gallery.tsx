import { gallery } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stagger, StaggerItem } from '@/components/ui/Reveal';

export function Gallery() {
  return (
    <section id="gallery" className="section bg-mist">
      <div className="container-xl">
        <SectionHeading
          eyebrow="Store Gallery"
          title="Step Inside Our"
          highlight="12,000 sq ft Showroom"
          subtitle="Six dedicated zones, live product demos and brand experience corners — see, touch and test before you buy."
        />

        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((g, i) => (
            <StaggerItem key={g.title} className={i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}>
              <figure
                className={`group relative flex h-56 flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br ${g.tone} p-6 text-white shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-glow`}
              >
                <span
                  className="absolute right-4 top-4 text-6xl opacity-25 transition-all duration-500 group-hover:scale-125 group-hover:opacity-40"
                  aria-hidden="true"
                >
                  {g.emoji}
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" aria-hidden="true" />
                <figcaption className="relative">
                  <h3 className="text-lg font-extrabold">{g.title}</h3>
                  <p className="mt-1 text-sm text-white/85">{g.desc}</p>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
