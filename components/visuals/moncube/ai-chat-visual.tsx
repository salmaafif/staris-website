"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/components/language-provider";

export function AIChatVisual() {
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [activeChat, setActiveChat] = useState(0);

  const chatMessages = useMemo(
    () =>
      language === "id"
        ? [
            {
              question: "Cubicle mana yang perlu perhatian minggu ini?",
              answer:
                "Berdasarkan tren saat ini, Cubicle B-02 memiliki level PD yang mendekati ambang peringatan — disarankan menjadwalkan inspeksi. Cubicle A-02 juga menunjukkan delta temperatur naik (ΔT 8°C) dan perlu pemantauan ketat.",
            },
            {
              question: "Berapa prediksi timeline kegagalan untuk B-02?",
              answer:
                "Pada laju degradasi saat ini, HI turun dari 72% → 38% dalam 14 hari. Berdasarkan pola historis serupa, estimasi jendela kegagalan adalah 30-45 hari. Tindakan rekomendasi: uji PD dan thermography segera.",
            },
            {
              question: "Buat laporan pemeliharaan untuk B-02",
              answer:
                "✅ Laporan berhasil dibuat. Mencakup: analisis tren 14 hari, rincian risk scoring, rekomendasi tindakan, estimasi biaya, dan perbandingan dengan 3 insiden historis serupa. Siap diunduh.",
            },
          ]
        : [
            {
              question: "Which cubicles need attention this week?",
              answer:
                "Based on current trends, Cubicle B-02 has PD levels approaching the warning threshold — I recommend scheduling an inspection. Cubicle A-02 shows a rising temperature delta (ΔT 8°C) that should be monitored closely.",
            },
            {
              question: "What's the predicted failure timeline for B-02?",
              answer:
                "At the current degradation rate, HI has dropped from 72% → 38% over 14 days. Based on similar historical patterns, the estimated failure window is 30-45 days. Recommended action: immediate PD testing and thermography scan.",
            },
            {
              question: "Generate a maintenance report for B-02",
              answer:
                "✅ Report generated. Includes: 14-day trend analysis, risk scoring breakdown, recommended actions, cost estimation, and comparison with 3 similar past incidents. Ready for download.",
            },
          ],
    [language],
  );

  useEffect(() => {
    if (reduceMotion) return;

    const interval = window.setInterval(() => {
      setActiveChat((c) => (c + 1) % chatMessages.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  const current = chatMessages[activeChat];

  return (
    <div className="relative flex h-full min-h-[660px] flex-col overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#111] shadow-panel">
      <div className="absolute inset-0 bg-diagonal-lines opacity-[0.05]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(240,191,17,0.06),transparent_50%)]" />

      {/* Header */}
      <div className="relative border-b border-white/10 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-brand/25 bg-brand/10">
            <span className="text-sm">🤖</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-text">MonCube AI Assistant</p>
            <p className="text-xs text-muted">
              {language === "id"
                ? "Tanyakan cubicle, region, atau parameter apa pun"
                : "Ask about any cubicle, region, or parameter"}
            </p>
          </div>
          <motion.div
            className="ml-auto h-2.5 w-2.5 rounded-full bg-brand"
            animate={reduceMotion ? undefined : { scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
            transition={reduceMotion ? undefined : { duration: 2, repeat: Infinity }}
          />
        </div>
      </div>

      {/* Chat area */}
      <div className="relative flex-1 px-5 py-5 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeChat}
            className="space-y-4"
            initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={reduceMotion ? undefined : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* User message */}
            <div className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-tr-md border border-brand/20 bg-brand/10 px-4 py-3">
                <p className="text-sm text-text">{current.question}</p>
              </div>
            </div>

            {/* AI response */}
            <div className="flex justify-start">
              <div className="max-w-[85%] rounded-2xl rounded-tl-md border border-white/10 bg-white/[0.03] px-4 py-3">
                <p className="text-sm leading-6 text-muted">{current.answer}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Input bar */}
      <div className="relative border-t border-white/10 px-5 py-3 sm:px-6">
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5">
          <span className="flex-1 text-sm text-muted/50">
            {language === "id" ? "Tanyakan apa saja ke MonCube AI..." : "Ask MonCube AI anything..."}
          </span>
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand/20">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-brand">
              <path d="m22 2-7 20-4-9-9-4 20-7Z" />
            </svg>
          </div>
        </div>

        {/* Dot indicators */}
        <div className="mt-3 flex justify-center gap-2">
          {chatMessages.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${language === "id" ? "Contoh chat" : "Chat example"} ${i + 1}`}
              className={
                i === activeChat
                  ? "h-1.5 w-6 rounded-full bg-brand transition-all"
                  : "h-1.5 w-1.5 rounded-full bg-white/20 transition-all"
              }
              onClick={() => setActiveChat(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
