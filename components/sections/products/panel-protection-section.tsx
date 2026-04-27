"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { useLanguage } from "@/components/language-provider";

export function PanelProtectionSection({ product }: { product: Product }) {
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const chips = useMemo(() => product.bullets.slice(0, 4), [product.bullets]);

  return (
    <section className="relative overflow-hidden border-b border-white/5 py-28 sm:py-32 lg:py-36 min-h-[88svh] flex items-center">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/0 via-black/45 to-black/95" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_46%,rgba(240,191,17,0.07),transparent_52%),radial-gradient(circle_at_76%_24%,rgba(240,191,17,0.05),transparent_56%)] opacity-70" />
      <div className="pointer-events-none absolute inset-0 opacity-55" aria-hidden>
        <svg className="h-full w-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
          <path
            d="M-50,140 C160,110 300,210 480,170 C660,130 820,210 1040,160 C1180,130 1300,180 1400,150"
            className="protector-electric-line"
            style={{ ["--dash-duration" as string]: "10.2s" } as React.CSSProperties}
            stroke="rgba(240,191,17,0.45)"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M-80,470 C140,420 320,520 500,470 C700,414 860,520 1080,460 C1220,420 1340,500 1460,460"
            className="protector-electric-line"
            style={{ ["--dash-duration" as string]: "12.4s" } as React.CSSProperties}
            stroke="rgba(240,191,17,0.35)"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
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

        <Reveal>
          <div className="mx-auto w-full max-w-xl">
            <div className="flex min-h-[28rem] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-panel/90 p-8 shadow-[0_0_0_1px_rgba(255,196,0,0.05),0_28px_96px_rgba(0,0,0,0.55)] ring-1 ring-brand/10 backdrop-blur-sm sm:h-[30rem] sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
                {language === "id" ? "Panel Terkunci" : "Secured Panel"}
              </p>
              <p className="mt-3 text-sm leading-7 text-muted">
                {language === "id" ? "Proteksi panel RTU/keypoint untuk menekan manipulasi akses." : "RTU/keypoint panel protection to reduce tampering."}
              </p>

              <motion.div
                className="relative mt-8 flex h-56 w-full items-center justify-center overflow-hidden rounded-[1.75rem] border border-brand/20 bg-black/45 shadow-[0_0_0_1px_rgba(255,196,0,0.06),0_20px_60px_rgba(0,0,0,0.6)] sm:h-60"
                animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={reduceMotion ? undefined : { duration: 6.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(240,191,17,0.12),transparent_58%)] opacity-70" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/35 to-black/85" />

                {!reduceMotion ? (
                  <div className="pointer-events-none absolute inset-0 opacity-[0.10] [background:repeating-linear-gradient(180deg,rgba(255,255,255,0.18)_0px,rgba(255,255,255,0.18)_1px,transparent_1px,transparent_8px)]" />
                ) : null}

                <svg className="relative h-full w-full" viewBox="0 0 640 260" aria-label={language === "id" ? "Ilustrasi panel RTU" : "RTU panel illustration"}>
                  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="150" y="24" width="340" height="212" rx="18" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
                    <rect x="150" y="24" width="340" height="212" rx="18" fill="url(#panelSheen)" stroke="rgba(240,191,17,0.18)" strokeWidth="1.5" />
                    <path d="M150 44 H490" stroke="rgba(255,255,255,0.10)" strokeWidth="2" />

                    <circle cx="246" cy="56" r="7" fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
                    <circle cx="320" cy="56" r="7" fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
                    <circle cx="394" cy="56" r="7" fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />

                    <motion.circle
                      cx="246"
                      cy="56"
                      r="5"
                      fill="rgba(255,64,64,0.85)"
                      animate={reduceMotion ? undefined : { opacity: [0.25, 0.9, 0.25] }}
                      transition={reduceMotion ? undefined : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.circle
                      cx="320"
                      cy="56"
                      r="5"
                      fill="rgba(240,191,17,0.92)"
                      animate={reduceMotion ? undefined : { opacity: [0.15, 0.95, 0.15] }}
                      transition={reduceMotion ? undefined : { duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                    />
                    <motion.circle
                      cx="394"
                      cy="56"
                      r="5"
                      fill="rgba(92,224,140,0.92)"
                      animate={reduceMotion ? undefined : { opacity: [0.2, 0.95, 0.2] }}
                      transition={reduceMotion ? undefined : { duration: 3.0, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
                    />

                    <rect x="230" y="86" width="180" height="112" rx="22" fill="rgba(0,0,0,0.35)" stroke="rgba(255,255,255,0.18)" strokeWidth="3" />
                    <rect x="252" y="108" width="136" height="68" rx="18" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.10)" strokeWidth="2" />

                    <path d="M178 120 V140" stroke="rgba(240,191,17,0.30)" strokeWidth="2" />
                    <circle cx="178" cy="112" r="6" fill="rgba(0,0,0,0.45)" stroke="rgba(240,191,17,0.30)" strokeWidth="2" />

                  </g>

                  <defs>
                    <linearGradient id="panelSheen" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="rgba(255,255,255,0.06)" />
                      <stop offset="0.35" stopColor="rgba(255,255,255,0.02)" />
                      <stop offset="1" stopColor="rgba(0,0,0,0)" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
