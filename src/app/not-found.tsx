import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-ink-deep px-5 text-center">
      <div
        className="animate-glow pointer-events-none absolute left-1/2 top-1/3 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]"
        aria-hidden
      />
      <p className="font-display text-brand-gradient-light relative text-8xl font-bold sm:text-9xl">404</p>
      <h1 className="font-display relative mt-6 text-2xl font-bold text-white sm:text-4xl">
        This span isn&apos;t built yet.
      </h1>
      <p className="relative mt-4 max-w-md text-slate-300">
        The page you&apos;re looking for doesn&apos;t exist — but our bridges always connect. Head back to solid
        ground.
      </p>
      <Link
        href="/"
        className="relative mt-10 rounded-full bg-accent px-8 py-4 text-base font-bold text-ink-deep transition-transform hover:scale-[1.03]"
      >
        Back to Home
      </Link>
    </section>
  );
}
