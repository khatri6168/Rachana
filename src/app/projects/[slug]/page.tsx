import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { gallery, projects } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import ImageReveal from "@/components/ui/ImageReveal";
import CTABand from "@/components/sections/CTABand";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} — Rachana Construction Co.`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  // Site photos: the project image first, then supporting shots from the gallery
  const sitePhotos = [
    { src: project.image, caption: project.name, tag: project.category },
    ...gallery.filter((photo) => photo.src !== project.image).slice(0, 5),
  ];

  return (
    <>
      {/* Project hero */}
      <section className="relative flex min-h-[72svh] flex-col justify-end overflow-hidden bg-ink-deep">
        <Image src={project.image} alt={project.name} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-deep via-ink-deep/45 to-ink-deep/20" aria-hidden />
        <span className="absolute inset-x-0 bottom-0 h-1 bg-accent" aria-hidden />

        <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-44 sm:px-8">
          <nav className="animate-rise text-sm font-medium text-slate-300" aria-label="Breadcrumb">
            <Link href="/" className="transition-colors hover:text-accent">
              Home
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <Link href="/projects" className="transition-colors hover:text-accent">
              Projects
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <span className="text-white">{project.name}</span>
          </nav>

          <p className="animate-rise mt-6" style={{ animationDelay: "0.1s" }}>
            <span className="rounded-full bg-accent px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-ink-deep">
              {project.category}
            </span>
          </p>
          <h1
            className="font-display animate-rise mt-5 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-6xl"
            style={{ animationDelay: "0.2s" }}
          >
            {project.name}
          </h1>
          <p className="animate-rise mt-4 text-lg font-semibold text-accent" style={{ animationDelay: "0.3s" }}>
            {project.location} · Completed {project.year}
          </p>

          {/* Key facts */}
          <dl
            className="animate-rise mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 backdrop-blur lg:grid-cols-4"
            style={{ animationDelay: "0.45s" }}
          >
            {[
              { label: "Client", value: project.client.split(",")[0] },
              { label: "Contract Value", value: project.value },
              { label: "Scale", value: project.span },
              { label: "Completed", value: project.year },
            ].map((fact) => (
              <div key={fact.label} className="bg-ink-deep/70 px-6 py-5">
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">{fact.label}</dt>
                <dd className="font-display mt-1 text-lg font-bold text-white">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Overview + scope */}
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-accent sm:text-sm">
                <span className="h-px w-12 bg-accent" aria-hidden />
                Project Overview
              </p>
              <h2 className="font-display mt-5 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                How this one was <span className="text-brand-gradient">built</span>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">{project.description}</p>
            </Reveal>
            <Reveal delay={220}>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">{project.execution}</p>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <div className="rounded-2xl border border-line bg-paper p-8">
              <h3 className="font-display text-xl font-bold text-ink">Scope of Work</h3>
              <ul className="mt-6 space-y-4">
                {project.scope.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
                        <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Site photography */}
      <section className="bg-paper py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-accent sm:text-sm">
              <span className="h-px w-12 bg-accent" aria-hidden />
              On Site
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {sitePhotos.map((photo, i) => {
              const wide = i === 0 || i === 3 || i === 4;
              return (
                <div key={photo.src + i} className={`group relative ${wide ? "md:col-span-2" : ""}`}>
                  <ImageReveal
                    src={photo.src}
                    alt={photo.caption}
                    delay={(i % 3) * 0.14}
                    className="h-64 rounded-2xl md:h-80"
                    sizes={wide ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 rounded-b-2xl bg-gradient-to-t from-ink-deep/85 to-transparent p-5 pt-12"
                    aria-hidden
                  >
                    <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      {photo.tag}
                    </span>
                    <p className="mt-2 text-sm font-semibold text-white">{photo.caption}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Previous / next project */}
      <section className="border-t border-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-14 sm:px-8 md:grid-cols-2">
          {[
            { label: "Previous Project", target: previous, next: false },
            { label: "Next Project", target: next, next: true },
          ].map(({ label, target, next: isNext }) => (
            <Reveal key={label} delay={isNext ? 120 : 0}>
              <Link
                href={`/projects/${target.slug}`}
                className={`group flex h-full items-center gap-5 rounded-2xl border border-line bg-paper p-5 transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md ${
                  isNext ? "flex-row-reverse text-right" : ""
                }`}
              >
                {/* Direction arrow */}
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <svg
                    viewBox="0 0 24 24"
                    className={`h-5 w-5 transition-transform ${
                      isNext ? "group-hover:translate-x-0.5" : "rotate-180 group-hover:-translate-x-0.5"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden
                  >
                    <path d="M5 12h14m-6-6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>

                {/* Thumbnail */}
                <span className="relative hidden h-20 w-28 shrink-0 overflow-hidden rounded-xl sm:block">
                  <Image
                    src={target.image}
                    alt=""
                    fill
                    sizes="112px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </span>

                {/* Label + name */}
                <span className="min-w-0 flex-1">
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-accent">{label}</span>
                  <span className="font-display mt-1 block text-lg font-bold leading-snug text-ink transition-colors group-hover:text-accent-dark sm:text-xl">
                    {target.name}
                  </span>
                  <span className="mt-0.5 block text-sm text-slate-500">
                    {target.value} · {target.year}
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CTABand />
    </>
  );
}
