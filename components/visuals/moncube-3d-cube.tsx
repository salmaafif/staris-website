"use client";

import { motion, useReducedMotion } from "framer-motion";

export function Moncube3DCube() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative flex items-center justify-center" style={{ perspective: "900px" }}>
      {/* Ambient glow */}
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(240,191,17,0.12),transparent_65%)] blur-3xl" />

      <motion.div
        className="relative h-48 w-48 sm:h-56 sm:w-56 lg:h-64 lg:w-64"
        style={{ transformStyle: "preserve-3d" }}
        animate={
          reduceMotion
            ? undefined
            : { rotateY: [0, 360], rotateX: [10, -10, 10] }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                rotateY: { duration: 20, ease: "linear", repeat: Infinity },
                rotateX: { duration: 8, ease: "easeInOut", repeat: Infinity },
              }
        }
      >
        {/* Front face */}
        <div
          className="absolute inset-0 rounded-2xl border border-brand/40 bg-brand/[0.04] backdrop-blur-sm"
          style={{ transform: "translateZ(calc(min(8rem, 50%) ))" }}
        />
        {/* Back face */}
        <div
          className="absolute inset-0 rounded-2xl border border-brand/25 bg-brand/[0.02]"
          style={{ transform: "translateZ(calc(min(-8rem, -50%)))" }}
        />
        {/* Left face */}
        <div
          className="absolute inset-0 rounded-2xl border border-brand/30 bg-brand/[0.03]"
          style={{ transform: "rotateY(-90deg) translateZ(calc(min(8rem, 50%)))" }}
        />
        {/* Right face */}
        <div
          className="absolute inset-0 rounded-2xl border border-brand/30 bg-brand/[0.03]"
          style={{ transform: "rotateY(90deg) translateZ(calc(min(8rem, 50%)))" }}
        />
        {/* Top face */}
        <div
          className="absolute inset-0 rounded-2xl border border-brand/35 bg-brand/[0.05]"
          style={{ transform: "rotateX(90deg) translateZ(calc(min(8rem, 50%)))" }}
        />
        {/* Bottom face */}
        <div
          className="absolute inset-0 rounded-2xl border border-brand/20 bg-brand/[0.02]"
          style={{ transform: "rotateX(-90deg) translateZ(calc(min(8rem, 50%)))" }}
        />

        {/* Center glow orb */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <motion.div
            className="h-8 w-8 rounded-full bg-brand/80 shadow-[0_0_40px_rgba(240,191,17,0.4),0_0_80px_rgba(240,191,17,0.2)]"
            animate={reduceMotion ? undefined : { scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
            transition={reduceMotion ? undefined : { duration: 3, ease: "easeInOut", repeat: Infinity }}
          />
        </div>
      </motion.div>
    </div>
  );
}
