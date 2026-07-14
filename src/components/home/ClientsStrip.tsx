import { clients } from "@/data/site";

/** Client list right below the hero — the authorities Rachana builds for. */
export default function ClientsStrip() {
  const row = [...clients, ...clients];

  return (
    <section className="border-b border-line bg-white py-10" aria-label="Our clients">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
        Trusted by India&apos;s Leading Authorities
      </p>
      <div className="relative mt-6 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" aria-hidden />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" aria-hidden />
        <div className="animate-marquee flex w-max gap-4">
          {row.map((client, i) => (
            <div
              key={`${client}-${i}`}
              className="flex h-16 w-64 shrink-0 items-center justify-center rounded-xl border border-line bg-paper px-5 text-center"
            >
              <span className="text-[13px] font-semibold leading-snug text-ink">{client}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
