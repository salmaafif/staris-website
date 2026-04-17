"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const suggestions = [
  {
    cubicle: "Cubicle B-02",
    status: "Warning",
    severity: "high",
    title: "PD Trending Upward",
    detail:
      "Partial discharge levels have increased 40% over the last 14 days. Pattern matches pre-failure signature from historical data.",
    action: "Schedule PD testing & thermography scan",
    hi: 38,
    hiPrev: 72,
  },
  {
    cubicle: "Cubicle A-02",
    status: "Caution",
    severity: "medium",
    title: "Phase-T Temperature Delta",
    detail:
      "Temperature difference between phases is increasing. Currently at ΔT 8°C, approaching the 10°C threshold.",
    action: "Monitor closely, prepare cooling review",
    hi: 65,
    hiPrev: 78,
  },
  {
    cubicle: "Region Jakarta",
    status: "Scheduled",
    severity: "low",
    title: "Maintenance Window",
    detail:
      "3 units are approaching their scheduled maintenance cycle based on historical HI degradation patterns.",
    action: "Plan maintenance window within 14 days",
    hi: 55,
    hiPrev: 68,
  },
];

export function AISuggestionsVisual() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const interval = window.setInterval(() => {
      setActive((c) => (c + 1) % suggestions.length);
    }, 4200);
    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  const current = suggestions[active];

  return (
    <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#111] p-5 sm:p-6 shadow-panel">
      <div className="absolute inset-0 bg-diagonal-lines opacity-[0.05]" />

      <p className="text-xs uppercase tracking-[0.24em] text-brand">AI-Powered Insights</p>
      <h3 className="mt-2 font-display text-lg font-bold text-text">
        Prioritized Recommendations
      </h3>

      <div className="mt-5 space-y-3">
        {suggestions.map((s, i) => (
          <motion.button
            key={s.cubicle}
            type="button"
            onClick={() => setActive(i)}
            className={`relative w-full rounded-xl border p-4 text-left transition-all duration-300 ${
              i === active
                ? "border-brand/30 bg-brand/[0.06] shadow-[0_0_30px_rgba(240,191,17,0.06)]"
                : "border-white/10 bg-white/[0.02] hover:border-white/15"
            }`}
            layout={!reduceMotion}
          >
            <div className="flex items-center gap-3">
              <span
                className={`inline-block h-2.5 w-2.5 rounded-full ${
                  s.severity === "high"
                    ? "bg-red-400 shadow-[0_0_10px_rgba(248,113,113,0.3)]"
                    : s.severity === "medium"
                      ? "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.3)]"
                      : "bg-brand/60"
                }`}
              />
              <span className="text-sm font-semibold text-text">{s.cubicle}</span>
              <span
                className={`ml-auto rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                  s.severity === "high"
                    ? "border border-red-400/30 bg-red-400/10 text-red-400"
                    : s.severity === "medium"
                      ? "border border-amber-400/30 bg-amber-400/10 text-amber-400"
                      : "border border-brand/30 bg-brand/10 text-brand"
                }`}
              >
                {s.status}
              </span>
            </div>

            <AnimatePresence mode="wait">
              {i === active && (
                <motion.div
                  className="mt-3 space-y-3"
                  initial={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                  animate={reduceMotion ? undefined : { opacity: 1, height: "auto" }}
                  exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                  transition={reduceMotion ? undefined : { duration: 0.3 }}
                >
                  <p className="text-sm font-medium text-text">{s.title}</p>
                  <p className="text-xs leading-5 text-muted">{s.detail}</p>

                  {/* Health Index bar */}
                  <div className="rounded-lg border border-white/10 bg-black/30 p-3">
                    <div className="flex items-center justify-between text-xs text-muted">
                      <span>Health Index</span>
                      <span className="text-text">
                        {s.hiPrev}% → <span className={s.severity === "high" ? "text-red-400" : "text-amber-400"}>{s.hi}%</span>
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-white/10">
                      <motion.div
                        className={`h-1.5 rounded-full ${
                          s.severity === "high"
                            ? "bg-red-400"
                            : s.severity === "medium"
                              ? "bg-amber-400"
                              : "bg-brand"
                        }`}
                        initial={reduceMotion ? undefined : { width: `${s.hiPrev}%` }}
                        animate={{ width: `${s.hi}%` }}
                        transition={reduceMotion ? undefined : { duration: 1, delay: 0.3 }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-lg border border-brand/15 bg-brand/[0.04] px-3 py-2">
                    <span className="text-xs text-brand">⚡</span>
                    <span className="text-xs text-muted">{s.action}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
