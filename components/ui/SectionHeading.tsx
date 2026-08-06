import { Reveal } from './Reveal';

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'center',
  light = false,
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: 'center' | 'left';
  light?: boolean;
}) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';
  return (
    <Reveal className={`flex max-w-3xl flex-col gap-4 ${alignment}`}>
      {eyebrow ? (
        <span
          className={
            light
              ? 'inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[.14em] text-white/90'
              : 'eyebrow'
          }
        >
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={`text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem] ${
          light ? 'text-white' : 'text-navy'
        }`}
      >
        {title}{' '}
        {highlight ? <span className="gradient-text">{highlight}</span> : null}
      </h2>
      {subtitle ? (
        <p className={`text-base leading-relaxed sm:text-lg ${light ? 'text-slate-300' : 'text-slate-600'}`}>
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
