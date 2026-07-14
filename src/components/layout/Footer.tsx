import Image from "next/image";
import Link from "next/link";
import { company, navLinks, services } from "@/data/site";

const credentials = ["Est. 1978", "AA-Class Registration", "Special Category-I (Bridges)", "₹835.93 Cr Turnover FY 24–25"];

export default function Footer() {
  return (
    <footer className="bg-white">
      {/* Brand keyline */}
      <div className="h-1 bg-gradient-to-r from-accent-dark via-accent to-[#7ed0ff]" aria-hidden />

      {/* Credentials strip */}
      <div className="border-b border-line bg-paper">
        <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 py-4 sm:px-8">
          {credentials.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm font-semibold text-ink">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-accent" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1.2fr]">
        {/* Brand */}
        <div>
          <Link href="/" aria-label="Rachana Construction Company — Home">
            <Image src="/images/logo.png" alt="Rachana Construction Company" width={190} height={72} className="h-14 w-auto" />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-600">
            Building bridges, flyovers and railway over-bridges for the nation since {company.founded} — one of
            India&apos;s most trusted infrastructure companies.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { label: "LinkedIn", d: "M4 4h4v16H4zM6 2a2 2 0 110 4 2 2 0 010-4zm6 8h4v2c.7-1.2 2-2.4 4-2.4 3.4 0 4 2.2 4 5V20h-4v-6c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V20h-3.7z" },
              { label: "X", d: "M4 4l7.2 9.3L4.4 20h2.5l5.4-5.4L16.8 20H20l-7.5-9.7L18.9 4h-2.5l-4.8 4.9L8 4z" },
              { label: "YouTube", d: "M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 002.4 7.2 26 26 0 002 12a26 26 0 00.4 4.8 2.5 2.5 0 001.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8A26 26 0 0022 12a26 26 0 00-.4-4.8zM10 15V9l5.2 3z" },
            ].map((icon) => (
              <a
                key={icon.label}
                href="#"
                aria-label={icon.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-slate-500 transition-colors hover:border-accent hover:bg-accent hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                  <path d={icon.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-ink">Company</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-600">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-accent">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-ink">Services</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-600">
            {services.map((service) => (
              <li key={service.title}>
                <Link href="/services" className="transition-colors hover:text-accent">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-ink">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600">
            <li className="flex items-start gap-3">
              <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              {company.address}
            </li>
            <li className="flex items-center gap-3">
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M4 5c0 8 7 15 15 15l2-4-4-2-2 2c-3-1.5-5.5-4-7-7l2-2-2-4-4 2z" strokeLinejoin="round" />
              </svg>
              <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-accent">
                {company.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              <a href={`mailto:${company.email}`} className="transition-colors hover:text-accent">
                {company.email}
              </a>
            </li>
          </ul>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-full bg-accent px-6 py-3 text-sm font-bold text-white transition-transform hover:scale-105"
          >
            Discuss a Project
          </Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-line bg-paper">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-slate-500 sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {company.name} All rights reserved.
          </p>
          <p className="font-medium">Building A Stronger Nation. Creating A Sustainable Tomorrow.</p>
        </div>
      </div>
    </footer>
  );
}
