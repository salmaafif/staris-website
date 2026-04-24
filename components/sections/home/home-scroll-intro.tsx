"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/components/language-provider";
import { HomeIntroBackground } from "@/components/three/home-intro-background";
import { AmbientLines } from "@/components/visuals/shared/ambient-lines";

export function HomeScrollIntro() {
  const { language } = useLanguage();
  const reduceMotion = !!useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.2,
  });

  const introOpacity = useTransform(smoothProgress, [0, 0.48, 0.74], [1, 0.94, 0]);
  const introY = useTransform(smoothProgress, [0, 1], [0, -64]);
  const introScale = useTransform(smoothProgress, [0, 1], [1, 0.95]);
  const cueOpacity = useTransform(smoothProgress, [0, 0.3, 0.52], [0.98, 0.82, 0]);
  const overlayOpacity = useTransform(smoothProgress, [0, 0.42, 1], [0.14, 0.24, 0.72]);
  const ambientBlendOpacity = useTransform(smoothProgress, [0.44, 0.76, 1], [0, 0.26, 0.86]);
  const bottomBlendOpacity = useTransform(smoothProgress, [0.5, 0.82, 1], [0.08, 0.72, 1]);
  const backgroundVeilOpacity = useTransform(smoothProgress, [0, 0.38, 0.72, 1], [0.32, 0.22, 0.1, 0.42]);
  const topVeilOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.44, 0.22, 0.08]);
  const heroBridgeOpacity = useTransform(smoothProgress, [0.58, 0.82, 1], [0, 0.34, 0.92]);

  const copy = language === "id"
    ? {
        eyebrow: "Ekosistem Staris",
        title: "Proteksi dan monitoring Staris hadir lebih dulu sebagai pembuka yang bergerak mengikuti scroll.",
        description:
          "Scene 3D ini dimulai dengan fokus penuh pada asset, lalu perlahan membuka jalan ke homepage utama sampai visualnya menyatu dengan hero section Staris.",
        cue: "Eksplorasi solusi Staris",
      }
    : {
        eyebrow: "Staris Ecosystem",
        title: "More reliable operation ready in the field.",
        description:
          "",
        cue: "Explore Staris Solutions",
      };

  return (
    <section ref={sectionRef} className="relative h-[240svh] bg-[#060300]">
      <div 
        className="sticky top-0 h-svh overflow-hidden bg-[#060300]"
        style={{ WebkitMaskImage: "linear-gradient(to bottom, black 85%, transparent 100%)" }}
      >
        <HomeIntroBackground scrollProgress={smoothProgress} />

        <motion.div
          className="pointer-events-none absolute inset-0"
          style={reduceMotion ? undefined : { opacity: ambientBlendOpacity }}
        >
          <AmbientLines />
        </motion.div>

        <motion.div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgba(255,223,124,0.22),transparent_26%),linear-gradient(180deg,rgba(0,0,0,0.58)_0%,rgba(0,0,0,0.18)_42%,rgba(0,0,0,0)_70%)]"
          style={reduceMotion ? undefined : { opacity: topVeilOpacity }}
        />

        <motion.div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_52%_24%,rgba(255,223,124,0.24),transparent_30%),radial-gradient(circle_at_50%_46%,rgba(255,213,4,0.12),transparent_40%),radial-gradient(circle_at_78%_26%,rgba(201,109,21,0.2),transparent_24%),radial-gradient(circle_at_24%_74%,rgba(112,129,36,0.18),transparent_26%)]"
          style={reduceMotion ? undefined : { opacity: backgroundVeilOpacity }}
        />

        <motion.div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.03)_34%,rgba(0,0,0,0.44)_100%)]"
          style={reduceMotion ? undefined : { opacity: overlayOpacity }}
        />

        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[48svh] bg-[linear-gradient(to_bottom,rgba(8,6,2,0)_0%,rgba(8,6,2,0.08)_18%,rgba(10,10,10,0.38)_46%,rgba(13,13,13,0.88)_78%,rgba(13,13,13,1)_100%)]"
          style={reduceMotion ? undefined : { opacity: bottomBlendOpacity }}
        />

        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[58svh] bg-[radial-gradient(circle_at_50%_110%,rgba(255,212,67,0.16),transparent_34%),linear-gradient(180deg,rgba(13,13,13,0)_0%,rgba(13,13,13,0.08)_22%,rgba(13,13,13,0.72)_58%,rgba(13,13,13,1)_100%)]"
          style={reduceMotion ? undefined : { opacity: heroBridgeOpacity }}
        />

        <div
          className="pointer-events-none absolute left-1/2 top-[18%] h-[26rem] w-[26rem] -translate-x-1/2 rounded-full blur-[150px]"
          style={{ background: "rgba(255, 214, 88, 0.16)" }}
          aria-hidden
        />

        <div className="relative z-10 flex h-full items-end px-4 pb-10 sm:px-6 sm:pb-12 lg:px-8 lg:pb-16">
          <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-8">
            <motion.div
              className="max-w-2xl rounded-[2rem] border border-[rgba(255,214,88,0.18)] bg-[linear-gradient(180deg,rgba(18,12,5,0.72)_0%,rgba(10,8,4,0.48)_100%)] px-6 py-6 shadow-[0_18px_90px_rgba(0,0,0,0.34)] backdrop-blur-xl sm:px-8 sm:py-8"
              style={
                reduceMotion
                  ? undefined
                  : { opacity: introOpacity, y: introY, scale: introScale }
              }
            >
              <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-brand">
                <span className="h-2 w-2 rounded-full bg-brand shadow-[0_0_18px_rgba(240,191,17,0.72)]" />
                {copy.eyebrow}
              </div>
              <h2 className="mt-5 max-w-xl font-display text-4xl font-semibold leading-[0.96] tracking-tight text-text sm:text-5xl lg:text-6xl">
                {copy.title}
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-8 text-[rgba(251,248,242,0.72)] sm:text-base">
                {copy.description}
              </p>
            </motion.div>

            <motion.div
              className="hidden items-center gap-4 rounded-full border border-white/10 bg-black/25 px-5 py-3 text-xs uppercase tracking-[0.22em] text-[rgba(251,248,242,0.72)] backdrop-blur-md lg:inline-flex"
              style={reduceMotion ? undefined : { opacity: cueOpacity }}
            >
              <span>{copy.cue}</span>
              <span className="flex h-10 w-6 items-start justify-center rounded-full border border-brand/35 px-1.5 py-1">
                <span className="moncube-scroll-cue h-2.5 w-2.5 rounded-full bg-brand shadow-[0_0_14px_rgba(240,191,17,0.52)]" />
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
