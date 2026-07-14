import { sustainabilityPoints } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Sustainability() {
  return (
    <section id="sustainability" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Sustainability"
          title="Infrastructure That Respects Its Surroundings"
          description="We build for the long term — which means minimising what we take from the environment and maximising what we give back to communities."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {sustainabilityPoints.map((point, i) => (
            <Reveal key={point.title} delay={i * 100}>
              <div className="group h-full rounded-lg border border-line p-7 transition-all hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-lg">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                    <path
                      d="M6 15c0-5 4-9 12-9 0 8-4 12-9 12a5 5 0 01-3-3zM6 15c-1 1.5-2 3.5-2 6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{point.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
