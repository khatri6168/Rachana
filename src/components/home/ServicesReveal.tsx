"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { services } from "@/data/site";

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

/** Dark, staggered services grid — cards rise one by one on scroll. */
export default function ServicesReveal() {
  return (
    <section className="relative overflow-hidden bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-accent sm:text-sm"
        >
          <span className="h-px w-12 bg-accent" aria-hidden />
          What We Build
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display mt-5 max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-5xl"
        >
          Every structure a region needs to
          <span className="text-brand-gradient"> move forward</span>
        </motion.h2>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.12 }}
              className="group relative overflow-hidden rounded-2xl border border-line bg-white p-8 shadow-sm transition-all hover:border-accent/50 hover:shadow-md"
            >
              <span
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden
              />
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/15 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  {icons[service.icon]}
                </svg>
              </span>
              <h3 className="font-display mt-6 text-xl font-bold text-ink">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Explore All Services
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M5 12h14m-6-6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
