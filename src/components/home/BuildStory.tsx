"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { buildSteps } from "@/data/site";

/**
 * Pinned scroll-storytelling: the section stays fixed while scrolling,
 * and the four construction stages reveal one by one — the bridge on the
 * right builds itself stage by stage.
 */
export default function BuildStory() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(buildSteps.length - 1, Math.floor(v * buildSteps.length)));
  });

  const stage = (n: number) => ({
    initial: { opacity: 0 },
    animate: { opacity: active >= n ? 1 : 0.08 },
    transition: { duration: 0.7 },
  });

  return (
    <section className="bg-paper" aria-label="How we build a bridge">
      <div ref={ref} className="relative h-[400vh]">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            {/* Left: step text, swapped one by one */}
            <div>
              <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.35em] text-accent sm:text-sm">
                <span className="h-px w-12 bg-accent" aria-hidden />
                How We Build
              </p>

              <div className="relative mt-6 min-h-56 sm:min-h-52">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 42 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -42 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="font-display text-brand-gradient text-7xl font-bold sm:text-8xl">
                      {buildSteps[active].step}
                    </span>
                    <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                      {buildSteps[active].title}
                    </h2>
                    <p className="mt-4 max-w-md text-lg leading-relaxed text-slate-600">
                      {buildSteps[active].text}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Progress rail */}
              <div className="mt-10 flex items-center gap-3">
                {buildSteps.map((s, i) => (
                  <div key={s.step} className="h-1 w-16 overflow-hidden rounded-full bg-line">
                    <motion.div
                      className="h-full bg-accent"
                      initial={false}
                      animate={{ scaleX: active >= i ? 1 : 0 }}
                      style={{ transformOrigin: "left" }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Right (below text on mobile): bridge that assembles stage by stage */}
            <div className="mt-2 lg:mt-0">
              <svg viewBox="0 0 640 400" className="max-h-[30vh] w-full lg:max-h-none" fill="none" aria-hidden>
                {/* Water */}
                <rect x="0" y="330" width="640" height="70" fill="#dceefb" />
                <line x1="0" y1="332" x2="640" y2="332" stroke="#1799d6" strokeOpacity="0.45" />

                {/* Stage 1: foundations & piles */}
                <motion.g {...stage(0)}>
                  {[120, 320, 520].map((x) => (
                    <g key={x}>
                      <rect x={x - 26} y={318} width="52" height="14" rx="3" fill="#9db7ca" />
                      {[-14, 0, 14].map((dx) => (
                        <line key={dx} x1={x + dx} y1={332} x2={x + dx} y2={388} stroke="#8fabc0" strokeWidth="7" strokeDasharray="6 5" />
                      ))}
                    </g>
                  ))}
                </motion.g>

                {/* Stage 2: piers */}
                <motion.g {...stage(1)}>
                  {[120, 320, 520].map((x) => (
                    <g key={x}>
                      <rect x={x - 12} y={230} width="24" height="90" fill="#5b7d97" />
                      <rect x={x - 34} y={216} width="68" height="16" rx="3" fill="#4a708c" />
                    </g>
                  ))}
                </motion.g>

                {/* Stage 3: girders + deck */}
                <motion.g {...stage(2)}>
                  <rect x="0" y="200" width="640" height="18" fill="#54788f" />
                  {[60, 220, 420, 580].map((x) => (
                    <path key={x} d={`M${x - 40} 218 h80 l-10 12 h-60 z`} fill="#3f6480" />
                  ))}
                  <rect x="0" y="194" width="640" height="7" fill="#6f92a9" />
                </motion.g>

                {/* Stage 4: finishing — railing, road, lights, vehicles */}
                <motion.g {...stage(3)}>
                  <rect x="0" y="188" width="640" height="6" fill="#1799d6" />
                  {[80, 240, 400, 560].map((x) => (
                    <g key={x}>
                      <line x1={x} y1={188} x2={x} y2={158} stroke="#54788f" strokeWidth="4" />
                      <circle cx={x} cy={152} r="6" fill="#38b6ff" />
                    </g>
                  ))}
                  {/* Little truck */}
                  <motion.g
                    initial={{ x: -80 }}
                    animate={active >= 3 ? { x: 720 } : { x: -80 }}
                    transition={{ duration: 5, repeat: active >= 3 ? Infinity : 0, ease: "linear" }}
                  >
                    <rect x="0" y="170" width="34" height="16" rx="3" fill="#1799d6" />
                    <rect x="30" y="176" width="16" height="10" rx="2" fill="#7ed0ff" />
                    <circle cx="10" cy="188" r="4" fill="#0d3b5c" stroke="#54788f" strokeWidth="2" />
                    <circle cx="36" cy="188" r="4" fill="#0d3b5c" stroke="#54788f" strokeWidth="2" />
                  </motion.g>
                </motion.g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
