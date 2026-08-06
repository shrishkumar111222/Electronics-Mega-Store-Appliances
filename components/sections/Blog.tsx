import { blogPosts } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, Stagger, StaggerItem } from '@/components/ui/Reveal';
import { waLink } from '@/lib/site';

export function Blog() {
  return (
    <section id="blog" className="section bg-white">
      <div className="container-xl">
        <SectionHeading
          eyebrow="Tech Blog & Buying Guides"
          title="Buy Smarter With"
          highlight="Expert Buying Guides"
          subtitle="Honest, jargon-free guides written by our product specialists — the same advice we give across the counter."
        />

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((p) => (
            <StaggerItem key={p.title}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-2 hover:border-retail-blue/40 hover:shadow-glow">
                <div className={`relative grid h-36 place-items-center bg-gradient-to-br ${p.tone}`}>
                  <span className="text-5xl transition-transform duration-500 group-hover:scale-110" aria-hidden="true">
                    {p.emoji}
                  </span>
                  <span className="absolute left-3 top-3 rounded-lg bg-black/30 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
                    {p.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-extrabold leading-snug text-navy transition-colors group-hover:text-retail-blue">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-500">
                    {p.date} · {p.read}
                  </p>
                  <span className="mt-auto pt-4 text-sm font-bold text-retail-blue">Read guide →</span>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-mist p-6 sm:flex-row">
          <p className="text-sm text-slate-600">
            <strong className="block text-base text-navy">Download our full product catalogue (PDF)</strong>
            10,000+ products, current pricing, EMI plans and warranty terms — delivered instantly on WhatsApp.
          </p>
          <a
            href={waLink('Hi! Please send me the latest product catalogue PDF.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary shrink-0"
          >
            📥 Download Catalogue
          </a>
        </Reveal>
      </div>
    </section>
  );
}
