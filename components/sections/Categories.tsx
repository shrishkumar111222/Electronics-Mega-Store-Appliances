import { categories } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stagger, StaggerItem } from '@/components/ui/Reveal';

export function Categories() {
  return (
    <section id="categories" className="section bg-white">
      <div className="container-xl">
        <SectionHeading
          eyebrow="Shop By Category"
          title="Every Category You Need,"
          highlight="All In One Store"
          subtitle="From flagship smartphones to full home appliance packages — browse 10,000+ products across 100+ authorized brands."
        />

        <Stagger className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((c) => (
            <StaggerItem key={c.name}>
              <a
                href={c.href}
                className="group relative block h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-card transition-all duration-300 hover:-translate-y-2 hover:border-transparent hover:shadow-glow"
              >
                <span
                  className={`absolute inset-0 bg-gradient-to-br ${c.tone} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                  aria-hidden="true"
                />
                <span className="relative block">
                  <span className="inline-grid h-14 w-14 place-items-center rounded-2xl bg-mist text-3xl transition-all duration-300 group-hover:scale-110 group-hover:bg-white/20" aria-hidden="true">
                    {c.emoji}
                  </span>
                  <span className="mt-3 block text-sm font-bold text-navy transition-colors group-hover:text-white">
                    {c.name}
                  </span>
                  <span className="mt-1 block text-[11px] font-semibold text-slate-500 transition-colors group-hover:text-white/85">
                    {c.count}
                  </span>
                  <span className="mt-3 inline-block text-[11px] font-bold text-retail-blue opacity-0 transition-opacity duration-300 group-hover:text-white group-hover:opacity-100">
                    Explore →
                  </span>
                </span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
