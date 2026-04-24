"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { ProductsHeroBackground } from "@/components/visuals/products/products-hero-background";
import { useLanguage } from "@/components/language-provider";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function ProductsHero() {
  const { language } = useLanguage();
  const reduceMotion = !!useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 120, damping: 22, mass: 0.25 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 120, damping: 22, mass: 0.25 });
  const spotX = useTransform(smoothMouseX, (value) => `${clamp(50 + value * 22, 10, 90)}%`);
  const spotY = useTransform(smoothMouseY, (value) => `${clamp(35 + value * 18, 8, 88)}%`);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const backgroundOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.22]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.15, 0.65]);

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -54]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75, 1], [1, 0.55, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.985]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[88svh] items-center overflow-hidden border-b border-white/5 bg-black pt-0"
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
        if (reduceMotion) return;
        mouseX.set(0);
        mouseY.set(0);
      }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={reduceMotion ? undefined : { y: backgroundY, opacity: backgroundOpacity }}
      >
        <ProductsHeroBackground spotX={spotX} spotY={spotY} />
      </motion.div>

      <motion.div
        className="pointer-events-none absolute inset-0"
        style={reduceMotion ? undefined : { opacity: overlayOpacity }}
        aria-hidden
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/35 to-black/65" />
      </motion.div>

      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8 lg:py-28"
        style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity, scale: contentScale }}
      >
        <Reveal>
          <div className="mx-auto max-w-3xl">
            <div className="mx-auto inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.22em] text-brand backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-brand animate-pulseGlow" />
              {language === "id" ? "Portofolio Produk" : "Product Portfolio"}
            </div>

            <h1 className="mx-auto mt-7 font-display text-5xl font-bold leading-[0.92] tracking-tight text-text drop-shadow-[0_10px_32px_rgba(0,0,0,0.55)] sm:text-6xl lg:text-7xl">
              {language === "id" ? "Proteksi & Monitoring" : "Protection & Monitoring"}
              <span className="mt-3 block text-brand drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)]">
                {language === "id" ? "untuk aset kritikal" : "for critical assets"}
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-[2.05] text-text/90 sm:text-lg">
              {language === "id" 
                ? "Solusi siap lapangan untuk meningkatkan keandalan—lebih aman, lebih terlihat, dan lebih terukur."
                : "Field-ready solutions to increase reliability—safer, more visible, and more measurable."}
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button href="/#contact">
                {language === "id" ? "Minta Konsultasi" : "Request Consultation"}
              </Button>
              <Button href="#product-list" variant="secondary">
                {language === "id" ? "Lihat Katalog" : "View Catalog"}
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-muted">
              <span className="rounded-full border border-white/10 bg-white/[0.02] px-4 py-2">
                {language === "id" ? "Monitoring early warning" : "Early warning monitoring"}
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.02] px-4 py-2">
                {language === "id" ? "Proteksi titik sambungan" : "Connection point protection"}
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.02] px-4 py-2">
                {language === "id" ? "Keamanan panel lapangan" : "Field panel security"}
              </span>
            </div>
          </div>
        </Reveal>
      </motion.div>
    </section>
  );
}
