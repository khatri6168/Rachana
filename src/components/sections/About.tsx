import Link from "next/link";
import { about } from "@/data/site";
import ImageReveal from "@/components/ui/ImageReveal";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

type AboutProps = {
  /** Render a "More About Us" link (used on the home page) */
  showLink?: boolean;
};

export default function About({ showLink = false }: AboutProps) {
  return (
    <section id="about" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Copy */}
          <div>
            <SectionHeading eyebrow="About the Company" title={about.heading} />
            {about.paragraphs.map((paragraph, i) => (
              <Reveal key={i} delay={100 + i * 100}>
                <p className="mt-6 text-lg leading-relaxed text-slate-600">{paragraph}</p>
              </Reveal>
            ))}
            <Reveal delay={300}>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="rounded-lg border-l-4 border-accent bg-paper p-6">
                  <h3 className="font-display text-lg font-bold text-ink">Our Vision</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{about.vision}</p>
                </div>
                <div className="rounded-lg border-l-4 border-accent bg-paper p-6">
                  <h3 className="font-display text-lg font-bold text-ink">Our Mission</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{about.mission}</p>
                </div>
              </div>
            </Reveal>
            {showLink && (
              <Reveal delay={400}>
                <Link
                  href="/about"
                  className="mt-8 inline-flex items-center gap-2 rounded bg-ink px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-accent"
                >
                  More About Us
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M5 12h14m-6-6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </Reveal>
            )}
          </div>

          {/* Photo + highlights grid */}
          <div className="grid content-start gap-5 sm:grid-cols-2">
            <ImageReveal
              src="/images/proj-dehgam.jpg"
              alt="Dehgam Junction flyover on the SP Ring Road, Ahmedabad"
              className="h-64 rounded-lg sm:col-span-2 sm:h-80"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {about.highlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 120}>
                <div className="group h-full rounded-lg border border-line bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg">
                  <span className="flex h-11 w-11 items-center justify-center rounded bg-ink text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
