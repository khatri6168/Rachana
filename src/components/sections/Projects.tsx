import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

type ProjectsProps = {
  /** Show only the first N projects (home page teaser) */
  limit?: number;
  /** Render a "View All Projects" button under the grid */
  showViewAll?: boolean;
  heading?: { eyebrow: string; title: string; description: string };
};

const defaultHeading = {
  eyebrow: "Featured Projects",
  title: "Landmark Work, Delivered",
  description:
    "A selection of our flagship bridges, flyovers and elevated corridors executed for government authorities across India.",
};

export default function Projects({ limit, showViewAll = false, heading = defaultHeading }: ProjectsProps) {
  const visibleProjects = limit ? projects.slice(0, limit) : projects;

  return (
    <section id="projects" className="bg-paper py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={heading.eyebrow} title={heading.title} description={heading.description} />

        <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project, i) => (
            <Reveal key={project.name} delay={(i % 3) * 120}>
              <Link href={`/projects/${project.slug}`} className="block h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-line transition-all hover:-translate-y-1 hover:shadow-xl">
                {/* Visual */}
                <div className="relative h-52 overflow-hidden">
                  <div className="relative h-full w-full transition-transform duration-500 group-hover:scale-105">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      priority={i === 0}
                      className="object-cover"
                    />
                  </div>
                  <span className="absolute left-4 top-4 rounded bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    {project.category}
                  </span>
                  <span className="absolute right-4 top-4 rounded bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    {project.year}
                  </span>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-xl font-bold text-ink">{project.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-accent">{project.location}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{project.description}</p>

                  <dl className="mt-auto grid grid-cols-3 gap-4 border-t border-line pt-5 text-sm">
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-slate-400">Client</dt>
                      <dd className="mt-1 font-semibold text-ink">{project.client.split(",")[0]}</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-slate-400">Value</dt>
                      <dd className="mt-1 font-semibold text-ink">{project.value}</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-slate-400">Scale</dt>
                      <dd className="mt-1 font-semibold text-ink">{project.span}</dd>
                    </div>
                  </dl>
                </div>
              </article>
              </Link>
            </Reveal>
          ))}
        </div>

        {showViewAll && (
          <Reveal delay={200} className="mt-12 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded bg-ink px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-accent"
            >
              View All Projects
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M5 12h14m-6-6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
