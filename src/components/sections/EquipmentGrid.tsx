import { equipment } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/** Owned equipment for bridges & mass concrete work. */
export default function EquipmentGrid() {
  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Equipment Strength"
          title="Plant & Machinery for Bridges and Mass Concrete"
          description="An owned, in-house maintained fleet — from piling rigs and batch-mix plants to 100-tonne cranes and pre-stressing systems."
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {equipment.map((item, i) => (
            <Reveal key={item} delay={(i % 3) * 90}>
              <li className="flex items-center gap-4 rounded-xl border border-line bg-paper px-5 py-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M14 6l4 4-8 8H6v-4l8-8zM12 8l4 4M4 20h16" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-sm font-semibold text-ink">{item}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
