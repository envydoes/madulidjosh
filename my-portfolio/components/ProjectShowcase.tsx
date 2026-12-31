'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import ProjectLinks from './ProjectLinks';
import type { Project } from '@/lib/data';
import type { ProjectScreenshot } from '@/lib/projectScreenshots';

type Props = {
  project: Project;
  screenshots: ProjectScreenshot[];
};

export default function ProjectShowcase({ project, screenshots }: Props) {
  const items = screenshots.length > 0 ? screenshots : [{ src: project.image, title: project.title, alt: project.imageAlt }];
  const [active, setActive] = useState(0);
  const mainPreviewRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<Array<HTMLDivElement | null>>([]);
  const thumbnailRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const selectedImage = imageRefs.current[active];
    if (selectedImage) {
      mainPreviewRef.current?.scrollTo({ top: Math.max(0, selectedImage.offsetTop - 8), behavior: 'smooth' });
    }
    thumbnailRefs.current[active]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [active]);

  return (
    <section className="relative min-h-screen overflow-hidden bg-white text-black">
      <Link href="/#projects" className="absolute left-5 top-4 z-30 inline-flex min-h-11 items-center text-xs font-semibold uppercase tracking-[0.2em] text-black/60 transition-colors hover:text-black sm:left-8">← Back to projects</Link>
      <div className="relative z-10 grid min-h-screen items-center gap-12 px-6 pb-12 pt-24 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-16 lg:pb-16 lg:pt-16">
        <div className="order-1 w-full max-w-[min(52vw,780px)] self-center lg:pr-4">
          <div ref={mainPreviewRef} data-lenis-prevent className="sumeste-screenshot-scroll pointer-events-auto max-h-[72vh] overflow-y-auto overscroll-contain scroll-smooth touch-pan-y">
            <div className="space-y-3">
              {items.map((item, index) => (
                <motion.div
                  ref={(element) => { imageRefs.current[index] = element; }}
                  key={item.src}
                  animate={{ opacity: active === index ? 1 : 0.82, scale: active === index ? 1.01 : 1 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={`overflow-hidden bg-neutral-50 ${active === index ? 'rounded-sm ring-1 ring-black/50' : ''}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.src} alt={item.alt} loading={index === 0 ? 'eager' : 'lazy'} className="block h-auto w-full object-contain" />
                </motion.div>
              ))}
            </div>
          </div>
          <div data-lenis-prevent className="sumeste-screenshot-scroll mt-3 grid max-h-24 grid-cols-4 gap-2 overflow-y-auto lg:absolute lg:right-6 lg:top-1/2 lg:z-20 lg:mt-0 lg:max-h-[72vh] lg:w-16 lg:-translate-y-1/2 lg:grid-cols-1 lg:gap-3 lg:pr-1">
            {items.map((item, index) => (
              <button ref={(element) => { thumbnailRefs.current[index] = element; }} key={item.src} type="button" onClick={() => setActive(index)} aria-label={`Show ${item.title}`} aria-current={active === index ? 'true' : undefined} className={`block transition duration-300 ${active === index ? 'scale-105 opacity-100' : 'opacity-60 hover:scale-105 hover:opacity-100'}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.src} alt="" loading="lazy" className={`aspect-video rounded-sm border object-cover ${active === index ? 'border-black' : 'border-black/25'}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="order-2 max-w-xl self-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-black/45 sm:text-xs">{project.badge} · {project.year}</p>
          <h1 className="mt-5 text-[clamp(3.5rem,6vw,6.75rem)] font-light uppercase leading-[0.82] tracking-[-0.06em]">{project.title}</h1>
          <p className="mt-8 max-w-lg text-sm leading-relaxed text-black/65 sm:text-base">{project.description}</p>
          <div className="mt-7"><ProjectLinks project={project} /></div>
        </div>
      </div>
    </section>
  );
}
