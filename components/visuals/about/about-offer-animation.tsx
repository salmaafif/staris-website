"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Radar, ShieldCheck, Zap } from "lucide-react";
import type { CSSProperties } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Step = {
  key: "protection" | "monitoring" | "response";
  title: string;
  description: string;
  icon: typeof ShieldCheck;
  positionPercent: number;
};

const steps: Step[] = [
  {
    key: "protection",
    title: "Protection",
    description:
      "Physical protection to reduce disturbance risk on exposed electrical points.",
    icon: ShieldCheck,
    positionPercent: 22,
  },
  {
    key: "monitoring",
    title: "Monitoring",
    description:
      "Continuous monitoring that surfaces early warnings before failures escalate.",
    icon: Radar,
    positionPercent: 50,
  },
  {
    key: "response",
    title: "Response",
    description:
      "Actionable signals that speed up preventive response and maintenance decisions.",
    icon: Zap,
    positionPercent: 78,
  },
];

export function AboutOfferAnimation() {
  const reduceMotion = useReducedMotion();
  const [activeKey, setActiveKey] = useState<Step["key"]>("monitoring");
  const lastInteractionAt = useRef<number>(0);

  const activeIndex = useMemo(
    () => steps.findIndex((step) => step.key === activeKey),
    [activeKey],
  );
  const activeStep = steps[Math.max(0, activeIndex)];
  const activeWidth = `${activeStep.positionPercent}%`;
  const activeDotLeft = `calc(${activeStep.positionPercent}% - 5px)`;

  useEffect(() => {
    if (reduceMotion) return;

    const interval = window.setInterval(() => {
      if (Date.now() - lastInteractionAt.current < 8000) return;

      const nextIndex = (Math.max(0, activeIndex) + 1) % steps.length;
      setActiveKey(steps[nextIndex].key);
    }, 2400);

    return () => window.clearInterval(interval);
  }, [activeIndex, reduceMotion]);

  const setActive = (key: Step["key"]) => {
    lastInteractionAt.current = Date.now();
    setActiveKey(key);
  };

  return (
    <div className="relative h-full">
      <div className="flex flex-wrap items-center gap-2">
        {steps.map((step) => (
          <button
            key={step.key}
            type="button"
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] transition duration-300 ease-out",
              step.key === activeKey
                ? "border-brand/35 bg-brand/10 text-text"
                : "border-white/10 bg-black/30 text-muted hover:border-brand/25 hover:bg-white/[0.04] hover:text-text",
            )}
            onClick={() => setActive(step.key)}
          >
            <step.icon
              className={cn(
                "h-4 w-4 transition duration-300 ease-out",
                step.key === activeKey ? "text-brand" : "text-muted",
              )}
            />
            {step.title}
          </button>
        ))}
      </div>

      <div className="relative mt-6">
        <div className="relative h-12 rounded-2xl border border-white/10 bg-black/25 px-4">
          <div className="absolute left-4 right-4 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-white/10" />
          <motion.div
            className="absolute left-4 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-brand/70"
            animate={{ width: `calc(${activeWidth} - 1rem)` }}
            transition={{
              duration: reduceMotion ? 0 : 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ width: `calc(${activeWidth} - 1rem)` }}
          />

          <motion.span
            className="absolute top-1/2 -translate-y-1/2 rounded-full bg-brand/95 shadow-[0_0_16px_rgba(240,191,17,0.28)]"
            style={{ width: 10, height: 10 }}
            animate={{ left: activeDotLeft }}
            transition={{
              duration: reduceMotion ? 0 : 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-hidden
          />
          {!reduceMotion ? (
            <span
              className="about-signal about-signal--alt absolute left-4 top-1/2 -translate-y-1/2"
              style={
                {
                  width: `calc(${activeWidth} - 1rem)`,
                  ["--about-signal-distance" as string]: `calc(${activeWidth} - 1rem)`,
                } as CSSProperties
              }
              aria-hidden
            />
          ) : null}

          {steps.map((step) => {
            const isActive = step.key === activeKey;
            const Icon = step.icon;
            return (
              <button
                key={step.key}
                type="button"
                className="absolute top-1/2 -translate-y-1/2"
                style={{ left: `calc(${step.positionPercent}% - 14px)` }}
                onClick={() => setActive(step.key)}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActive(step.key);
                }}
                aria-label={`Select ${step.title}`}
              >
                <motion.span
                  className={cn(
                    "relative inline-flex h-7 w-7 items-center justify-center rounded-full border transition duration-300 ease-out",
                    isActive
                      ? "border-brand/40 bg-brand text-black"
                      : "border-white/15 bg-black/60 text-muted hover:border-brand/30 hover:bg-black/70",
                  )}
                  animate={
                    isActive && !reduceMotion
                      ? { scale: [1, 1.08, 1] }
                      : { scale: 1 }
                  }
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
                  }
                >
                  <span
                    className={cn(
                      "absolute inset-[-10px] rounded-full blur-md transition-opacity duration-300 ease-out",
                      isActive ? "bg-brand/20 opacity-100" : "opacity-0",
                    )}
                    aria-hidden
                  />
                  <Icon className={cn("relative h-4 w-4", isActive ? "text-black" : "text-text")} />
                </motion.span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-2xl border border-white/10 bg-black/35 p-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeKey}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-brand">
                {activeStep.title}
              </p>
              <p className="mt-2 text-sm leading-7 text-muted">
                {activeStep.description}
              </p>

              {activeKey === "monitoring" ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Temperature", "Humidity", "Arc/PD", "DC Supply"].map((label) => (
                    <span
                      key={label}
                      className="inline-flex items-center rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-[11px] font-semibold text-text"
                    >
                      <span className="mr-2 h-1.5 w-1.5 rounded-full bg-brand" />
                      {label}
                    </span>
                  ))}
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
