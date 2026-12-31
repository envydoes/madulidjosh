'use client';

import { useState } from 'react';
import Image from 'next/image';

const screenshots = Array.from({ length: 54 }, (_, index) => {
  const number = String(index + 1).padStart(2, '0');
  return {
    number: index + 1,
    src: `/images/projects/sumeste-portal/manual-${number}.png`,
  };
});

type Props = {
  title: string;
  description: string;
  badge: string;
  year: string;
  githubUrl: string;
};

export default function SumEsteShowcase({ title, description, badge, year, githubUrl }: Props) {
  const [active, setActive] = useState(0);
  const screenshot = screenshots[active];

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#061334] text-white">
      <Image src="/images/projects/sumeste-portal/sumeste-team-4k.jpg" alt="Four SumEste Portal project members holding their user manuals" fill priority quality={100} unoptimized className="object-cover opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#061334]/55 via-[#061334]/20 to-[#061334]/5" />
      <div className="relative z-10 grid min-h-screen items-center gap-12 px-6 pb-12 pt-24 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-16 lg:pb-16 lg:pt-16">
        <div className="order-2 max-w-xl self-center lg:order-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-emerald-300 sm:text-xs">{badge} · {year}</p>
          <h1 className="mt-5 text-[clamp(3.5rem,6vw,6.75rem)] font-light uppercase leading-[0.82] tracking-[-0.06em]">{title}</h1>
          <p className="mt-8 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">{description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-white/35 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-[#071433]">Source code ↗</a>
            <span className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 py-2.5 text-sm text-white/60">Live demo offline</span>
          </div>
        </div>

        <div className="order-1 w-full max-w-[min(52vw,780px)] self-center lg:order-1 lg:pr-4">
          <div className="sumeste-screenshot-scroll max-h-[64vh] overflow-y-auto overscroll-contain">
            <Image src={screenshot.src} alt={`SumEste Portal user manual screenshot ${screenshot.number}`} width={1910} height={872} priority={active === 0} loading={active === 0 ? 'eager' : 'lazy'} className="h-auto w-full object-cover" />
          </div>
          <div data-lenis-prevent className="sumeste-screenshot-scroll mt-3 grid max-h-24 grid-cols-4 gap-2 overflow-y-auto lg:absolute lg:right-6 lg:top-1/2 lg:z-20 lg:mt-0 lg:max-h-[72vh] lg:w-16 lg:-translate-y-1/2 lg:grid-cols-1 lg:gap-3 lg:pr-1">
            {screenshots.map((item) => (
              <button key={item.number} type="button" onClick={() => setActive(item.number - 1)} aria-label={`Show screenshot ${item.number}`} aria-current={active === item.number - 1 ? 'true' : undefined} className={`block transition ${active === item.number - 1 ? 'opacity-100' : 'opacity-75 hover:opacity-100'}`}>
                <Image src={item.src} alt="" width={1910} height={872} loading="lazy" className={`aspect-video rounded-sm border object-cover ${active === item.number - 1 ? 'border-emerald-300' : 'border-white/30'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
