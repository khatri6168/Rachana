import Image from "next/image";
import Link from "next/link";

type PageHeroProps = {
  title: string;
  description?: string;
  breadcrumb: string;
  /** Background photo from public/images/ */
  image?: string;
};

/** Dark banner shown at the top of every inner page, with optional photo backdrop. */
export default function PageHero({ title, description, breadcrumb, image }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink-deep">
      {image && (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-40" aria-hidden />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-deep via-ink-deep/70 to-ink-deep/40" aria-hidden />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-deep to-transparent" aria-hidden />
        </>
      )}
      {/* Subtle girder-grid backdrop */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.06]" aria-hidden xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="girder" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M0 56L56 0M0 0h56v56H0z" fill="none" stroke="#ffffff" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#girder)" />
      </svg>
      <span className="absolute inset-x-0 bottom-0 h-1 bg-accent" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-36 sm:px-8 sm:pb-24 sm:pt-44">
        <nav className="animate-rise text-sm font-medium text-slate-400" aria-label="Breadcrumb">
          <Link href="/" className="transition-colors hover:text-accent">
            Home
          </Link>
          <span className="mx-2" aria-hidden>
            /
          </span>
          <span className="text-slate-200">{breadcrumb}</span>
        </nav>
        <h1
          className="font-display animate-rise mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl"
          style={{ animationDelay: "0.12s" }}
        >
          {title}
        </h1>
        {description && (
          <p
            className="animate-rise mt-5 max-w-2xl text-lg leading-relaxed text-slate-300"
            style={{ animationDelay: "0.24s" }}
          >
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
