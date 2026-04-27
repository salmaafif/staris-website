"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/components/language-provider";

const sensorTypes = [
  { label: "Temperature", color: "rgba(240,191,17,0.9)" },
  { label: "Partial Discharge", color: "rgba(240,191,17,0.75)" },
  { label: "Humidity", color: "rgba(240,191,17,0.6)" },
  { label: "Arc Flash", color: "rgba(240,191,17,0.85)" },
  { label: "Voltage", color: "rgba(240,191,17,0.7)" },
];

type SensorToInsightVariant = "card" | "embedded";

interface SensorToInsightVisualProps {
  variant?: SensorToInsightVariant;
}

export function SensorToInsightVisual({ variant = "card" }: SensorToInsightVisualProps) {
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion() ?? false;

  const localizedSensorLabels =
    language === "id"
      ? ["Temperatur", "Partial Discharge", "Kelembapan", "Arc Flash", "Tegangan"]
      : ["Temperature", "Partial Discharge", "Humidity", "Arc Flash", "Voltage"];

  const outputs =
    language === "id"
      ? ["Dashboard", "Peringatan", "Health Index", "Insight AI", "Laporan"]
      : ["Dashboard", "Alerts", "Health Index", "AI Insight", "Report"];

  const flow = (
    <div className={variant === "card" ? "mt-8" : ""}>
      <div className="grid grid-cols-[1fr,auto,1fr,auto,1fr] items-center gap-2 sm:gap-4">
        <div className="space-y-2">
          {sensorTypes.map((sensor, i) => (
            <motion.div
              key={`${sensor.label}-${localizedSensorLabels[i]}`}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"
              initial={reduceMotion ? undefined : { opacity: 0, x: -20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={reduceMotion ? undefined : { delay: i * 0.08, duration: 0.4 }}
            >
              <motion.span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ background: sensor.color }}
                animate={
                  reduceMotion ? undefined : { scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }
                }
                transition={
                  reduceMotion
                    ? undefined
                    : { duration: 2 + i * 0.3, repeat: Infinity, ease: "easeInOut" }
                }
              />
              <span className="text-xs text-muted">{localizedSensorLabels[i]}</span>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-1">
          <svg width="40" height="120" viewBox="0 0 40 120" className="text-brand/40">
            <motion.line
              x1="0"
              y1="60"
              x2="32"
              y2="60"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="6 4"
              animate={reduceMotion ? undefined : { strokeDashoffset: [0, -20] }}
              transition={reduceMotion ? undefined : { duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
            <polygon points="32,55 40,60 32,65" fill="currentColor" />
          </svg>
        </div>

        <div className="flex flex-col items-center">
          <motion.div
            className="relative flex h-28 w-28 items-center justify-center rounded-[1.6rem] border border-brand/25 bg-black/40 shadow-[0_0_40px_rgba(240,191,17,0.1)]"
            animate={
              reduceMotion
                ? undefined
                : {
                    boxShadow: [
                      "0 0 40px rgba(240,191,17,0.10)",
                      "0 0 60px rgba(240,191,17,0.16)",
                      "0 0 40px rgba(240,191,17,0.10)",
                    ],
                  }
            }
            transition={reduceMotion ? undefined : { duration: 3, repeat: Infinity }}
          >
            <div className="absolute inset-[15%] rounded-[1.2rem] border border-brand/15 bg-[radial-gradient(circle,rgba(240,191,17,0.12),transparent_70%)]" />
            <div className="relative z-10 text-center">
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">AI</div>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-brand">Engine</p>
            </div>
          </motion.div>
          {variant === "card" ? (
            <p className="mt-3 text-center text-xs text-muted">
              HI · CI · RI<br />Classification
            </p>
          ) : null}
        </div>

        <div className="flex flex-col items-center gap-1">
          <svg width="40" height="120" viewBox="0 0 40 120" className="text-brand/40">
            <motion.line
              x1="0"
              y1="60"
              x2="32"
              y2="60"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="6 4"
              animate={reduceMotion ? undefined : { strokeDashoffset: [0, -20] }}
              transition={reduceMotion ? undefined : { duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
            <polygon points="32,55 40,60 32,65" fill="currentColor" />
          </svg>
        </div>

        <div className="space-y-2">
          {outputs.map((out, i) => (
            <motion.div
              key={out}
              className="flex items-center gap-2 rounded-xl border border-brand/15 bg-brand/[0.04] px-3 py-2"
              initial={reduceMotion ? undefined : { opacity: 0, x: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={reduceMotion ? undefined : { delay: i * 0.08 + 0.4, duration: 0.4 }}
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-brand/70" />
              <span className="text-xs text-text">{out}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  if (variant === "embedded") {
    return (
      <div className="relative">
        <div className="absolute inset-0 bg-diagonal-lines opacity-[0.06]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(240,191,17,0.08),transparent_60%)]" />
        <div className="relative">{flow}</div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#111] p-6 sm:p-8 shadow-panel">
      <div className="absolute inset-0 bg-diagonal-lines opacity-[0.06]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(240,191,17,0.08),transparent_60%)]" />

      <div className="relative">
        <p className="text-xs uppercase tracking-[0.24em] text-brand">
          {language === "id" ? "Alur Data" : "Data Pipeline"}
        </p>
        <h3 className="mt-2 font-display text-xl font-bold text-text">
          {language === "id"
            ? "9 Tipe Sensor → Pemrosesan AI → Insight Real-Time"
            : "9 Sensor Types → AI Processing → Real-Time Insight"}
        </h3>
        {flow}
      </div>
    </div>
  );
}
