"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

import { useLanguage } from "@/components/language-provider";

export function CoverProtectorSection({ product }: { product: Product }) {
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();

  const chips = useMemo(() => product.bullets.slice(0, 4), [product.bullets]);

  return (
    <section className="relative overflow-hidden border-b border-white/5 py-28 sm:py-32 lg:py-36 min-h-[88svh] flex items-center">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/0 via-black/45 to-black/95" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_40%,rgba(240,191,17,0.08),transparent_46%),radial-gradient(circle_at_80%_30%,rgba(240,191,17,0.06),transparent_52%)] opacity-60" />
      <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden>
        <svg className="h-full w-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
          <path
            d="M-60,220 C180,150 340,310 520,240 C690,175 840,290 1060,210 C1200,160 1320,230 1400,200"
            className="protector-electric-line"
            style={{ ["--dash-duration" as string]: "7.8s" } as React.CSSProperties}
            stroke="rgba(240,191,17,0.7)"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M-80,320 C140,260 340,380 520,320 C720,250 860,420 1060,320 C1180,260 1320,360 1420,300"
            className="protector-electric-line"
            style={{ ["--dash-duration" as string]: "9.4s" } as React.CSSProperties}
            stroke="rgba(240,191,17,0.55)"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M-40,420 C160,380 340,500 520,430 C700,360 900,520 1100,430 C1240,370 1340,460 1440,420"
            className="protector-electric-line"
            style={{ ["--dash-duration" as string]: "11.2s" } as React.CSSProperties}
            stroke="rgba(240,191,17,0.48)"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <Reveal>
          <div className="mx-auto w-full max-w-xl">
            <div className="flex min-h-[28rem] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-panel/90 p-8 shadow-[0_0_0_1px_rgba(255,196,0,0.05),0_28px_96px_rgba(0,0,0,0.55)] ring-1 ring-brand/10 backdrop-blur-sm sm:h-[30rem] sm:p-9">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
                  {language === "id" ? "Pelindung Sambungan" : "Cover Protector"}
                </p>
                <span className="inline-flex items-center rounded-full border border-brand/20 bg-brand/10 px-4 py-2 text-[11px] font-semibold text-text">
                  20 kV
                </span>
              </div>

              <motion.div
                className="relative mt-8 flex h-56 w-full items-center justify-center overflow-hidden rounded-[1.75rem] border border-brand/20 bg-black/45 shadow-[0_0_0_1px_rgba(255,196,0,0.06),0_20px_60px_rgba(0,0,0,0.6)] sm:h-60"
                animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={reduceMotion ? undefined : { duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(240,191,17,0.14),transparent_55%)] opacity-70" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/35 to-black/85" />

                <svg
                  className="relative h-full w-full"
                  viewBox="0 0 640 260"
                  role="img"
                  aria-label={language === "id" ? "Ilustrasi jaringan listrik" : "Power grid illustration"}
                >
                  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 224 H620" stroke="rgba(255,255,255,0.10)" strokeWidth="2" />

                    <path d="M80 224 L110 70 L140 224" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
                    <path d="M92 190 H128" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
                    <path d="M88 158 H132" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
                    <path d="M84 126 H136" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
                    <path d="M110 70 V50" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
                    <circle cx="110" cy="46" r="4" fill="rgba(255,255,255,0.20)" />

                    <path d="M520 224 L550 84 L580 224" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
                    <path d="M534 196 H566" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
                    <path d="M530 168 H570" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
                    <path d="M526 140 H574" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />

                    <path
                      d="M110 52 C220 36 300 94 404 64 C480 42 540 62 560 90"
                      stroke="rgba(255,255,255,0.18)"
                      strokeWidth="2"
                    />
                    <path
                      d="M110 66 C220 50 300 112 404 82 C480 60 540 82 560 110"
                      stroke="rgba(255,255,255,0.13)"
                      strokeWidth="2"
                    />
                    <path
                      d="M110 80 C220 64 300 130 404 100 C480 78 540 102 560 130"
                      stroke="rgba(255,255,255,0.10)"
                      strokeWidth="2"
                    />

                    {!reduceMotion ? (
                      <>
                        <path
                          d="M110 52 C220 36 300 94 404 64 C480 42 540 62 560 90"
                          className="protector-electric-line"
                          style={{ ["--dash-duration" as string]: "6.6s" } as React.CSSProperties}
                          stroke="rgba(240,191,17,0.8)"
                          strokeWidth="1.2"
                        />
                        <path
                          d="M110 66 C220 50 300 112 404 82 C480 60 540 82 560 110"
                          className="protector-electric-line"
                          style={{ ["--dash-duration" as string]: "8.4s" } as React.CSSProperties}
                          stroke="rgba(240,191,17,0.6)"
                          strokeWidth="1.1"
                        />
                      </>
                    ) : null}

                    <g transform="translate(350 72) scale(0.78)">
                      <motion.g
                        animate={
                          reduceMotion
                            ? undefined
                            : { y: [0, -6, 0], scale: [1, 1.03, 1] }
                        }
                        transition={
                          reduceMotion
                            ? undefined
                            : { duration: 4.8, repeat: Infinity, ease: "easeInOut" }
                        }
                      >
                        <motion.circle
                          r="36"
                          fill="rgba(240,191,17,0.06)"
                          stroke="rgba(240,191,17,0.18)"
                          strokeWidth="1.5"
                          animate={
                            reduceMotion
                              ? undefined
                              : { opacity: [0.45, 0.85, 0.45], r: [34, 40, 34] }
                          }
                          transition={
                            reduceMotion
                              ? undefined
                              : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
                          }
                        />

                        <path
                          d="M0 -34 C14 -34 26 -30 30 -26 V-4 C30 18 16 30 0 38 C-16 30 -30 18 -30 -4 V-26 C-26 -30 -14 -34 0 -34 Z"
                          fill="rgba(0,0,0,0.55)"
                          stroke="rgba(240,191,17,0.78)"
                          strokeWidth="2.2"
                        />
                        <path
                          d="M6 -18 L-6 2 H4 L-2 22 L16 -2 H6 Z"
                          fill="rgba(240,191,17,0.78)"
                          stroke="rgba(240,191,17,0.35)"
                          strokeWidth="1.2"
                        />
                      </motion.g>
                    </g>
                  </g>
                </svg>
              </motion.div>

              <p className="mt-auto pt-7 text-sm leading-7 text-muted">
                {language === "id" 
                  ? "Proteksi titik sambungan untuk menekan gangguan eksternal."
                  : "Connection point protection to suppress external disturbances."}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mx-auto w-full max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
              {product.category}
            </p>
            <h2 className="mt-4 font-display text-5xl font-bold leading-[0.92] tracking-tight text-text sm:text-6xl">
              {product.name}
            </h2>
            <p className="mt-7 max-w-lg text-base leading-[2.05] text-text/90 sm:text-lg">
              {product.shortDescription}
            </p>

            {chips.length ? (
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {chips.map((label) => (
                  <span
                    key={label}
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-black/35 px-4 text-[11px] font-semibold text-muted backdrop-blur-sm"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                    {label}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/#contact">
                {language === "id" ? "Minta Detail" : "Request Details"}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
