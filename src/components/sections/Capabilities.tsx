import { capabilities } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Capabilities() {
  return (
    <section id="capabilities" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="One Team, Full Delivery Responsibility"
          description="EPC execution backed by in-house engineering, an owned equipment fleet and systems that keep every project measurable and predictable."
        />

        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability, i) => (
            <Reveal key={capability.title} delay={(i % 3) * 120}>
              <div className="flex gap-5">
                <span className="mt-1 text-3xl font-bold text-line" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-ink">{capability.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{capability.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
