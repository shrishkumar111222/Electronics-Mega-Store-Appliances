import { stats } from '@/lib/data';
import { Counter } from '@/components/ui/Counter';
import { Stagger, StaggerItem } from '@/components/ui/Reveal';

export function Stats() {
  return (
    <section className="relative -mt-10 pb-4" aria-label="Store highlights">
      <div className="container-xl">
        <Stagger className="grid grid-cols-2 gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-glow sm:grid-cols-3 lg:grid-cols-5 lg:p-8">
          {stats.map((s) => (
            <StaggerItem key={s.label} className="text-center">
              <span className="mb-2 inline-grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient-soft text-xl" aria-hidden="true">
                {s.emoji}
              </span>
              <p className="text-2xl font-black text-navy sm:text-3xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">{s.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
