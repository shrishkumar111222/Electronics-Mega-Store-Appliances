import { beforeAfter } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { WA_DEMO, site } from '@/lib/site';

export function BeforeAfter() {
  return (
    <section id="before-after" className="section bg-white">
      <div className="container-xl">
        <SectionHeading
          eyebrow="For Store Owners"
          title="Your Electronics Store"
          highlight="Before vs After A Website"
          subtitle="This page is a live demo of what your own store could look like online. Here's the difference it makes."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal className="rounded-3xl border-2 border-red-200 bg-red-50/60 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-red-500 text-xl text-white" aria-hidden="true">
                ✕
              </span>
              <h3 className="text-xl font-extrabold text-red-700">Without A Website</h3>
            </div>
            <ul className="mt-6 space-y-3">
              {beforeAfter.before.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-red-200 text-[10px] font-black text-red-700" aria-hidden="true">
                    ✕
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="rounded-3xl border-2 border-success/40 bg-success/5 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-success text-xl text-white" aria-hidden="true">
                ✓
              </span>
              <h3 className="text-xl font-extrabold text-green-700">With This Website</h3>
            </div>
            <ul className="mt-6 space-y-3">
              {beforeAfter.after.map((a) => (
                <li key={a} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success/25 text-[10px] font-black text-green-700" aria-hidden="true">
                    ✓
                  </span>
                  {a}
                </li>
              ))}
            </ul>
            <a href={WA_DEMO} target="_blank" rel="noopener noreferrer" className="btn-primary mt-7 w-full">
              Get This Website From {site.demoPrice}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
