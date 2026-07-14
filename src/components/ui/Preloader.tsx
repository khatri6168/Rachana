"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useIntro } from "./IntroContext";

/** Branded intro curtain shown once per visit; signals the page when it lifts. */
export default function Preloader() {
  const [hidden, setHidden] = useState(false);
  const { finish } = useIntro();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHidden(true);
      finish();
      return;
    }
    // Lift the curtain, then let page animations start as it slides away
    const hideTimer = setTimeout(() => setHidden(true), 1500);
    const introTimer = setTimeout(() => finish(), 1800);
    return () => {
      clearTimeout(hideTimer);
      clearTimeout(introTimer);
    };
  }, [finish]);

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
          aria-hidden
        >
          <motion.div
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <Image src="/images/logo-full.png" alt="" width={340} height={130} priority className="h-auto w-72 sm:w-80" />
          </motion.div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.9, ease: "easeInOut" }}
            className="mt-8 h-0.5 w-44 origin-left bg-accent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
