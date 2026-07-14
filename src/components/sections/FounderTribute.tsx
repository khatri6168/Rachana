"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { founder } from "@/data/site";

/** Tribute to the founder — portrait with gold frame beside his story and words. */
export default function FounderTribute() {
  return (
    <section className="relative overflow-hidden bg-paper py-24 sm:py-32">
      <div
        className="animate-glow pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-accent/10 blur-[130px]"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-16">
        {/* Portrait */}
        <motion.figure
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-64 sm:w-80"
        >
          {/* Gold offset frame */}
          <span className="absolute -inset-3 rounded-3xl border border-accent/40" aria-hidden />
          <span className="absolute -bottom-3 -right-3 h-24 w-24 rounded-br-3xl border-b-2 border-r-2 border-accent" aria-hidden />
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image
              src={founder.image}
              alt={`${founder.name}, ${founder.role} of Rachana Construction Co.`}
              fill
              sizes="(max-width: 640px) 256px, 320px"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-5 text-center">
            <p className="font-display text-xl font-bold text-ink">{founder.name}</p>
            <p className="mt-0.5 text-sm font-semibold text-accent">{founder.role}</p>
          </figcaption>
        </motion.figure>

        {/* Story */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-accent sm:text-sm"
          >
            <span className="h-px w-12 bg-accent" aria-hidden />
            Our Founder
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display mt-5 text-3xl font-bold tracking-tight text-ink sm:text-5xl"
          >
            The man who laid
            <span className="text-brand-gradient"> the first stone</span>
          </motion.h2>

          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8 border-l-2 border-accent pl-6"
          >
            <p className="font-display text-xl font-medium italic leading-relaxed text-ink sm:text-2xl">
              &ldquo;{founder.quote}&rdquo;
            </p>
          </motion.blockquote>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-7 text-lg leading-relaxed text-slate-600"
          >
            {founder.tribute}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
