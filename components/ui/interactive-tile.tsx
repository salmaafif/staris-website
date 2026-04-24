"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties } from "react";
import { useCallback } from "react";
import { cn } from "@/lib/utils";

type InteractiveTileProps = {
  children: React.ReactNode;
  className?: string;
};

export function InteractiveTile({ children, className }: InteractiveTileProps) {
  const reduceMotion = useReducedMotion();

  const setPointerVars = useCallback((target: HTMLElement, clientX: number, clientY: number) => {
    const rect = target.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    target.style.setProperty("--tile-x", `${Math.max(0, Math.min(100, x))}%`);
    target.style.setProperty("--tile-y", `${Math.max(0, Math.min(100, y))}%`);
  }, []);

  return (
    <motion.article
      className={cn(
        "group relative h-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-panel p-6 shadow-panel transition-colors duration-300",
        "hover:border-brand/30 hover:bg-white/[0.03]",
        className,
      )}
      style={
        {
          ["--tile-x" as string]: "50%",
          ["--tile-y" as string]: "35%",
        } as CSSProperties
      }
      whileHover={reduceMotion ? undefined : { y: -8, scale: 1.015 }}
      transition={reduceMotion ? undefined : { type: "spring", stiffness: 220, damping: 22 }}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        setPointerVars(event.currentTarget, event.clientX, event.clientY);
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty("--tile-x", "50%");
        event.currentTarget.style.setProperty("--tile-y", "35%");
      }}
      tabIndex={0}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          backgroundImage:
            "radial-gradient(circle at var(--tile-x) var(--tile-y), rgba(240,191,17,0.22), transparent 55%)",
        }}
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,196,0,0.08),rgba(0,0,0,0))] opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
      <div className="relative">{children}</div>
    </motion.article>
  );
}

