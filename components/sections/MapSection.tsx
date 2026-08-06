import { site } from '@/lib/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

const info = [
  { title: 'Store Location', text: `${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}`, emoji: '📍' },
  { title: 'Parking', text: 'Free covered parking for 60+ cars and two-wheelers, right below the showroom.', emoji: '🅿️' },
  { title: 'Nearby Landmarks', text: 'Opposite City Mall, 400 m from the Ring Road metro stop, next to Central Bank.', emoji: '🗺️' },
  { title: 'Store Timings', text: `${site.hours} · Open all 7 days including most public holidays.`, emoji: '🕒' },
];

export function MapSection() {
  return (
    <section id="map" className="section bg-mist">
      <div className="container-xl">
        <SectionHeading
          eyebrow="Find Us"
          title="Visit Our"
          highlight="Flagship Showroom"
          subtitle="Easy to reach, easy to park — and every product on display is ready for a live demo."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="overflow-hidden rounded-2xl border border-slate-200 shadow-card">
            <iframe
              title={`Map showing ${site.name} location`}
              src={site.mapEmbed}
              className="h-[26rem] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>

          <Reveal className="flex flex-col gap-3">
            {info.map((i) => (
              <div key={i.title} className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-gradient-soft text-xl" aria-hidden="true">
                  {i.emoji}
                </span>
                <span>
                  <span className="block text-sm font-extrabold text-navy">{i.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-slate-600">{i.text}</span>
                </span>
              </div>
            ))}
            <a
              href={site.mapDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-1 w-full !py-3.5"
            >
              🧭 Get Directions
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
