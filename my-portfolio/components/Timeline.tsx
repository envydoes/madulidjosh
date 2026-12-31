'use client';

import Image from 'next/image';
import { timeline } from '@/lib/data';
import Reveal from './Reveal';

const bploPhotos = [
  { src: '/images/bplo/bplo-team.jpg', alt: 'BPLO team photo with office staff and student interns', caption: 'BPLO team', className: 'sm:col-span-2 aspect-[16/8]' },
  { src: '/images/bplo/bplo-assistance.png', alt: 'Assisting with business permit documents at the BPLO office', caption: 'Permit assistance', className: 'aspect-[4/5]' },
  { src: '/images/bplo/bplo-data-entry.png', alt: 'Encoding business permit records on an office computer', caption: 'Records encoding', className: 'aspect-[4/5]' },
];

function TimelineLegacy() {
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

export default function Timeline() {
  return (
    <section id="experience" className="scroll-mt-24 bg-white px-5 py-16 sm:px-6 md:px-16 md:py-24">
      <Reveal id="timeline" className="mx-auto mb-8 max-w-6xl scroll-mt-24 md:mb-10">
        <span className="text-xs uppercase tracking-[0.2em] text-black/40">Journey</span>
        <h2 className="mt-3 text-3xl font-bold text-black md:text-4xl">Experience &amp; Accomplishments</h2>
      </Reveal>

      <div className="mx-auto max-w-6xl space-y-5">
        {timeline.map((t, index) => (
          <Reveal key={t.title} direction={index === 0 ? 'left' : 'right'} delay={index * 0.08}>
            <article className={`overflow-hidden rounded-[2rem] border ${index === 0 ? 'border-[#142653] bg-[#071433] text-white' : 'border-black/10 bg-neutral-100 text-black'}`}>
              <div className="grid items-stretch lg:grid-cols-[0.8fr_1.2fr]">
                <div className="flex min-h-[340px] flex-col justify-between p-7 sm:p-10">
                  <div>
                    <div className={`flex items-center justify-between text-xs uppercase tracking-[0.2em] ${index === 0 ? 'text-emerald-300/80' : 'text-emerald-500'}`}>
                      <span>{t.year}</span><span>0{index + 1}</span>
                    </div>
                    <h3 className="mt-12 max-w-md text-3xl font-semibold leading-tight sm:text-4xl">{t.title}</h3>
                    {t.description && <p className={`mt-5 max-w-md text-sm leading-relaxed ${index === 0 ? 'text-white/65' : 'text-black/60'}`}>{t.description}</p>}
                    {t.highlights && (
                      <ul className="mt-6 space-y-3 text-sm leading-relaxed text-white/70">
                        {t.highlights.map((highlight) => <li key={highlight} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />{highlight}</li>)}
                      </ul>
                    )}
                  </div>
                  {index === 1 && <div className="flex flex-wrap gap-2 pt-8"><span className="rounded-full border border-black/15 px-3 py-1 text-xs">HTML</span><span className="rounded-full border border-black/15 px-3 py-1 text-xs">CSS</span><span className="rounded-full border border-black/15 px-3 py-1 text-xs">JavaScript</span><span className="rounded-full border border-black/15 px-3 py-1 text-xs">UI/UX</span></div>}
                </div>

                {index === 0 ? (
                  <div className="grid grid-cols-2 gap-2 p-2 sm:gap-3 sm:p-3">
                    {bploPhotos.map((photo, photoIndex) => (
                      <figure key={photo.src} className={`group relative min-h-[150px] overflow-hidden rounded-[1.35rem] ${photoIndex === 0 ? 'col-span-2 aspect-[16/8]' : 'aspect-[4/3]'}`}>
                        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent px-4 pb-3 pt-10 text-xs font-medium text-white">{photo.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                ) : (
                  <div className="flex min-h-[340px] items-center justify-center p-8">
                    <div className="w-full max-w-md rounded-3xl border border-black/10 bg-white/70 p-6 shadow-sm backdrop-blur-sm">
                      <div className="mb-5 flex gap-2"><span className="h-3 w-3 rounded-full bg-[#ff615c]" /><span className="h-3 w-3 rounded-full bg-[#ffbd44]" /><span className="h-3 w-3 rounded-full bg-[#00ca4e]" /></div>
                      <div className="space-y-3 font-mono text-xs text-black/55"><p><span className="text-emerald-600">const</span> journey = <span className="text-blue-600">&quot;web development&quot;</span>;</p><p><span className="text-emerald-600">const</span> tools = [<span className="text-blue-600">&quot;HTML&quot;</span>, <span className="text-blue-600">&quot;CSS&quot;</span>, <span className="text-blue-600">&quot;JavaScript&quot;</span>];</p><p className="pt-3 text-black/40">// translating ideas into polished interfaces</p></div>
                    </div>
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
