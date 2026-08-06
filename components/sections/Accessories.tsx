import { accessories } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stagger, StaggerItem } from '@/components/ui/Reveal';
import { waLink } from '@/lib/site';

export function Accessories() {
  return (
    <section id="accessories" className="section bg-mist">
      <div className="container-xl">
        <SectionHeading
          eyebrow="Accessories & Audio"
          title="Everything That"
          highlight="Completes Your Setup"
          subtitle="Audio, wearables, power, storage and connectivity — genuine accessories with warranty, never local duplicates."
        />

        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {accessories.map((a) => (
            <StaggerItem key={a.name}>
              <a
                href={waLink(`Hi! I'd like to see your range of ${a.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-retail-blue/40 hover:shadow-glow"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-gradient-soft text-2xl transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
                  {a.emoji}
                </span>
                <span>
                  <span className="block text-sm font-bold text-navy">{a.name}</span>
                  <span className="mt-0.5 block text-xs text-slate-500">{a.count}</span>
                </span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
