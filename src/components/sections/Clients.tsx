import { clients } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Clients() {
  // Duplicate the list so the marquee loops seamlessly
  const marqueeItems = [...clients, ...clients];

  return (
    <section id="clients" className="overflow-hidden bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          align="center"
          eyebrow="Clients & Departments"
          title="Trusted by the Institutions That Build India"
          description="Long-standing working relationships with government departments, municipal corporations and public agencies."
        />
      </div>

      <div className="relative mt-14">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" aria-hidden />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" aria-hidden />
        <div className="animate-marquee flex w-max gap-5">
          {marqueeItems.map((client, i) => (
            <div
              key={`${client}-${i}`}
              className="flex h-24 w-64 shrink-0 items-center justify-center rounded-lg border border-line bg-paper px-6 text-center"
            >
              <span className="text-sm font-semibold leading-snug text-ink">{client}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
