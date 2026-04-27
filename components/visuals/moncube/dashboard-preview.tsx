"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Activity, Droplets, Thermometer } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/components/language-provider";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export function DashboardPreview() {
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [telemetry, setTelemetry] = useState(() => ({
    temperature: 62,
    humidity: 70,
    partialDischarge: 80,
  }));
  const [alertActive, setAlertActive] = useState(false);
  const lastInteractionAt = useRef<number>(0);

  const displayedTelemetry = useMemo(() => {
    if (!alertActive) return telemetry;
    return {
      ...telemetry,
      partialDischarge: clamp(telemetry.partialDischarge + 12, 0, 100),
    };
  }, [alertActive, telemetry]);

  const t = useMemo(
    () =>
      language === "id"
        ? {
            eyebrow: "Dashboard Monitoring",
            title: "Ringkasan Cubicle (Langsung)",
            realtime: "Waktu Nyata",
            temperatureShort: "Suhu",
            humidityShort: "RH",
            pdShort: "PD",
            temperatureTiny: "Suhu",
            humidityTiny: "Lembap",
            temperature: "Temperature",
            humidity: "Humidity",
            partialDischarge: "Partial Discharge",
            normal: "Normal",
            stable: "Stabil",
            alert: "Peringatan",
            warning: "Peringatan dini terdeteksi",
          }
        : {
            eyebrow: "Dashboard Monitoring",
            title: "Live Cubicle Summary",
            realtime: "Real Time",
            temperatureShort: "Temp",
            humidityShort: "RH",
            pdShort: "PD",
            temperatureTiny: "Temp",
            humidityTiny: "Hum",
            temperature: "Temperature",
            humidity: "Humidity",
            partialDischarge: "Partial Discharge",
            normal: "Normal",
            stable: "Stable",
            alert: "Alert",
            warning: "Early warning detected",
          },
    [language],
  );

  useEffect(() => {
    if (reduceMotion) return;

    const interval = window.setInterval(() => {
      if (Date.now() - lastInteractionAt.current < 2500) return;

      setTelemetry((prev) => ({
        temperature: clamp(prev.temperature + (Math.random() - 0.5) * 6, 44, 82),
        humidity: clamp(prev.humidity + (Math.random() - 0.5) * 7, 40, 86),
        partialDischarge: clamp(
          prev.partialDischarge + (Math.random() - 0.5) * 8,
          40,
          92,
        ),
      }));
    }, 1100);

    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return;

    const interval = window.setInterval(() => {
      setAlertActive(true);
      window.setTimeout(() => setAlertActive(false), 2600);
    }, 9800);

    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  return (
    <div
      className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#111111] p-5 shadow-panel transition duration-300 ease-out hover:border-brand/20"
      onPointerEnter={() => {
        lastInteractionAt.current = Date.now();
      }}
    >
      <div className="absolute inset-0 bg-diagonal-lines opacity-15" />
      <div className="relative space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-brand">
              {t.eyebrow}
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-text">
              {t.title}
            </h3>
          </div>
          <motion.div
            className="rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-xs text-brand"
            animate={
              reduceMotion
                ? undefined
                : {
                    boxShadow: [
                      "0 0 0 0 rgba(240,191,17,0.0)",
                      "0 0 0 1px rgba(240,191,17,0.15)",
                      "0 0 24px rgba(240,191,17,0.12)",
                      "0 0 0 0 rgba(240,191,17,0.0)",
                    ],
                  }
            }
            transition={
              reduceMotion
                ? undefined
                : { duration: 3.6, ease: "easeInOut", repeat: Infinity }
            }
          >
            {t.realtime}
          </motion.div>
        </div>
        <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="mb-3 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/35 px-2 py-1">
                <Thermometer className="h-3.5 w-3.5 text-brand" />
                <span className="text-text/90">{t.temperatureShort}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/35 px-2 py-1">
                <Droplets className="h-3.5 w-3.5 text-brand" />
                <span className="text-text/90">{t.humidityShort}</span>
              </span>
              <span
                className={
                  alertActive
                    ? "inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-brand/10 px-2 py-1 shadow-[0_0_24px_rgba(240,191,17,0.10)]"
                    : "inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/35 px-2 py-1"
                }
              >
                <Activity className="h-3.5 w-3.5 text-brand" />
                <span className="text-text/90">{t.pdShort}</span>
              </span>
            </div>
            <div className="relative h-44 overflow-hidden rounded-xl border border-white/15 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))]">
              <div className="absolute inset-0 bg-diagonal-lines opacity-[0.08]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_28%,rgba(240,191,17,0.12),transparent_55%)] opacity-70" />
              <div className="absolute inset-4 rounded-2xl border border-white/12 bg-black/40" />
              <div className="absolute inset-7 grid grid-cols-4 gap-3 opacity-55">
                {Array.from({ length: 12 }).map((_, index) => (
                  <div
                    key={index}
                    className="rounded-lg border border-white/12 bg-black/20"
                  />
                ))}
              </div>

              <div className="absolute left-8 right-8 top-9 h-[2px] rounded-full bg-white/12" />
              <div className="absolute left-8 top-9 h-10 w-[2px] rounded-full bg-white/12" />
              <div className="absolute left-1/2 top-9 h-10 w-[2px] -translate-x-1/2 rounded-full bg-white/12" />
              <div className="absolute right-8 top-9 h-10 w-[2px] rounded-full bg-white/12" />

              {!reduceMotion ? (
                <motion.div
                  className="pointer-events-none absolute inset-y-7 w-28 bg-gradient-to-r from-transparent via-brand/10 to-transparent opacity-55"
                  animate={{ x: ["-35%", "135%"] }}
                  transition={{
                    duration: 5.2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  aria-hidden
                />
              ) : null}

              <motion.span
                className="absolute left-8 top-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand shadow-[0_0_18px_rgba(240,191,17,0.18)]"
                style={{ width: 10, height: 10 }}
                animate={
                  reduceMotion
                    ? undefined
                    : { scale: [1, 1.18, 1], opacity: [0.7, 1, 0.7] }
                }
                transition={
                  reduceMotion
                    ? undefined
                    : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
                }
                aria-hidden
              />
              <motion.span
                className="absolute left-1/2 top-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/90 shadow-[0_0_18px_rgba(240,191,17,0.16)]"
                style={{ width: 10, height: 10 }}
                animate={
                  reduceMotion
                    ? undefined
                    : { scale: [1, 1.14, 1], opacity: [0.65, 1, 0.65] }
                }
                transition={
                  reduceMotion
                    ? undefined
                    : { duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 0.25 }
                }
                aria-hidden
              />
              <motion.span
                className={
                  alertActive
                    ? "absolute right-8 top-9 -translate-y-1/2 translate-x-1/2 rounded-full bg-brand shadow-[0_0_22px_rgba(240,191,17,0.26)]"
                    : "absolute right-8 top-9 -translate-y-1/2 translate-x-1/2 rounded-full bg-brand/85 shadow-[0_0_16px_rgba(240,191,17,0.14)]"
                }
                style={{ width: 10, height: 10 }}
                animate={
                  reduceMotion
                    ? undefined
                    : { scale: [1, alertActive ? 1.28 : 1.16, 1], opacity: [0.65, 1, 0.65] }
                }
                transition={
                  reduceMotion
                    ? undefined
                    : {
                        duration: alertActive ? 1.4 : 3.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.4,
                      }
                }
                aria-hidden
              />

              <AnimatePresence>
                {alertActive && !reduceMotion ? (
                  <motion.span
                    className="absolute right-8 top-9 -translate-y-1/2 translate-x-1/2 rounded-full border border-brand/45"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: [0, 0.9, 0], scale: [0.9, 2.4] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.15, ease: "easeOut", repeat: Infinity }}
                    style={{ width: 14, height: 14 }}
                    aria-hidden
                  />
                ) : null}
              </AnimatePresence>

              {!reduceMotion ? (
                <motion.div
                  className="absolute left-8 top-9 h-[2px] rounded-full bg-brand/60"
                  animate={{
                    width: alertActive ? "calc(100% - 4rem)" : "62%",
                    opacity: alertActive ? 1 : 0.65,
                  }}
                  transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ width: "62%" }}
                  aria-hidden
                />
              ) : null}

              <AnimatePresence>
                {alertActive && !reduceMotion ? (
                  <motion.div
                    className="absolute bottom-4 right-4 rounded-xl border border-brand/15 bg-black/60 p-2 shadow-panel backdrop-blur-sm"
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    aria-hidden
                  >
                    <svg width="86" height="18" viewBox="0 0 92 22">
                      <motion.path
                        d="M2 12 C10 12, 10 4, 18 4 S26 20, 34 20 S42 6, 50 6 S58 18, 66 18 S74 10, 82 10 S86 12, 90 12"
                        fill="none"
                        stroke="rgba(240,191,17,0.95)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0.7 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{
                          duration: 0.75,
                          ease: [0.22, 1, 0.36, 1],
                          repeat: Infinity,
                          repeatType: "reverse",
                        }}
                      />
                    </svg>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-[11px] text-muted">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                {t.temperatureTiny} <span className="text-text">{Math.round(displayedTelemetry.temperature)}%</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand/80" />
                {t.humidityTiny} <span className="text-text">{Math.round(displayedTelemetry.humidity)}%</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span
                  className={
                    alertActive
                      ? "h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_10px_rgba(240,191,17,0.22)]"
                      : "h-1.5 w-1.5 rounded-full bg-brand/70"
                  }
                />
                {t.pdShort} <span className="text-text">{Math.round(displayedTelemetry.partialDischarge)}%</span>
              </span>
            </div>
          </div>
          <div className="space-y-4">
            {[
              {
                label: t.temperature,
                value: displayedTelemetry.temperature,
                status: t.normal,
              },
              {
                label: t.humidity,
                value: displayedTelemetry.humidity,
                status: t.stable,
              },
              {
                label: t.partialDischarge,
                value: displayedTelemetry.partialDischarge,
                status: alertActive ? t.alert : t.normal,
              },
            ].map((item) => (
              <div
                key={item.label}
                className={
                  "relative rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition duration-300 ease-out hover:border-brand/20"
                }
              >
                <div className="flex items-center justify-between text-sm text-muted">
                  <span>{item.label}</span>
                  <span
                    className={
                      item.label === t.partialDischarge && alertActive
                        ? "text-brand font-semibold"
                        : "text-brand"
                    }
                  >
                    {item.status}
                  </span>
                </div>
                <div className="mt-4 h-2 rounded-full bg-white/10">
                  <motion.div
                    className={
                      item.label === t.partialDischarge && alertActive
                        ? "h-2 rounded-full bg-brand shadow-[0_0_18px_rgba(240,191,17,0.22)]"
                        : "h-2 rounded-full bg-brand"
                    }
                    animate={{ width: `${item.value}%` }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.6,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {alertActive ? (
            <motion.div
              className="pointer-events-none absolute right-5 top-[4.6rem] z-10 rounded-2xl border border-brand/25 bg-black/75 px-4 py-3 text-xs text-text shadow-panel backdrop-blur-sm"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-brand shadow-[0_0_14px_rgba(240,191,17,0.25)]" />
              {t.warning}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
