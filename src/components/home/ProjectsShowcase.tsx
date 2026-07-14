"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { projects, type Project } from "@/data/site";

function ShowcaseCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative block h-[62vh] w-[82vw] shrink-0 overflow-hidden rounded-3xl md:w-[46vw] xl:w-[38vw]"
    >
      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
        <Image
          src={project.image}
          alt={project.name}
          fill
          sizes="(max-width: 768px) 82vw, 46vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink-deep via-ink-deep/25 to-transparent" />

      <span className="font-display absolute right-6 top-5 text-6xl font-bold text-white/30">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="absolute left-6 top-6 rounded-full bg-accent px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
        {project.category}
      </span>

      <div className="absolute inset-x-0 bottom-0 p-7">
        <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">{project.name}</h3>
        <p className="mt-1 text-sm font-semibold text-accent">
          {project.location} · {project.year}
        </p>
        <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-sm text-slate-300">
          <span>
            <strong className="font-semibold text-white">{project.value}</strong> value
          </span>
          <span>
            <strong className="font-semibold text-white">{project.span}</strong>
          </span>
          <span>
            Client: <strong className="font-semibold text-white">{project.client.split(",")[0]}</strong>
          </span>
        </div>
      </div>
    </Link>
  );
}

/**
 * Pinned horizontal showcase: vertical scrolling drives the project cards
 * sideways, one revealing after another.
 */
export default function ProjectsShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Measure how far the row must travel so the last card lands fully in
  // view on every screen size (a fixed percentage breaks on mobile).
  useEffect(() => {
    const measure = () => {
      const row = rowRef.current;
      if (!row) return;
      setShift(Math.max(0, row.scrollWidth - window.innerWidth));
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (rowRef.current) observer.observe(rowRef.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const x = useTransform(scrollYProgress, [0, 1], [0, -shift]);

  return (
    <section className="bg-white" aria-label="Featured projects">
      <div ref={ref} className="relative h-[380vh]">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
            <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-accent sm:text-sm">
              <span className="h-px w-12 bg-accent" aria-hidden />
              Featured Government Projects
            </p>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
                Landmark work, <span className="text-brand-gradient">delivered.</span>
              </h2>
              <Link
                href="/projects"
                className="hidden items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent sm:inline-flex"
              >
                All Projects
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M5 12h14m-6-6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>

          <motion.div ref={rowRef} style={{ x }} className="mt-10 flex gap-6 pl-5 pr-5 sm:pl-8 sm:pr-8">
            {projects.map((project, i) => (
              <ShowcaseCard key={project.name} project={project} index={i} />
            ))}
            {/* End card */}
            <Link
              href="/projects"
              className="group flex h-[62vh] w-[60vw] shrink-0 flex-col items-center justify-center gap-5 rounded-3xl border border-dashed border-line text-center transition-colors hover:border-accent md:w-[30vw] xl:w-[24vw]"
            >
              <span className="font-display text-3xl font-bold text-ink group-hover:text-accent">
                View All
                <br />
                Projects
              </span>
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white transition-transform group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                  <path d="M5 12h14m-6-6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
