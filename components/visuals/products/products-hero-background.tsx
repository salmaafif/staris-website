"use client";

import type { MotionValue } from "framer-motion";
import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";
import { AmbientLines } from "@/components/visuals/shared/ambient-lines";

type ProductsHeroBackgroundProps = {
  spotX?: string | MotionValue<string>;
  spotY?: string | MotionValue<string>;
};

type Particle = {
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
};

export function ProductsHeroBackground({ spotX = "50%", spotY = "35%" }: ProductsHeroBackgroundProps) {
  const reduceMotion = !!useReducedMotion();

  const particles = useMemo<Particle[]>(
    () => [
      { left: "12%", top: "22%", size: 6, delay: 0.2, duration: 5.8, opacity: 0.7 },
      { left: "18%", top: "68%", size: 4, delay: 1.0, duration: 6.4, opacity: 0.55 },
      { left: "28%", top: "42%", size: 3, delay: 0.6, duration: 5.4, opacity: 0.5 },
      { left: "44%", top: "18%", size: 5, delay: 0.4, duration: 6.9, opacity: 0.65 },
      { left: "52%", top: "74%", size: 3, delay: 1.4, duration: 6.1, opacity: 0.45 },
      { left: "62%", top: "34%", size: 4, delay: 0.9, duration: 6.2, opacity: 0.55 },
      { left: "72%", top: "22%", size: 6, delay: 0.1, duration: 6.0, opacity: 0.7 },
      { left: "78%", top: "62%", size: 4, delay: 1.2, duration: 7.1, opacity: 0.55 },
      { left: "86%", top: "40%", size: 3, delay: 0.7, duration: 5.6, opacity: 0.5 },
      { left: "90%", top: "76%", size: 5, delay: 1.6, duration: 7.2, opacity: 0.65 },
      { left: "36%", top: "86%", size: 4, delay: 0.8, duration: 6.8, opacity: 0.5 },
      { left: "8%", top: "46%", size: 3, delay: 1.8, duration: 6.6, opacity: 0.45 },
    ],
    [],
  );

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <AmbientLines />

      <div
        className="absolute inset-0 opacity-80"
        style={
          {
            ["--spot-x" as never]: spotX,
            ["--spot-y" as never]: spotY,
            backgroundImage:
              "radial-gradient(circle at var(--spot-x) var(--spot-y), rgba(240,191,17,0.14), transparent 55%)",
          } as React.CSSProperties
        }
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.05),transparent_60%)] opacity-55" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0),rgba(0,0,0,0.12)_58%,rgba(0,0,0,0.3)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[24rem] bg-[linear-gradient(to_bottom,rgba(0,0,0,0)_0%,rgba(0,0,0,0.22)_55%,rgba(0,0,0,0.54)_85%,rgba(0,0,0,0.76)_100%)]" />

      {!reduceMotion ? (
        <div className="absolute inset-0">
          {particles.map((particle, index) => (
            <motion.span
              key={`${particle.left}-${particle.top}-${index}`}
              className="absolute rounded-full bg-brand"
              style={{
                left: particle.left,
                top: particle.top,
                width: particle.size,
                height: particle.size,
                opacity: particle.opacity,
                filter: "blur(0.2px)",
                boxShadow: "0 0 24px rgba(240,191,17,0.18)",
              }}
              animate={{
                y: [0, -14, 0],
                opacity: [particle.opacity * 0.7, particle.opacity, particle.opacity * 0.7],
                scale: [1, 1.18, 1],
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
