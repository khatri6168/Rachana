import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

/** Full-width call-to-action band used at the bottom of pages. */
export default function CTABand() {
  return (
    <section className="relative overflow-hidden bg-ink-deep">
      <div
        className="animate-glow pointer-events-none absolute left-1/2 top-1/2 h-80 w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[120px]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Have an infrastructure
                <span className="text-brand-gradient-light"> project in mind?</span>
              </h2>
              <p className="mt-4 max-w-xl text-lg text-slate-300">
                Talk to our engineering team about tenders, pre-qualification or a project enquiry.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-white px-8 py-4 text-base font-bold text-accent-dark transition-transform hover:scale-[1.03]"
              >
                Discuss a Project
              </Link>
              <Link
                href="/projects"
                className="rounded-full border border-white/25 px-8 py-4 text-base font-semibold text-white transition-colors hover:border-accent hover:text-accent"
              >
                View Our Projects
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
