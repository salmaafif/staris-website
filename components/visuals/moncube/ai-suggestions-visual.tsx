"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/components/language-provider";

export function AISuggestionsVisual() {
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  const suggestions = useMemo(
    () =>
      language === "id"
        ? [
            {
              cubicle: "Cubicle B-02",
              status: "Peringatan",
              severity: "high",
              title: "Tren PD Meningkat",
              detail:
                "Level partial discharge meningkat 40% dalam 14 hari terakhir. Polanya sesuai signature pra-kegagalan berdasarkan data historis.",
              action: "Jadwalkan pengujian PD dan pemindaian termografi",
              hi: 38,
              hiPrev: 72,
            },
            {
              cubicle: "Cubicle A-02",
              status: "Waspada",
              severity: "medium",
              title: "Delta Temperatur Fase-T",
              detail:
                "Perbedaan temperatur antar fase meningkat. Saat ini delta T mencapai 8 derajat Celsius, mendekati ambang 10 derajat.",
              action: "Pantau ketat dan siapkan evaluasi pendinginan",
              hi: 65,
              hiPrev: 78,
            },
            {
              cubicle: "Region Jakarta",
              status: "Terjadwal",
              severity: "low",
              title: "Jadwal Pemeliharaan",
              detail:
                "Tiga unit mendekati siklus pemeliharaan terjadwal berdasarkan pola degradasi health index historis.",
              action: "Rencanakan jendela pemeliharaan dalam 14 hari",
              hi: 55,
              hiPrev: 68,
            },
          ]
        : [
            {
              cubicle: "Cubicle B-02",
              status: "Warning",
              severity: "high",
              title: "PD Trending Upward",
              detail:
                "Partial discharge levels have increased 40% over the last 14 days. Pattern matches pre-failure signature from historical data.",
              action: "Schedule PD testing and thermography scan",
              hi: 38,
              hiPrev: 72,
            },
            {
              cubicle: "Cubicle A-02",
              status: "Caution",
              severity: "medium",
              title: "Phase-T Temperature Delta",
              detail:
                "Temperature difference between phases is increasing. Currently at delta T 8 degrees Celsius, approaching the 10 degree threshold.",
              action: "Monitor closely and prepare cooling review",
              hi: 65,
              hiPrev: 78,
            },
            {
              cubicle: "Region Jakarta",
              status: "Scheduled",
              severity: "low",
              title: "Maintenance Window",
              detail:
                "Three units are approaching their scheduled maintenance cycle based on historical health index degradation patterns.",
              action: "Plan maintenance window within 14 days",
              hi: 55,
              hiPrev: 68,
            },
          ],
    [language],
  );

  useEffect(() => {
    if (reduceMotion) return;
    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % suggestions.length);
    }, 4200);
    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  const current = suggestions[active];

  return (
    <div className="relative flex h-full min-h-[660px] flex-col overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#111] p-5 shadow-panel sm:p-6">
      <div className="absolute inset-0 bg-diagonal-lines opacity-[0.05]" />

      <p className="relative text-xs uppercase tracking-[0.24em] text-brand">
        {language === "id" ? "Insight Berbasis AI" : "AI-Powered Insights"}
      </p>
      <h3 className="relative mt-2 font-display text-lg font-bold text-text">
        {language === "id" ? "Rekomendasi Prioritas" : "Prioritized Recommendations"}
      </h3>

      <div className="relative mt-5 space-y-3">
        {suggestions.map((suggestion, index) => (
          <button
            key={suggestion.cubicle}
            type="button"
            onClick={() => setActive(index)}
            className={`relative w-full rounded-xl border p-4 text-left transition-all duration-300 ${
              index === active
                ? "border-brand/30 bg-brand/[0.06] shadow-[0_0_30px_rgba(240,191,17,0.06)]"
                : "border-white/10 bg-white/[0.02] hover:border-white/15"
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`inline-block h-2.5 w-2.5 rounded-full ${
                  suggestion.severity === "high"
                    ? "bg-red-400 shadow-[0_0_10px_rgba(248,113,113,0.3)]"
                    : suggestion.severity === "medium"
                      ? "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.3)]"
                      : "bg-brand/60"
                }`}
              />
              <span className="text-sm font-semibold text-text">
                {suggestion.cubicle}
              </span>
              <span
                className={`ml-auto rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                  suggestion.severity === "high"
                    ? "border border-red-400/30 bg-red-400/10 text-red-400"
                    : suggestion.severity === "medium"
                      ? "border border-amber-400/30 bg-amber-400/10 text-amber-400"
                      : "border border-brand/30 bg-brand/10 text-brand"
                }`}
              >
                {suggestion.status}
              </span>
            </div>
          </button>
        ))}
      </div>

      <div className="relative mt-5 flex-1">
        <div className="h-full rounded-[1.35rem] border border-brand/20 bg-brand/[0.05] p-5 shadow-[0_0_30px_rgba(240,191,17,0.05)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.cubicle}
              className="flex h-full flex-col"
              initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
              }
            >
              <div className="flex items-center gap-3">
                <span
                  className={`inline-block h-2.5 w-2.5 rounded-full ${
                    current.severity === "high"
                      ? "bg-red-400 shadow-[0_0_10px_rgba(248,113,113,0.3)]"
                      : current.severity === "medium"
                        ? "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.3)]"
                        : "bg-brand/60"
                  }`}
                />
                <span className="text-sm font-semibold text-text">
                  {current.cubicle}
                </span>
                <span
                  className={`ml-auto rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                    current.severity === "high"
                      ? "border border-red-400/30 bg-red-400/10 text-red-400"
                      : current.severity === "medium"
                        ? "border border-amber-400/30 bg-amber-400/10 text-amber-400"
                        : "border border-brand/30 bg-brand/10 text-brand"
                  }`}
                >
                  {current.status}
                </span>
              </div>

              <p className="mt-5 text-[1.65rem] font-medium leading-tight text-text">
                {current.title}
              </p>
              <p className="mt-4 text-sm leading-7 text-muted">
                {current.detail}
              </p>

              <div className="mt-6 rounded-lg border border-white/10 bg-black/30 p-4">
                <div className="flex items-center justify-between text-xs text-muted">
                  <span>{language === "id" ? "Indeks Kesehatan" : "Health Index"}</span>
                  <span className="text-text">
                    {current.hiPrev}% {language === "id" ? "ke" : "to"}{" "}
                    <span
                      className={
                        current.severity === "high"
                          ? "text-red-400"
                          : current.severity === "medium"
                            ? "text-amber-400"
                            : "text-brand"
                      }
                    >
                      {current.hi}%
                    </span>
                  </span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-white/10">
                  <motion.div
                    className={`h-2 rounded-full ${
                      current.severity === "high"
                        ? "bg-red-400"
                        : current.severity === "medium"
                          ? "bg-amber-400"
                          : "bg-brand"
                    }`}
                    initial={
                      reduceMotion
                        ? undefined
                        : { width: `${current.hiPrev}%` }
                    }
                    animate={{ width: `${current.hi}%` }}
                    transition={
                      reduceMotion
                        ? undefined
                        : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
                    }
                  />
                </div>
              </div>

              <div className="mt-auto pt-5">
                <div className="flex items-center gap-2 rounded-lg border border-brand/15 bg-brand/[0.04] px-3 py-3">
                  <span className="text-xs text-brand">!</span>
                  <span className="text-xs text-muted">{current.action}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
