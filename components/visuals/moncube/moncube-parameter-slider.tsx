"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Feature } from "@/lib/types";
import { useEffect, useState } from "react";

interface MoncubeParameterSliderProps {
  items: Feature[];
}

export function MoncubeParameterSlider({
  items,
}: MoncubeParameterSliderProps) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion || items.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, 2600);

    return () => window.clearInterval(interval);
  }, [items.length, reduceMotion]);

  const activeItem = items[activeIndex];

  return (
    <div className="rounded-[1.8rem] border border-brand/20 bg-panel p-6 shadow-glow">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-brand">
            Automatic Slider
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-text">
            Monitoring Parameters
          </h3>
        </div>
        <div className="flex gap-2">
          {items.map((item, index) => (
            <button
              key={item.title}
              type="button"
              aria-label={`Show ${item.title}`}
              className={
                index === activeIndex
                  ? "h-2.5 w-8 rounded-full bg-brand"
                  : "h-2.5 w-2.5 rounded-full bg-white/20"
              }
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>

      <div className="relative mt-6 min-h-[320px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/25 p-6">
        <div className="absolute inset-0 bg-diagonal-lines opacity-[0.08]" />
        <AnimatePresence mode="wait">
          <motion.article
            key={activeItem.title}
            className="relative h-full"
            initial={reduceMotion ? undefined : { opacity: 0, x: 24 }}
            animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -24 }}
            transition={
              reduceMotion
                ? undefined
                : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
            }
          >
            <activeItem.icon className="h-9 w-9 text-brand" />
            <h4 className="mt-6 max-w-[14ch] font-display text-3xl font-bold text-text">
              {activeItem.title}
            </h4>
            <p className="mt-5 max-w-xl text-base leading-8 text-muted">
              {activeItem.description}
            </p>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {items
                .slice(activeIndex, activeIndex + 3)
                .concat(
                  items.slice(
                    0,
                    Math.max(0, activeIndex + 3 - items.length),
                  ),
                )
                .slice(0, 3)
                .map((item) => (
                  <div
                    key={item.title}
                    className={
                      item.title === activeItem.title
                        ? "rounded-[1rem] border border-brand/20 bg-brand/10 px-4 py-3 text-sm font-medium text-text"
                        : "rounded-[1rem] border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-muted"
                    }
                  >
                    {item.title}
                  </div>
                ))}
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
