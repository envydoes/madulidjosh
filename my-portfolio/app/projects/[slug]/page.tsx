import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ProjectImage from '@/components/ProjectImage';
import ProjectLinks from '@/components/ProjectLinks';
import ProjectGallery from '@/components/ProjectGallery';
import SumEsteShowcase from '@/components/SumEsteShowcase';
import ProjectShowcase from '@/components/ProjectShowcase';
import { projectScreenshots } from '@/lib/projectScreenshots';
import { projects } from '@/lib/data';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.id === slug);
  return { title: project?.title || 'Project not found', description: project?.description };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.id === slug);
  if (!project) notFound();
  const isSumEste = project.id === 'sumeste-portal';

  if (!isSumEste) {
    return (
      <main id="main-content" className="min-h-screen bg-white text-black">
        <ProjectShowcase project={project} screenshots={projectScreenshots[project.id] || []} />
      </main>
    );
  }

  return (
    <>
      {!isSumEste && <Nav />}
      <main id="main-content" className={isSumEste ? 'min-h-screen bg-[#061334] text-white' : 'bg-white px-5 pb-20 pt-28 text-black sm:px-6 md:px-16 md:pt-36'}>
        <article className={isSumEste ? 'relative' : 'mx-auto max-w-6xl'}>
          <Link href="/#projects" className={isSumEste ? 'absolute left-5 top-4 z-30 inline-flex min-h-11 items-center text-xs font-semibold uppercase tracking-[0.2em] text-white/80 hover:text-white sm:left-8' : 'inline-flex min-h-11 items-center text-sm text-black/60 hover:text-black'}>← Back to projects</Link>
          {isSumEste && <SumEsteShowcase title={project.title} description={project.description} badge={project.badge} year={project.year} githubUrl={project.githubUrl} />}
          {isSumEste ? (
            <section className="hidden">
              <Image src="/images/projects/sumeste-portal/sumeste-team-4k.jpg" alt="Four SumEste Portal project members holding their user manuals" fill priority quality={100} unoptimized className="object-cover opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#061334]/55 via-[#061334]/20 to-[#061334]/5" />
              <div className="relative z-10 grid min-h-screen items-center gap-12 px-6 pb-12 pt-24 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-16 lg:pb-16 lg:pt-16">
                <div className="order-2 max-w-xl self-center lg:order-2">
                  <p className="text-xs uppercase tracking-[0.25em] text-emerald-300">{project.badge} · {project.year}</p>
                  <h1 className="mt-5 text-[clamp(3.5rem,6vw,6.75rem)] font-light uppercase leading-[0.82] tracking-[-0.06em]">{project.title}</h1>
                  <p className="mt-8 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">{project.description}</p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-white/35 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-[#071433]">Source code ↗</a>
                    <span className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 py-2.5 text-sm text-white/60">Live demo offline</span>
                  </div>
                </div>
                <div className="order-1 w-full max-w-[min(52vw,780px)] self-center lg:order-1 lg:pr-4">
                  <div data-lenis-prevent className="sumeste-screenshot-scroll max-h-[64vh] overflow-y-auto overscroll-contain">
                    {Array.from({ length: 54 }, (_, index) => index + 1).map((number) => (
                      <figure key={number} id={`manual-${number}`} className="mb-3 scroll-mt-8 last:mb-0">
                        <Image src={`/images/projects/sumeste-portal/manual-${String(number).padStart(2, '0')}.png`} alt={`SumEste Portal user manual screenshot ${number}`} width={1910} height={872} loading={number === 1 ? 'eager' : 'lazy'} className="h-auto w-full object-cover" />
                      </figure>
                    ))}
                  </div>
                  <div data-lenis-prevent className="sumeste-screenshot-scroll mt-3 grid max-h-24 grid-cols-4 gap-2 overflow-y-auto lg:absolute lg:right-6 lg:top-1/2 lg:z-20 lg:mt-0 lg:max-h-[72vh] lg:w-16 lg:-translate-y-1/2 lg:grid-cols-1 lg:gap-3 lg:pr-1">
                    {Array.from({ length: 54 }, (_, index) => index + 1).map((number) => <a key={number} href={`#manual-${number}`} className="block opacity-75 transition hover:opacity-100"><Image src={`/images/projects/sumeste-portal/manual-${String(number).padStart(2, '0')}.png`} alt={`Jump to SumEste Portal user manual screenshot ${number}`} width={1910} height={872} loading="lazy" className="aspect-video rounded-sm border border-white/30 object-cover" /></a>)}
                  </div>
                </div>
              </div>
            </section>
          ) : (
            <>
          <header className="mt-8 grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-black/50">{project.badge} · {project.year}</p>
              <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{project.title}</h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-black/65">{project.description}</p>
            </div>
            <div className="lg:pt-1">
              <ProjectLinks project={project} />
            </div>
          </header>

          <div className="my-12 aspect-video overflow-hidden rounded-2xl border border-black/10 bg-neutral-50">
            <ProjectImage src={project.image} alt={project.imageAlt} contain={project.imageFit === 'contain'} priority />
          </div>
            </>
          )}

          {!isSumEste && <>
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <section aria-labelledby="objectives-heading">
              <h2 id="objectives-heading" className="text-2xl font-bold">Objectives</h2>
              <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-relaxed text-black/65">
                {project.objectives.map((objective) => <li key={objective}>{objective}</li>)}
              </ul>
              <h2 className="mb-4 mt-9 text-2xl font-bold">Technologies used</h2>
              <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag) => <li key={tag} className="rounded-full border border-black/15 bg-neutral-100 px-4 py-2 text-sm">{tag}</li>)}
              </ul>
            </section>
            <section aria-labelledby="contribution-heading">
              <h2 id="contribution-heading" className="text-2xl font-bold">My contribution</h2>
              <p className="mt-5 text-sm leading-relaxed text-black/65">{project.contribution}</p>
            </section>
          </div>

          <ProjectGallery title={project.title} screenshots={projectScreenshots[project.id] || []} portrait={project.id === 'atom-ai-design'} />
          <div className="mt-12"><Link href="/#contact" className="inline-flex rounded-full bg-black px-6 py-3 text-sm text-white hover:bg-black/80">Get in touch ↗</Link></div>
          </>}
        </article>
      </main>
      {!isSumEste && <Footer />}
    </>
  );
}
