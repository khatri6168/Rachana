"use client";

import { motion } from "motion/react";
import Image from "next/image";

type ImageRevealProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  delay?: number;
  priority?: boolean;
};

/** Cinematic image reveal: clip wipes open while the photo settles from a zoom. */
export default function ImageReveal({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  delay = 0,
  priority = false,
}: ImageRevealProps) {
  return (
    <motion.div
      initial={{ clipPath: "inset(12% 6% 12% 6%)", opacity: 0 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </motion.div>
    </motion.div>
  );
}
