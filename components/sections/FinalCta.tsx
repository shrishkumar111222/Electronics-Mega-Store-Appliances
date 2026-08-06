import { WA_DEFAULT, WA_DEMO, site } from '@/lib/site';
import { Reveal } from '@/components/ui/Reveal';

export function FinalCta() {
  return (
    <section id="final-cta" className="relative overflow-hidden bg-navy-gradient py-20 text-white lg:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-retail-blue/30 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-offer-orange/25 blur-[120px]" />
      </div>

      <div className="container-xl relative text-center">
        <Reveal className="mx-auto flex max-w-4xl flex-col items-center gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[.14em]">
            Websites Starting From {site.demoPrice}
          </span>

          <h2 className="text-3xl leading-[1.12] sm:text-4xl lg:text-[3.25rem]">
            Turn Your Electronics Store Into A{' '}
            <span className="bg-gradient-to-r from-retail-blueLight via-white to-offer-orange bg-clip-text text-transparent">
              Digital Mega Store
            </span>
          </h2>

          <p className="max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Showcase thousands of products, promote exclusive deals, generate customer inquiries and create a
            modern shopping experience that drives more sales.
          </p>

          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <a href="#categories" className="btn-primary !px-6 !py-3.5 !text-base">
              🛒 Shop Collection
            </a>
            <a href="#deals" className="btn-offer !px-6 !py-3.5 !text-base">
              🔥 Today&apos;s Deals
            </a>
            <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" className="btn-whatsapp !px-6 !py-3.5 !text-base">
              💬 WhatsApp Order
            </a>
            <a
              href={WA_DEMO}
              target="_blank"
              rel="noopener noreferrer"
              className="btn !border-2 !border-white/30 !bg-white/10 !px-6 !py-3.5 !text-base text-white backdrop-blur hover:!bg-white hover:!text-navy"
            >
              Request Free Demo
            </a>
          </div>

          <p className="text-xs text-slate-400">
            Delivered in 7 days · Mobile-first · SEO ready · WhatsApp integrated · Free 1-year support
          </p>
        </Reveal>
      </div>
    </section>
  );
}
