import { smartHome } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stagger, StaggerItem, Reveal } from '@/components/ui/Reveal';
import { waLink } from '@/lib/site';

export function SmartHome() {
  return (
    <section id="smart-home" className="section relative overflow-hidden bg-navy-gradient text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-retail-blue/30 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-offer-orange/20 blur-[120px]" />
      </div>

      <div className="container-xl relative">
        <SectionHeading
          light
          eyebrow="Smart Home Devices"
          title="Build A Smarter Home,"
          highlight="One Device At A Time"
          subtitle="Voice control, security, automation and lighting — with professional installation and free in-home setup by our smart home specialists."
        />

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {smartHome.map((s) => (
            <StaggerItem key={s.name}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-white/12 bg-white/[.06] p-6 backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:border-white/30 hover:bg-white/[.11]">
                <span
                  className={`absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br ${s.tone} opacity-25 blur-2xl transition-opacity duration-300 group-hover:opacity-50`}
                  aria-hidden="true"
                />
                <span className="relative inline-grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-3xl transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
                  {s.emoji}
                </span>
                <h3 className="relative mt-4 text-lg font-extrabold">{s.name}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-slate-300">{s.desc}</p>
                <ul className="relative mt-4 flex flex-wrap gap-2">
                  {s.items.map((i) => (
                    <li key={i} className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-slate-200">
                      {i}
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink(`Hi! I'm interested in ${s.name} for my home. Can you share options and installation charges?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mt-5 inline-flex text-sm font-bold text-offer-orange hover:underline"
                >
                  Get a smart home quote →
                </a>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[.07] p-6 sm:flex-row">
          <p className="text-sm text-slate-200">
            <strong className="block text-base text-white">Free smart home consultation at your address</strong>
            Our specialist maps your rooms and recommends a package that fits your budget.
          </p>
          <a href="#contact" className="btn-offer shrink-0">
            Book Free Consultation
          </a>
        </Reveal>
      </div>
    </section>
  );
}
