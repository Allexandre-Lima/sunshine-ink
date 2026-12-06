import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/content";
import { categoryLabel } from "@/content/labels";
import { ProjectReveal } from "@/components/projects/project-reveal";
import { Footer } from "@/components/sections/footer";

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getProject((await params).slug);
  return { title: p ? `${p.title} · Leticia Cardoso` : "Projeto" };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = await getProjects();
  const i = all.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const p = all[i];
  const next = all[(i + 1) % all.length];

  return (
    <>
      <main data-chapter="dark" className="min-h-svh">
        <ProjectReveal>
          <nav className="flex items-center justify-between px-5 py-5 text-xs md:px-10">
            <Link href="/" className="text-bone/70 hover:text-bone">← Leticia Cardoso</Link>
            <Link href="/projetos" className="text-bone/70 hover:text-bone">todos os trabalhos</Link>
          </nav>

          <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pb-24 pt-6 md:px-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div className="grid gap-4">
              {p.images.map((img, k) => (
                <div key={img.src} data-reveal-photo className="relative aspect-[4/5] overflow-hidden rounded-sm bg-ink-2">
                  <Image src={img.src} alt={img.alt} fill priority={k === 0} sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
                </div>
              ))}
            </div>

            <div className="lg:sticky lg:top-10 lg:self-start">
              <p data-reveal className="text-xs text-lime">capítulo {i + 1}</p>
              <h1 data-reveal className="mt-4 font-display text-[clamp(2.5rem,6vw,6rem)] font-extrabold uppercase leading-[0.92] tracking-tight">
                {p.title}
              </h1>
              {p.story ? (
                <p data-reveal className="mt-8 font-serif text-[clamp(1.35rem,2vw,1.85rem)] italic leading-snug text-bone/90">“{p.story}”</p>
              ) : (
                <p data-reveal className="mt-8 text-sm text-bone/50">A história deste projeto entra aqui, contada pela Leticia.</p>
              )}
              <dl data-reveal className="mt-10 grid grid-cols-2 gap-6 border-t border-bone/12 pt-6 text-sm">
                <div>
                  <dt className="text-bone/50">local</dt>
                  <dd className="mt-1">{p.bodyPart}</dd>
                </div>
                <div>
                  <dt className="text-bone/50">estilo</dt>
                  <dd className="mt-1">{p.categories.map((c) => categoryLabel[c]).join(" · ")}</dd>
                </div>
                {p.sessions ? (
                  <div>
                    <dt className="text-bone/50">tempo</dt>
                    <dd className="mt-1">{p.sessions}</dd>
                  </div>
                ) : null}
              </dl>
              <Link
                data-reveal
                href="/#orcamento"
                className="mt-10 inline-flex min-h-12 items-center rounded-full bg-lime px-7 text-sm font-medium text-ink transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97]"
              >
                quero um projeto assim
              </Link>
            </div>
          </div>

          <Link href={`/projetos/${next.slug}`} className="group block border-t border-bone/12 px-5 py-14 md:px-10">
            <div className="mx-auto flex max-w-[1400px] items-end justify-between gap-6">
              <div>
                <p className="text-xs text-bone/50">próximo capítulo</p>
                <p className="mt-2 font-display text-[clamp(2rem,6vw,6rem)] font-extrabold uppercase leading-none tracking-tight transition-transform duration-300 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:translate-x-2">
                  {next.title} →
                </p>
              </div>
              <div className="relative hidden aspect-[4/5] w-32 shrink-0 overflow-hidden rounded-sm md:block">
                <Image src={next.images[0].src} alt="" fill sizes="128px" className="object-cover" />
              </div>
            </div>
          </Link>
        </ProjectReveal>
      </main>
      <Footer />
    </>
  );
}
