import { safetyPoints } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Safety() {
  return (
    <section id="safety" className="bg-paper py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Safety & Quality"
              title="Zero Harm. Full Accountability."
              description="Safety and quality are not departments — they are conditions of work on every Rachana site, audited daily and reported transparently."
            />
            <Reveal delay={200}>
              <div className="mt-10 flex items-center gap-6 rounded-lg bg-white p-6 ring-1 ring-line">
                <span className="text-5xl font-bold text-accent">100+</span>
                <span className="text-sm leading-snug text-slate-600">
                  Bridges delivered safely since 1978 — safety of our people and communities is our highest priority
                </span>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {safetyPoints.map((point, i) => (
              <Reveal key={point.title} delay={i * 120}>
                <div className="h-full rounded-lg bg-white p-7 ring-1 ring-line transition-all hover:ring-accent/50">
                  <span className="flex h-11 w-11 items-center justify-center rounded bg-accent/15 text-accent">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                      <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z" strokeLinejoin="round" />
                      <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <h3 className="mt-4 font-bold text-ink">{point.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{point.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
