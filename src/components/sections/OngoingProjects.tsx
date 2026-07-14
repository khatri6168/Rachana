import Image from "next/image";
import { ongoingProjects } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/** Live site photo cards for every project under construction — lays out any number. */
export default function OngoingProjects() {
  const total = ongoingProjects.length;

  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Work in Progress"
          title="₹1,270+ Crore Under Construction Right Now"
          description={`${total} mega-projects currently being delivered on EPC mode across West Bengal, Bihar and Gujarat — live from our sites.`}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {ongoingProjects.map((project, i) => (
            <Reveal key={project.name} delay={(i % 3) * 120}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg">
                {/* Live site photo */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`${project.name} — under construction`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/70 via-transparent to-transparent" aria-hidden />
                  <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-accent-dark backdrop-blur">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                    </span>
                    In Progress
                  </span>
                  <p className="font-display absolute bottom-3 left-4 text-2xl font-bold text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)]">
                    {project.value}
                  </p>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-xl font-bold leading-snug text-ink">{project.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-accent">{project.location}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{project.detail}</p>
                  <p className="mt-auto border-t border-line pt-4 text-sm">
                    <span className="text-xs uppercase tracking-wider text-slate-400">Client</span>
                    <span className="mt-0.5 block font-semibold text-ink">{project.client}</span>
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-10 text-center text-sm text-slate-500">
            Along with these mega-projects, multiple bridge and road works are in execution across our 14 operating
            states.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
