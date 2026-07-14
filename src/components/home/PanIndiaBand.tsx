"use client";

import { motion } from "motion/react";
import { states } from "@/data/site";
import Counter from "@/components/ui/Counter";

/** Deep-blue band: the 14 states Rachana has built in. */
export default function PanIndiaBand() {
  return (
    <section className="relative overflow-hidden bg-ink-deep py-20 sm:py-24" aria-label="Pan-India presence">
      <div
        className="animate-glow pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-accent/15 blur-[130px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-accent/10 blur-[110px]"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        {/* Headline + count */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-accent sm:text-sm"
          >
            <span className="h-px w-12 bg-accent" aria-hidden />
            Pan-India Presence
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl"
          >
            One company.
            <span className="text-brand-gradient-light block">
              <Counter value={14} suffix=" states." duration={1400} />
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-5 max-w-md text-lg leading-relaxed text-slate-300"
          >
            Our projects span multiple states, contributing to the nation&apos;s infrastructure development and
            connectivity.
          </motion.p>
        </div>

        {/* State pills */}
        <ul className="flex flex-wrap gap-3">
          {states.map((state, i) => (
            <motion.li
              key={state}
              initial={{ opacity: 0, y: 18, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 backdrop-blur transition-colors hover:border-accent hover:text-accent"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-accent" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                <path d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" fill="currentColor" stroke="none" />
              </svg>
              {state}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
