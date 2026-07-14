"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { company } from "@/data/site";
import ImageReveal from "@/components/ui/ImageReveal";

const chips = ["AA-Class Registered", "Special Category-I (Bridges)", "100+ Bridges Delivered", "Pan-India — 14 States"];

/** Home-page introduction: photo + story + credential chips. */
export default function WhoWeAre() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* Photo with floating badge */}
        <div className="relative">
          <ImageReveal
            src="/images/proj-udhna.jpg"
            alt="Udhna railway over-bridge, Surat — built by Rachana on EPC basis"
            className="h-80 rounded-2xl sm:h-[26rem]"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="absolute -bottom-6 left-6 rounded-2xl bg-accent px-7 py-5 shadow-2xl shadow-black/40"
          >
            <p className="font-display text-4xl font-bold text-white">47+</p>
            <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-white/85">
              Years Building India
            </p>
          </motion.div>
        </div>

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
            Who We Are
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display mt-5 text-3xl font-bold tracking-tight text-ink sm:text-5xl"
          >
            A government contractor
            <span className="text-brand-gradient"> India relies on</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-lg leading-relaxed text-slate-600"
          >
            Established in {company.founded} by Late Shri Ishwarbhai Shivaramdas Patel, Rachana Construction has grown
            into an AA-Class, Special Category-I contractor with a ₹835.93 crore turnover — building the bridges,
            flyovers and railway over-bridges that government authorities across 14 states trust with their most
            demanding projects.
          </motion.p>

          <motion.ul
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            {chips.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-line bg-paper px-4 py-2 text-sm font-semibold text-ink"
              >
                {chip}
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10"
          >
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-bold text-white transition-transform hover:scale-[1.03]"
            >
              More About Us
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                <path d="M5 12h14m-6-6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
