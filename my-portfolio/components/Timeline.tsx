'use client';

import Image from 'next/image';
import { timeline } from '@/lib/data';
import Reveal from './Reveal';

const bploPhotos = [
  { src: '/images/bplo/bplo-team.jpg', alt: 'BPLO team photo with office staff and student interns', caption: 'BPLO team', className: 'sm:col-span-2 aspect-[16/8]' },
  { src: '/images/bplo/bplo-assistance.png', alt: 'Assisting with business permit documents at the BPLO office', caption: 'Permit assistance', className: 'aspect-[4/5]' },
  { src: '/images/bplo/bplo-data-entry.png', alt: 'Encoding business permit records on an office computer', caption: 'Records encoding', className: 'aspect-[4/5]' },
];

export default function Timeline() {
  return (
    <section id="experience" className="scroll-mt-24 bg-white px-5 py-16 sm:px-6 md:px-16 md:py-24">
      <Reveal id="timeline" className="mx-auto mb-10 max-w-6xl scroll-mt-24 md:mb-12">
        <span className="text-xs uppercase tracking-[0.2em] text-black/40">Journey</span>
        <h2 className="text-3xl md:text-4xl font-bold text-black mt-3">Experience &amp; Accomplishments</h2>
      </Reveal>

      <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
      <div className="space-y-12">
        {timeline.map((t) => (
          <div key={t.title} className="min-h-[190px]">
            <span className="text-xs uppercase tracking-wide text-emerald-400">{t.year}</span>
            <h3 className="mt-2 mb-3 text-xl font-semibold text-black">{t.title}</h3>
            {t.description && <p className="max-w-2xl text-sm leading-relaxed text-black/60">{t.description}</p>}
            {t.highlights && (
              <ul className="mt-4 list-disc space-y-3 pl-4 text-sm leading-relaxed text-black/60">
                {t.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            )}
          </div>
        ))}
      </div>
      <Reveal direction="right" delay={0.12} className="border-t border-black/10 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
        <span className="text-xs uppercase tracking-[0.2em] text-black/40">Field notes</span>
        <h3 className="mt-3 text-xl font-semibold text-black">BPLO in practice</h3>
        <div className="mt-7 grid grid-cols-2 gap-3">
          {bploPhotos.map((photo, index) => (
            <figure key={photo.src} className={`group relative overflow-hidden rounded-2xl border border-black/10 bg-neutral-100 ${photo.className}`}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={index === 0 ? '(min-width: 1024px) 480px, 100vw' : '(min-width: 1024px) 240px, 50vw'}
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent px-3 pb-3 pt-8 text-xs font-medium text-white">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Reveal>
      </div>
    </section>
  );
}
