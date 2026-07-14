"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { milestones } from "@/data/site";

/** Animated company journey: a gold spine grows with scroll while milestones reveal alternately. */
export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  const spine = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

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
          Our Journey
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display mt-5 max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-5xl"
        >
          From a small investment to
          <span className="text-brand-gradient"> ₹835 crore</span>
        </motion.h2>

        <div ref={ref} className="relative mt-16">
          {/* Spine */}
          <div className="absolute bottom-0 left-5 top-0 w-px bg-line sm:left-1/2" aria-hidden>
            <motion.div style={{ scaleY: spine }} className="h-full w-px origin-top bg-accent" />
          </div>

          <ol className="space-y-12 sm:space-y-16">
            {milestones.map((milestone, i) => {
              const left = i % 2 === 0;
              return (
                <li key={milestone.year} className="relative">
                  {/* Node */}
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ type: "spring", stiffness: 300, damping: 16 }}
                    className="absolute left-5 top-2 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-accent bg-white sm:left-1/2"
                    aria-hidden
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </motion.span>

                  <motion.div
                    initial={{ opacity: 0, x: left ? -40 : 40, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className={`ml-12 rounded-2xl border border-line bg-white p-7 shadow-sm sm:ml-0 sm:w-[calc(50%-3rem)] ${
                      left ? "" : "sm:ml-auto"
                    }`}
                  >
                    <span className="font-display text-brand-gradient text-3xl font-bold">{milestone.year}</span>
                    <h3 className="font-display mt-2 text-xl font-bold text-ink">{milestone.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{milestone.text}</p>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
