"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { company } from "@/data/site";
import { useIntro } from "@/components/ui/IntroContext";

const line1 = ["Building", "Bridges."];
const line2 = ["Connecting", "a", "Nation."];

/** Rotating hero backdrops — swap for the company's best project photos */
const slides = [
  { src: "/images/hero-extradosed.jpg", alt: "Extradosed bridge at Ahmedabad, built by Rachana Construction" },
  { src: "/images/proj-deesa.jpg", alt: "Deesa 4-lane elevated corridor on NH-27" },
  { src: "/images/proj-patna.jpg", alt: "Elevated rotary of the Mithapur–Yarpur flyover, Patna" },
];

const SLIDE_MS = 7000;

/** Deck anchor points for the cable fan */
const cableAnchors = [180, 300, 420, 540, 900, 1020, 1140, 1260];

/**
 * Animated cable-stayed bridge: deck draws, pylon rises, cables fan out,
 * then golden traffic streaks keep flowing forever. Waits for `play`
 * (the preloader curtain lifting) before starting.
 */
function BridgeScene({ play }: { play: boolean }) {
  return (
    <svg viewBox="0 0 1440 150" className="h-auto w-full" preserveAspectRatio="xMidYMax meet" fill="none" aria-hidden>
      <defs>
        <linearGradient id="head-lights" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4fc3ff" stopOpacity="0" />
          <stop offset="100%" stopColor="#b8e6ff" />
        </linearGradient>
        <linearGradient id="tail-lights" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ff5a4e" />
          <stop offset="100%" stopColor="#ff5a4e" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Deck */}
      <motion.line
        x1="-20" y1="105" x2="1460" y2="105"
        stroke="#66788c" strokeWidth="8"
        initial={{ pathLength: 0 }}
        animate={play ? { pathLength: 1 } : {}}
        transition={{ duration: 1.4, delay: 0.5, ease: "easeInOut" }}
      />
      <motion.line
        x1="-20" y1="99" x2="1460" y2="99"
        stroke="#4fc3ff" strokeWidth="2.5"
        initial={{ pathLength: 0 }}
        animate={play ? { pathLength: 1 } : {}}
        transition={{ duration: 1.4, delay: 0.7, ease: "easeInOut" }}
      />

      {/* Deck piers */}
      {[240, 480, 960, 1200].map((x, i) => (
        <motion.line
          key={x}
          x1={x} y1="109" x2={x} y2="150"
          stroke="#3f4d5c" strokeWidth="10"
          initial={{ pathLength: 0 }}
          animate={play ? { pathLength: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.9 + i * 0.12, ease: "easeOut" }}
        />
      ))}

      {/* Pylon — A-shape rising from the deck */}
      <motion.path
        d="M696 150 L716 14 L724 14 L744 150"
        stroke="#8195a9" strokeWidth="7" strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={play ? { pathLength: 1 } : {}}
        transition={{ duration: 1.2, delay: 1.5, ease: "easeOut" }}
      />
      <motion.line
        x1="705" y1="74" x2="735" y2="74"
        stroke="#8195a9" strokeWidth="5"
        initial={{ opacity: 0 }}
        animate={play ? { opacity: 1 } : {}}
        transition={{ delay: 2.4, duration: 0.4 }}
      />

      {/* Cable fan — one by one */}
      {cableAnchors.map((x, i) => (
        <motion.line
          key={x}
          x1="720" y1="24" x2={x} y2="101"
          stroke="#9fb2c5" strokeWidth="2.2" strokeOpacity="0.9"
          initial={{ pathLength: 0 }}
          animate={play ? { pathLength: 1 } : {}}
          transition={{ duration: 0.55, delay: 2.7 + i * 0.14, ease: "easeOut" }}
        />
      ))}

      {/* Traffic — headlights flowing right, forever */}
      <motion.rect
        y="91" width="130" height="4.5" rx="2" fill="url(#head-lights)"
        initial={{ x: -160, opacity: 0 }}
        animate={play ? { x: 1500, opacity: [0, 1, 1, 1] } : {}}
        transition={{ delay: 4.2, duration: 4.5, repeat: Infinity, ease: "linear", times: [0, 0.05, 0.95, 1] }}
      />
      <motion.rect
        y="91" width="80" height="4" rx="2" fill="url(#head-lights)"
        initial={{ x: -120, opacity: 0 }}
        animate={play ? { x: 1500, opacity: [0, 1, 1, 1] } : {}}
        transition={{ delay: 6.6, duration: 5.6, repeat: Infinity, ease: "linear", times: [0, 0.05, 0.95, 1] }}
      />
      {/* Tail lights flowing left */}
      <motion.rect
        y="110" width="110" height="4" rx="2" fill="url(#tail-lights)"
        initial={{ x: 1500, opacity: 0 }}
        animate={play ? { x: -180, opacity: [0, 0.9, 0.9, 0] } : {}}
        transition={{ delay: 5.4, duration: 5.2, repeat: Infinity, ease: "linear", times: [0, 0.05, 0.95, 1] }}
      />

      {/* Water shimmer */}
      {[122, 133, 144].map((y, i) => (
        <motion.line
          key={y}
          x1={140 + i * 260} y1={y} x2={420 + i * 260} y2={y}
          stroke="#4fc3ff" strokeWidth="1.5"
          initial={{ opacity: 0 }}
          animate={play ? { opacity: [0.05, 0.3, 0.05] } : {}}
          transition={{ delay: 3 + i, duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

export default function HeroCinematic() {
  const ref = useRef<HTMLElement>(null);
  const [slide, setSlide] = useState(0);
  const { done: play } = useIntro();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Rotate backdrops — only after the intro curtain lifts
  useEffect(() => {
    if (!play) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setSlide((current) => (current + 1) % slides.length), SLIDE_MS);
    return () => clearInterval(timer);
  }, [play]);

  // On scroll-out: just a clean fade with a slight drift — layers never cross
  const textY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 50]);

  const word = (delayBase: number) => ({
    hidden: { y: "110%", opacity: 0 },
    show: (i: number) => ({
      y: "0%",
      opacity: 1,
      transition: { delay: delayBase + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
    }),
  });

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink-deep">
      {/* Crossfading Ken Burns slideshow — kept bright and clear */}
      <motion.div style={{ y: photoY }} className="absolute inset-0" aria-hidden>
        <AnimatePresence>
          <motion.div
            key={slide}
            initial={{ opacity: 0, scale: 1.14 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.4, ease: "easeInOut" },
              scale: { duration: (SLIDE_MS + 2000) / 1000, ease: "linear" },
            }}
            className="absolute inset-0"
          >
            <Image
              src={slides[slide].src}
              alt={slides[slide].alt}
              fill
              priority={slide === 0}
              sizes="100vw"
              quality={90}
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Light grade: dark only where the text sits, photo stays visible */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink-deep/90 via-ink-deep/40 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink-deep to-transparent" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink-deep/70 to-transparent" aria-hidden />

      {/* Content — centered in the space above the bridge */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto my-auto w-full max-w-7xl px-5 pb-10 pt-28 sm:px-8"
      >
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={play ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.8 }}
          className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-accent sm:text-sm"
        >
          <span className="h-px w-12 bg-accent" aria-hidden />
          Government Bridge Contractors · Est. {company.founded}
        </motion.p>

        <h1 className="font-display mt-8 text-[13vw] font-bold leading-[0.98] tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)] sm:text-7xl lg:text-[6.5rem]">
          <span className="block overflow-hidden pb-1">
            {line1.map((w, i) => (
              <motion.span
                key={w}
                custom={i}
                variants={word(0.35)}
                initial="hidden"
                animate={play ? "show" : "hidden"}
                className="mr-[0.28em] inline-block"
              >
                {w}
              </motion.span>
            ))}
          </span>
          <span className="block overflow-hidden pb-2">
            {line2.map((w, i) => (
              <motion.span
                key={w}
                custom={i}
                variants={word(0.65)}
                initial="hidden"
                animate={play ? "show" : "hidden"}
                className={`mr-[0.28em] inline-block ${i === 2 ? "text-brand-gradient-light" : ""}`}
              >
                {w}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 28 }}
          animate={play ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.25, duration: 0.9 }}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-200 drop-shadow-[0_1px_10px_rgba(0,0,0,0.5)] sm:text-xl"
        >
          An <strong className="font-semibold text-white">AA-Class, Special Category-I</strong> bridge contractor since
          1978 — 100+ bridges delivered across India with a ₹835.93 crore turnover in FY 2024–25.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={play ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.5, duration: 0.9 }}
          className="mt-10 flex flex-wrap items-center gap-5"
        >
          <Link
            href="/projects"
            className="group relative overflow-hidden rounded-full bg-accent px-8 py-4 text-base font-bold text-white transition-transform hover:scale-[1.03]"
          >
            <span className="relative z-10">Explore Our Bridges</span>
            <span
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              aria-hidden
            />
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-white/30 bg-black/20 px-8 py-4 text-base font-semibold text-white backdrop-blur transition-colors hover:border-accent hover:text-accent"
          >
            Request Company Profile
          </Link>
        </motion.div>
      </motion.div>

      {/* Animated cable-stayed bridge — in flow so it's never cropped */}
      <div className="pointer-events-none relative" aria-hidden>
        <BridgeScene play={play} />
      </div>

      {/* Slide indicators */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={play ? { opacity: 1 } : {}}
        transition={{ delay: 2 }}
        className="absolute bottom-6 right-5 z-10 flex gap-2 sm:right-8"
        aria-hidden
      >
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            tabIndex={-1}
            onClick={() => setSlide(i)}
            className="pointer-events-auto h-1 w-10 overflow-hidden rounded-full bg-white/25"
          >
            {i === slide && play && (
              <motion.span
                key={slide}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
                className="block h-full w-full origin-left bg-accent"
              />
            )}
          </button>
        ))}
      </motion.div>

    </section>
  );
}
