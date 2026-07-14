"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { leadership } from "@/data/site";

/** Leadership cards with monogram avatars. */
export default function Leadership() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-accent sm:text-sm"
        >
          <span className="h-px w-12 bg-accent" aria-hidden />
          Leadership
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display mt-5 max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-5xl"
        >
          The engineers behind
          <span className="text-brand-gradient"> every span</span>
        </motion.h2>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {leadership.map((person, i) => (
            <motion.article
              key={person.name}
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="group rounded-2xl border border-line bg-paper p-8 text-center transition-all hover:border-accent/50 hover:shadow-md"
            >
              {person.image ? (
                <span className="relative mx-auto block h-24 w-24 overflow-hidden rounded-full ring-2 ring-accent/60 transition-transform duration-500 group-hover:scale-110">
                  <Image src={person.image} alt={person.name} fill sizes="96px" className="object-cover" />
                </span>
              ) : (
                <span className="font-display mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#7ed0ff] to-[#1799d6] text-3xl font-bold text-white transition-transform duration-500 group-hover:scale-110">
                  {person.name
                    .split(" ")
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join("")}
                </span>
              )}
              <h3 className="font-display mt-6 text-xl font-bold text-ink">{person.name}</h3>
              <p className="mt-1 text-sm font-semibold text-accent">{person.role}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">{person.line}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
