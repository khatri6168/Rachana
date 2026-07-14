"use client";

import { motion } from "motion/react";

/** Fades each page in on route change (opacity only — transforms would break sticky sections). */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.55, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
