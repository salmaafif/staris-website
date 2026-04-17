"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useMemo, useRef } from "react";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

type ProductsHeroProps = {
  featured: Product;
};

type Spark = {
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
};

export function ProductsHero({ featured }: ProductsHeroProps) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 120, damping: 22, mass: 0.25 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 120, damping: 22, mass: 0.25 });

  const sparks = useMemo<Spark[]>(
    () => [
      { left: "12%", top: "22%", size: 6, delay: 0.2, duration: 4.6, opacity: 0.7 },
      { left: "18%", top: "68%", size: 4, delay: 1.0, duration: 5.2, opacity: 0.55 },
      { left: "28%", top: "42%", size: 3, delay: 0.6, duration: 4.2, opacity: 0.5 },
      { left: "44%", top: "18%", size: 5, delay: 0.4, duration: 5.6, opacity: 0.65 },
      { left: "52%", top: "74%", size: 3, delay: 1.4, duration: 4.8, opacity: 0.45 },
      { left: "62%", top: "34%", size: 4, delay: 0.9, duration: 5.1, opacity: 0.55 },
      { left: "72%", top: "22%", size: 6, delay: 0.1, duration: 4.9, opacity: 0.7 },
      { left: "78%", top: "62%", size: 4, delay: 1.2, duration: 5.8, opacity: 0.55 },
      { left: "86%", top: "40%", size: 3, delay: 0.7, duration: 4.4, opacity: 0.5 },
      { left: "90%", top: "76%", size: 5, delay: 1.6, duration: 6.0, opacity: 0.65 },
      { left: "36%", top: "86%", size: 4, delay: 0.8, duration: 5.7, opacity: 0.5 },
      { left: "8%", top: "46%", size: 3, delay: 1.8, duration: 5.4, opacity: 0.45 },
    ],
    [],
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const backgroundOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.22]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.15, 0.7]);

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -54]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75, 1], [1, 0.55, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.985]);

  const isMoncube = featured.slug === "moncube";
  const statLabels = [
    ...(featured.stats ?? []).map((stat) => {
      if (stat === "Visibilitas 24/7") return "24/7 Real-time Monitoring";
      if (stat === "Insight AI") return "AI Predictive Insights";
      if (stat === "Early Warning") return "100% Client Satisfaction";
      return stat;
    }),
    "30% Downtime Reduction",
  ];

  useEffect(() => {
    if (reduceMotion) return;
    const element = sectionRef.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    mouseX.set(rect.width * 0.55);
    mouseY.set(rect.height * 0.42);
  }, [mouseX, mouseY, reduceMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[88svh] items-center overflow-hidden border-b border-white/5 bg-black pt-0"
      onPointerMove={(event) => {
        if (reduceMotion) return;
        if (event.pointerType !== "mouse") return;
        const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
        mouseX.set(event.clientX - rect.left);
        mouseY.set(event.clientY - rect.top);
      }}
      onPointerLeave={() => {
        if (reduceMotion) return;
        const element = sectionRef.current;
        if (!element) return;
        const rect = element.getBoundingClientRect();
        mouseX.set(rect.width * 0.55);
        mouseY.set(rect.height * 0.42);
      }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={reduceMotion ? undefined : { y: backgroundY, opacity: backgroundOpacity }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/60 to-black/95" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_24%,rgba(255,255,255,0.03),transparent_55%)] opacity-60" />
        <div className="absolute inset-x-0 bottom-0 h-[22rem] bg-[linear-gradient(to_bottom,rgba(0,0,0,0)_0%,rgba(0,0,0,0.35)_50%,rgba(0,0,0,0.82)_80%,rgba(0,0,0,1)_100%)]" />
      </motion.div>

      <motion.div
        className="pointer-events-none absolute inset-0"
        style={reduceMotion ? undefined : { opacity: overlayOpacity }}
        aria-hidden
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.02),transparent_58%)]" />
      </motion.div>

      {!reduceMotion ? (
        <motion.div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[130px]"
          style={{
            left: smoothMouseX,
            top: smoothMouseY,
            width: "42rem",
            height: "42rem",
          }}
          aria-hidden
        />
      ) : null}

      {!reduceMotion ? (
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          {sparks.map((spark, index) => (
            <span
              key={index}
              className="products-spark"
              style={
                {
                  left: spark.left,
                  top: spark.top,
                  width: spark.size,
                  height: spark.size,
                  opacity: spark.opacity,
                  ["--spark-delay" as string]: `${spark.delay}s`,
                  ["--spark-duration" as string]: `${spark.duration}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      ) : null}

      <motion.div
        className="relative z-10 mx-auto grid w-full max-w-7xl gap-16 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-2 lg:px-8 lg:py-28"
        style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity, scale: contentScale }}
      >
        <Reveal>
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
              Portofolio Produk
            </p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[0.92] tracking-tight text-text drop-shadow-[0_10px_32px_rgba(0,0,0,0.55)] sm:text-6xl lg:text-7xl">
              Proteksi & Monitoring
              <span className="block">
                untuk <span className="text-brand">aset kritikal</span>
              </span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-[2.05] text-text/90 sm:text-lg">
              Solusi siap lapangan untuk meningkatkan keandalan—lebih aman, lebih terlihat, dan lebih terukur.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/products/moncube">Jelajahi Moncube</Button>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <article className="group flex min-h-[28rem] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-panel/90 p-8 shadow-[0_0_0_1px_rgba(255,196,0,0.05),0_28px_96px_rgba(0,0,0,0.55)] ring-1 ring-brand/10 backdrop-blur-sm transition-[transform,border-color,background-color,box-shadow,ring-color] duration-300 ease-out hover:-translate-y-1 hover:border-brand/20 hover:bg-white/[0.02] hover:shadow-[0_0_0_1px_rgba(255,196,0,0.08),0_32px_110px_rgba(255,196,0,0.10)] hover:ring-brand/15 motion-reduce:transform-none sm:h-[30rem] sm:p-9">
            {isMoncube ? (
              <>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <span
                      className="absolute inset-[-18px] rounded-[1.75rem] bg-brand/15 blur-2xl opacity-70 transition duration-300 ease-out group-hover:opacity-100"
                      aria-hidden
                    />
                    <span className="relative grid h-16 w-16 place-items-center rounded-3xl border border-brand/20 bg-black/45 p-2 shadow-panel transition duration-300 ease-out group-hover:border-brand/35">
                      <Image
                        src="/brands/moncube-logo-default.png"
                        alt="Logo Moncube"
                        width={64}
                        height={64}
                        className="h-full w-full object-contain drop-shadow-[0_0_22px_rgba(255,196,0,0.24)] transition duration-300 ease-out group-hover:scale-[1.03]"
                        priority
                      />
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-4xl font-bold tracking-tight text-text">Moncube</h2>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.26em] text-muted">
                      AI-powered monitoring platform
                    </p>
                  </div>
                </div>

                {statLabels.length ? (
                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {statLabels.map((label) => (
                      <span
                        key={label}
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 text-[11px] font-semibold text-muted backdrop-blur-sm"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                        {label}
                      </span>
                    ))}
                  </div>
                ) : null}

                <p className="mt-auto pt-7 text-sm leading-7 text-muted">
                  Monitoring real-time dan analitik prediktif untuk switchgear.
                </p>
              </>
            ) : (
              <>
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-brand">Unggulan</p>
                <h2 className="mt-4 font-display text-3xl font-bold text-text">{featured.name}</h2>
                <p className="mt-4 text-sm leading-7 text-text">{featured.shortDescription}</p>
                <ul className="mt-6 space-y-3 text-sm text-text">
                  {featured.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span className="mt-[0.45rem] h-1.5 w-1.5 rounded-full bg-brand" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </article>
        </Reveal>
      </motion.div>
    </section>
  );
}
