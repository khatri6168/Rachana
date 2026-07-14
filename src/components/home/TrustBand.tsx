"use client";

import { motion } from "motion/react";
import { heroStats } from "@/data/site";
import Counter from "@/components/ui/Counter";

/** Animated stats + government clients — the credibility band. */
export default function TrustBand() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div
        className="animate-glow pointer-events-none absolute left-1/2 top-0 h-96 w-[50rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-accent sm:text-sm"
        >
          Trusted by the Government of India
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display mx-auto mt-5 max-w-3xl text-center text-3xl font-bold tracking-tight text-ink sm:text-5xl"
        >
          The numbers behind
          <span className="text-brand-gradient"> four decades </span>
          of nation-building
        </motion.h2>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line lg:grid-cols-4">
          {heroStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="bg-paper px-6 py-10 text-center"
            >
              <div className="font-display text-4xl font-bold text-ink sm:text-5xl">
                <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <p className="mt-3 text-sm font-medium text-slate-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
