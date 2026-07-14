import { services } from "@/data/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const icons: Record<string, React.ReactNode> = {
  bridge: <path d="M2 18h20M4 18v-5m16 5v-5M4 13c4-6 12-6 16 0M8 18v-3M12 18v-4.5M16 18v-3" strokeLinecap="round" />,
  flyover: <path d="M2 17c6-6 14-6 20 0M6 14.5V19M18 14.5V19M2 20h20M12 12.5V19" strokeLinecap="round" />,
  rail: <path d="M2 15h20M2 19h20M6 15v4m4-4v4m4-4v4m4-4v4M4 15c3-5 13-5 16 0" strokeLinecap="round" />,
  road: <path d="M4 20L9 4h6l5 16M12 5v2.5M12 11v2.5M12 17v2.5" strokeLinecap="round" strokeLinejoin="round" />,
  marine: <path d="M12 3v13m0 0c-3 0-6-1.5-8-4 0 5 3.5 8 8 8s8-3 8-8c-2 2.5-5 4-8 4zM8 6h8" strokeLinecap="round" strokeLinejoin="round" />,
  dam: <path d="M3 20h18M5 20V8l6-4v16M11 8h8v12M14 11v2m3-2v2m-3 4v2m3-2v2" strokeLinecap="round" strokeLinejoin="round" />,
  water: <path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11zM9 14a3 3 0 003 3" strokeLinecap="round" />,
  urban: <path d="M3 21h18M5 21V11m14 10V11M3 11h18M12 3L4 8h16l-8-5zM8 21v-6m4 6v-6m4 6v-6" strokeLinecap="round" strokeLinejoin="round" />,
};

export default function Services() {
  return (
    <section id="services" className="bg-paper py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Core Services"
          title="Infrastructure That Moves a Region Forward"
          description="From landmark river bridges to the culverts nobody notices, we deliver the full spectrum of civil infrastructure with the same engineering discipline."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 120}>
              <div className="group relative h-full overflow-hidden rounded-lg bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" aria-hidden />
                <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-ink text-accent">
                  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                    {icons[service.icon]}
                  </svg>
                </span>
                <h3 className="mt-6 text-xl font-bold text-ink">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{service.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
