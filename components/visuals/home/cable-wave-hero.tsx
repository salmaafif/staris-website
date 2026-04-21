"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties } from "react";
import type { MotionValue } from "framer-motion";
import { useMemo } from "react";

type CableStream = {
  path: string;
  baseOpacity: number;
  dashDurationSec: number;
  glowDurationSec: number;
};

const viewBoxWidth = 1200;
const viewBoxHeight = 520;

const streams: CableStream[] = [
  {
    path: "M-40,330 C140,250 260,410 420,340 C560,280 700,220 860,310 C980,380 1090,360 1240,280",
    baseOpacity: 0.55,
    dashDurationSec: 8.5,
    glowDurationSec: 4.6,
  },
  {
    path: "M-40,280 C120,210 250,330 420,270 C560,210 720,180 880,250 C1020,310 1120,320 1240,230",
    baseOpacity: 0.42,
    dashDurationSec: 9.4,
    glowDurationSec: 5.1,
  },
  {
    path: "M-40,380 C140,420 260,300 430,360 C600,420 740,450 900,380 C1040,320 1130,330 1240,370",
    baseOpacity: 0.36,
    dashDurationSec: 10.2,
    glowDurationSec: 5.6,
  },
  {
    path: "M-40,220 C140,160 260,240 420,210 C580,170 720,140 900,200 C1030,250 1120,260 1240,190",
    baseOpacity: 0.3,
    dashDurationSec: 11,
    glowDurationSec: 6.2,
  },
];

export function CableWaveHeroBackground({
  parallaxX,
  parallaxY,
}: {
  parallaxX?: MotionValue<number>;
  parallaxY?: MotionValue<number>;
} = {}) {
  const reduceMotion = !!useReducedMotion();
  return (
    <CableWaveHeroBackgroundInner
      reduceMotion={reduceMotion}
      parallaxX={parallaxX}
      parallaxY={parallaxY}
    />
  );
}

export function CableWaveHeroBackgroundInner({
  reduceMotion,
  parallaxX,
  parallaxY,
}: {
  reduceMotion: boolean;
  parallaxX?: MotionValue<number>;
  parallaxY?: MotionValue<number>;
}) {

  const dots = useMemo(() => {
    return Array.from({ length: 18 }).map((_, index) => {
      const lane = index % streams.length;
      const delay = (index % 6) * 0.7;
      const duration = 8.5 + lane * 1.2 + (index % 3) * 0.8;
      const baseCy = 220 + lane * 55 + (index % 5) * 7;
      const r = 2 + (index % 3) * 0.6;
      const opacity = 0.25 + lane * 0.06;

      return { key: `${lane}-${index}`, delay, duration, baseCy, r, opacity };
    });
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(240,191,17,0.14),transparent_58%)] opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_55%,rgba(240,191,17,0.10),transparent_52%)] opacity-60" />

      <motion.div
        className="absolute inset-0"
        animate={
          reduceMotion
            ? undefined
            : undefined
        }
        transition={
          reduceMotion
            ? undefined
            : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
        }
        style={
          reduceMotion || !parallaxX || !parallaxY
            ? undefined
            : { x: parallaxX, y: parallaxY }
        }
      >
        <svg
          viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="starisCableFade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="18%" stopColor="rgba(255,255,255,0.25)" />
              <stop offset="55%" stopColor="rgba(255,255,255,0.25)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>

            <radialGradient id="starisCableSafeGradient" cx="50%" cy="42%" r="38%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
              <stop offset="55%" stopColor="rgba(255,255,255,0.65)" />
              <stop offset="100%" stopColor="rgba(255,255,255,1)" />
            </radialGradient>

            <mask id="starisCableTextSafe">
              <rect width="100%" height="100%" fill="white" />
              <rect
                x="0"
                y="0"
                width="100%"
                height="100%"
                fill="url(#starisCableSafeGradient)"
              />
            </mask>
          </defs>

          {streams.map((stream) => (
            <g key={stream.path} mask="url(#starisCableTextSafe)">
              <path
                d={stream.path}
                fill="none"
                stroke="url(#starisCableFade)"
                strokeWidth={10}
                strokeLinecap="round"
                opacity={stream.baseOpacity}
              />

              <path
                d={stream.path}
                className="cable-dash-glow"
                fill="none"
                stroke="rgba(240,191,17,0.35)"
                strokeWidth={7}
                strokeLinecap="round"
                strokeDasharray="10 18"
                style={
                  {
                    ["--dash-duration" as string]: `${stream.glowDurationSec}s`,
                  } as CSSProperties
                }
              />

              <path
                d={stream.path}
                className="cable-dash"
                fill="none"
                stroke="rgba(240,191,17,0.9)"
                strokeWidth={4.5}
                strokeLinecap="round"
                strokeDasharray="10 18"
                style={
                  {
                    ["--dash-duration" as string]: `${stream.dashDurationSec}s`,
                  } as CSSProperties
                }
              />
            </g>
          ))}

          {!reduceMotion
            ? dots.map((dot) => (
                <motion.circle
                  key={dot.key}
                  r={dot.r}
                  fill="rgba(240,191,17,0.9)"
                  opacity={dot.opacity}
                  initial={{ cx: -80, cy: dot.baseCy }}
                  animate={{
                    cx: viewBoxWidth + 80,
                    cy: [dot.baseCy, dot.baseCy - 10, dot.baseCy],
                  }}
                  transition={{
                    duration: dot.duration,
                    repeat: Infinity,
                    ease: "linear",
                    delay: dot.delay,
                  }}
                />
              ))
            : null}
        </svg>
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/70" />

      <div className="absolute inset-x-0 top-0 h-[70%] bg-[radial-gradient(circle_at_50%_38%,rgba(0,0,0,0.72),rgba(0,0,0,0.22)_48%,transparent_78%)]" />
    </div>
  );
}
