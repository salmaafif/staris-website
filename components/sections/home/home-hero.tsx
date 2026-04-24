"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { CableWaveHeroBackground } from "@/components/visuals/home/cable-wave-hero";
import { AmbientLines } from "@/components/visuals/shared/ambient-lines";
import { useLanguage } from "@/components/language-provider";

type HeroContent = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
};

export function HomeHero({ hero }: { hero: HeroContent }) {
  const { language } = useLanguage();
  const reduceMotion = !!useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 120, damping: 22, mass: 0.25 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 120, damping: 22, mass: 0.25 });
  const parallaxX = useTransform(smoothMouseX, (value) => value * 22);
  const parallaxY = useTransform(smoothMouseY, (value) => value * 16);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const backgroundOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.22]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.55]);
  const crossfadeOpacity = useTransform(scrollYProgress, [0, 0.2, 0.62], [0, 0.18, 1]);
  const bottomGlowOpacity = useTransform(scrollYProgress, [0, 0.2, 0.62], [0, 0.22, 0.55]);

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -54]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75, 1], [1, 0.55, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.985]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative z-20 -mt-[28svh] flex min-h-[116svh] flex-col overflow-hidden bg-[linear-gradient(180deg,rgba(6,3,0,0)_0%,rgba(10,8,4,0.78)_16%,rgba(13,13,13,0.96)_34%,rgb(var(--canvas))_56%)] pt-[max(22svh,7rem)]"
      onPointerMove={(event) => {
        if (reduceMotion) return;
        if (event.pointerType !== "mouse") return;
        const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        mouseX.set(x);
        mouseY.set(y);
      }}
      onPointerLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
    >
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 24svh)" }}
      >
        <div className="absolute inset-x-0 top-0 h-[34svh] bg-[linear-gradient(180deg,rgba(6,3,0,0)_0%,rgba(6,3,0,0.28)_48%,rgba(13,13,13,0.8)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-[40svh] bg-[radial-gradient(circle_at_50%_0%,rgba(255,213,76,0.16),transparent_38%)]" />

        <AmbientLines />

        <motion.div
          className="absolute inset-0"
          style={
            reduceMotion
              ? undefined
              : { y: backgroundY, opacity: backgroundOpacity }
          }
          transition={reduceMotion ? undefined : { duration: 0.4, ease: "easeOut" }}
        >
          <CableWaveHeroBackground parallaxX={parallaxX} parallaxY={parallaxY} />
        </motion.div>

        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/30 to-black/60"
          style={reduceMotion ? undefined : { opacity: overlayOpacity }}
        />
      </div>

      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[34rem] bg-[linear-gradient(to_bottom,rgb(18_18_18/0)_0%,rgb(18_18_18/0)_36%,rgb(18_18_18/0.45)_68%,rgb(18_18_18/0.85)_86%,rgb(18_18_18/1)_100%)]"
        style={reduceMotion ? undefined : { opacity: crossfadeOpacity }}
      />

      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-[radial-gradient(circle_at_50%_20%,rgba(240,191,17,0.08),transparent_62%)]"
        style={reduceMotion ? undefined : { opacity: bottomGlowOpacity }}
      />

      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-4 pb-16 pt-10 text-center sm:px-6 lg:px-8 lg:pb-20 lg:pt-12"
        style={
          reduceMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity, scale: contentScale }
        }
      >
        <Reveal>
          {hero.eyebrow ? (
            <div className="mx-auto inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.22em] text-brand backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-brand animate-pulseGlow" />
              {hero.eyebrow}
            </div>
          ) : null}

          <h1 className="mx-auto mt-7 max-w-3xl font-display text-5xl font-bold leading-[0.92] tracking-tight text-text drop-shadow-[0_10px_32px_rgba(0,0,0,0.55)] sm:text-6xl lg:text-7xl">
            {hero.title}
            <span className="mt-3 block text-brand drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)]">
              {hero.accent}
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-[2.1] text-text sm:text-lg">
            <span className="box-decoration-clone rounded-sm bg-brand/20 px-2 py-1 text-text">
              {hero.description}
            </span>
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center rounded-full bg-brand px-7 py-3.5 text-sm font-semibold tracking-wide text-[#2f2400] shadow-glow transition duration-300 hover:-translate-y-0.5 hover:bg-brand-strong"
            >
              {language === "id" ? "Minta Konsultasi" : "Request Consultation"}
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center rounded-full border border-brand/55 bg-white/[0.02] px-7 py-3.5 text-sm font-semibold tracking-wide text-text transition duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-white/5"
            >
              {language === "id" ? "Lihat Produk" : "View Products"}
            </Link>
          </div>
        </Reveal>
      </motion.div>
    </section>
  );
}
