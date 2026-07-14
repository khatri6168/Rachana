import { certifications } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" className="bg-paper py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          align="center"
          eyebrow="Certifications & Registrations"
          title="Credentials You Can Verify"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certification, i) => (
            <Reveal key={certification.title} delay={(i % 3) * 100}>
              <div className="flex h-full items-center gap-5 rounded-lg border border-line bg-white p-6 transition-all hover:border-accent/50 hover:shadow-md">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-accent">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                    <path
                      d="M12 15a5 5 0 100-10 5 5 0 000 10zm0 0l-3 7 3-1.8L15 22l-3-7M12 8v.01M10.3 10.5l3.4-1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <h3 className="font-bold text-ink">{certification.title}</h3>
                  <p className="mt-0.5 text-sm text-slate-500">{certification.subtitle}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
