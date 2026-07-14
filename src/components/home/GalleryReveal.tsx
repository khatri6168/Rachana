"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { gallery } from "@/data/site";

/** "From Our Sites" — real construction photography with cinematic wipe reveals. */
export default function GalleryReveal() {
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
          From Our Sites
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display mt-5 max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-5xl"
        >
          Where the real work
          <span className="text-brand-gradient"> happens</span>
        </motion.h2>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((photo, i) => (
            // Viewport detection lives on the unclipped parent — a fully
            // clipped element has zero visible area and never intersects.
            <motion.figure
              key={photo.src + i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              className={`group relative h-72 sm:h-80 ${i % 3 === 1 ? "lg:translate-y-10" : ""}`}
            >
              <motion.div
                variants={{
                  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
                  show: { clipPath: "inset(0% 0% 0% 0%)" },
                }}
                transition={{ duration: 0.9, delay: (i % 3) * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 overflow-hidden rounded-2xl"
              >
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-deep/90 via-transparent to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-5 opacity-90 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    {photo.tag}
                  </span>
                  <p className="mt-2.5 font-semibold text-white">{photo.caption}</p>
                </figcaption>
              </motion.div>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
