"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

const phrases = [
  { eyebrow: "Profil Perusahaan", title: "Keandalan lebih dulu", accent: "eksekusi lapangan." },
  { eyebrow: "Cara kami membantu", title: "Lindungi aset kritikal", accent: "sebelum gangguan." },
  { eyebrow: "Yang kami deliver", title: "Visibilitas monitoring", accent: "untuk respons cepat." },
  { eyebrow: "Cara kami bekerja", title: "Siap bermitra", accent: "dukungan & implementasi." },
];

export function AboutNarrativeAnimation() {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.25, 0.7, 0.25]);
  const contentY = useTransform(scrollYProgress, [0, 0.55, 1], [10, 0, -10]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.2, 0.85, 1], [0, 1, 1, 0.55]);

  const [activeIndex, setActiveIndex] = useState(0);
  const active = useMemo(() => phrases[activeIndex % phrases.length], [activeIndex]);

  useEffect(() => {
    if (reduceMotion) return;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => prev + 1);
    }, 2600);
    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  return (
    <div ref={containerRef} className="relative h-full overflow-hidden rounded-[1.4rem] border border-white/10">
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,196,0,0.18),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(255,196,0,0.10),transparent_55%),linear-gradient(145deg,#12313d_0%,#0c1116_65%)]"
        style={reduceMotion ? undefined : { y: backgroundY }}
      />
      <motion.div
        className="pointer-events-none absolute inset-0 bg-diagonal-lines"
        style={reduceMotion ? { opacity: 0.18 } : { opacity: glowOpacity }}
        aria-hidden
      />
      <motion.div
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand/20 blur-[80px]"
        style={reduceMotion ? { opacity: 0.55 } : { opacity: glowOpacity }}
        aria-hidden
      />
      <motion.div
        className="relative flex h-full min-h-[18rem] flex-col items-center justify-center px-6 py-10 text-center"
        style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={reduceMotion ? false : { opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -10, filter: "blur(6px)" }}
            transition={{ duration: reduceMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-brand">
              {active.eyebrow}
            </p>
            <p className="mt-5 font-display text-3xl font-bold leading-[1.02] tracking-tight text-text sm:text-4xl">
              {active.title}
              <span className="mt-2 block text-brand">{active.accent}</span>
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
          {["Proteksi", "Monitoring", "Implementasi", "Dukungan"].map((label) => (
            <span
              key={label}
              className="rounded-full border border-white/10 bg-black/35 px-3 py-2 text-text/90"
            >
              {label}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

