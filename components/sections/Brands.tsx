import { brands } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

function Row({ items, reverse = false }: { items: typeof brands; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="group relative flex overflow-hidden py-3" role="presentation">
      <div
        className={`flex shrink-0 gap-4 pr-4 ${
          reverse ? 'animate-marquee-slow' : 'animate-marquee'
        } group-hover:[animation-play-state:paused]`}
      >
        {doubled.map((b, i) => (
          <span
            key={`${b.name}-${i}`}
            className="grid h-20 w-40 shrink-0 place-items-center rounded-2xl border border-slate-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-retail-blue/40 hover:shadow-glow"
          >
            <span className={`bg-gradient-to-r ${b.tone} bg-clip-text text-xl font-black tracking-tight text-transparent`}>
              {b.name}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Brands() {
  const half = Math.ceil(brands.length / 2);
  return (
    <section id="brands" className="section overflow-hidden bg-white">
      <div className="container-xl">
        <SectionHeading
          eyebrow="Featured Brands"
          title="Authorized Partner For"
          highlight="100+ Global Brands"
          subtitle="Every product is genuine, brand-authorized stock with full manufacturer warranty and original invoice."
        />
      </div>

      <Reveal className="mt-12">
        <Row items={brands.slice(0, half)} />
        <Row items={brands.slice(half)} reverse />
      </Reveal>

      <div className="container-xl mt-8 text-center">
        <p className="text-sm text-slate-500">
          …and 85+ more brands including Bosch, Haier, Hitachi, Daikin, Blue Star, Philips, Canon, Nikon, HyperX and Logitech.
        </p>
      </div>
    </section>
  );
}
