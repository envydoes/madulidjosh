'use client';

import { motion } from 'framer-motion';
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

      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="relative border-l border-black/10 pl-7 sm:pl-8">
        {timeline.map((t, i) => (
          <motion.div
            key={t.title}
            initial={{
              opacity: 0,
              x: i % 2 === 0 ? -28 : 28,
              y: 16,
              rotate: i % 2 === 0 ? -1 : 1,
              scale: 0.985,
            }}
            whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.12, margin: '0px 0px -32px 0px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
            className="relative mb-12 last:mb-0"
          >
            <span className="absolute -left-[36px] top-1 h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.7)] sm:-left-[41px]" />
            <span className="text-xs uppercase tracking-wide text-emerald-400">{t.year}</span>
            <h3 className="text-xl font-semibold text-black mt-1 mb-2">{t.title}</h3>
            {t.description && <p className="text-black/60 text-sm leading-relaxed max-w-2xl">{t.description}</p>}
            {t.highlights && (
              <ul className="mt-4 list-disc space-y-3 pl-4 text-sm leading-relaxed text-black/60">
                {t.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            )}
          </motion.div>
        ))}
      </div>
      <Reveal direction="right" delay={0.12} className="border-t border-black/10 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
        <span className="text-xs uppercase tracking-[0.2em] text-black/40">Field notes</span>
        <h3 className="mt-3 text-xl font-semibold text-black">BPLO in practice</h3>
        <ul className="mt-6 space-y-5 text-sm leading-relaxed text-black/65">
          <li><p className="font-semibold text-black">Dean’s Lister</p><p className="mt-1">1st and 2nd semesters, 2023–2024</p><p>1st semester, 2025</p></li>
        </ul>
        <div className="mt-8 grid grid-cols-2 gap-3">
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
