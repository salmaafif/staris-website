"use client";

import Image from "next/image";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { useLanguage } from "@/components/language-provider";
import { SensorToInsightVisual } from "@/components/visuals/moncube/sensor-to-insight";
import { motion, useReducedMotion } from "framer-motion";

function MoncubeSpotlightBackdrop({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-diagonal-lines opacity-[0.08]" />
      <div
        className="absolute inset-0 bg-grid-lines opacity-[0.06]"
        style={{ backgroundSize: "84px 84px" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_30%,rgba(240,191,17,0.16),transparent_52%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_42%,rgba(240,191,17,0.10),transparent_48%)]" />

      <motion.div
        className="absolute -left-40 top-1/2 h-[620px] w-[620px] -translate-y-1/2 rounded-full bg-brand/18 blur-[120px]"
        animate={
          reduceMotion
            ? undefined
            : { x: [-18, 26, -18], y: [-12, 14, -12], scale: [1, 1.08, 1] }
        }
        transition={
          reduceMotion
            ? undefined
            : { duration: 14, ease: "easeInOut", repeat: Infinity }
        }
      />
      <motion.div
        className="absolute -right-44 top-24 h-[520px] w-[520px] rounded-full bg-brand/12 blur-[120px]"
        animate={
          reduceMotion ? undefined : { x: [16, -22, 16], y: [10, -14, 10] }
        }
        transition={
          reduceMotion
            ? undefined
            : { duration: 18, ease: "easeInOut", repeat: Infinity }
        }
      />

      <motion.div
        className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent opacity-40"
        animate={reduceMotion ? undefined : { y: [-220, 220] }}
        transition={
          reduceMotion ? undefined : { duration: 6.8, ease: "easeInOut", repeat: Infinity }
        }
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/0 to-black/45" />
    </div>
  );
}

export function MoncubeSpotlightSection({ product }: { product: Product }) {
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion() ?? false;

  const highlightPills = language === "id"
    ? ["24/7 Monitoring", "Insight AI", "Early Warning"]
    : ["24/7 Monitoring", "AI Insight", "Early Warning"];

  return (
    <section className="relative overflow-hidden border-b border-white/5 py-28 sm:py-32 lg:py-36">
      <MoncubeSpotlightBackdrop reduceMotion={reduceMotion} />
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <div className="max-w-xl">
              <SectionHeader
                eyebrow={product.category}
                title={product.name}
                description={product.shortDescription}
                descriptionClassName="text-text/90"
              />

              <div className="mt-10 flex flex-wrap gap-4">
                <Button href="/products/moncube">{language === "id" ? "Lihat Detail Moncube" : "View Moncube Details"}</Button>
                <Button href="/#contact" variant="secondary">
                  {language === "id" ? "Konsultasi Implementasi" : "Consult Implementation"}
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <motion.article
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-panel/90 shadow-[0_0_0_1px_rgba(255,196,0,0.05),0_28px_96px_rgba(0,0,0,0.55)] ring-1 ring-brand/10 backdrop-blur-sm"
              whileHover={
                reduceMotion
                  ? undefined
                  : {
                    opacity: 0.92,
                  }
              }
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 0.2, ease: "easeOut" }
              }
            >
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 15%, rgba(240,191,17,0.12), transparent 55%), radial-gradient(circle at 80% 45%, rgba(240,191,17,0.10), transparent 60%)",
                  backgroundSize: "120% 120%",
                }}
              />
              <header className="flex items-center justify-between gap-4 border-b border-white/10 p-8 sm:p-9">
                <div className="flex items-center gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-3xl border border-brand/20 bg-black/45 p-2 shadow-panel">
                    <Image
                      src="/brands/moncube-logo-default.svg"
                      alt="Logo Moncube"
                      width={56}
                      height={56}
                      className="h-full w-full object-contain drop-shadow-[0_0_22px_rgba(255,196,0,0.24)]"
                      priority
                    />
                  </span>
                  <div>
                    <h3 className="font-display text-3xl font-bold tracking-tight text-text">Moncube</h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {highlightPills.map((pill) => (
                        <span
                          key={pill}
                          className="inline-flex h-8 items-center justify-center rounded-full border border-white/10 bg-black/30 px-3 text-[11px] font-semibold text-muted backdrop-blur-sm"
                        >
                          <span className="mr-2 h-1.5 w-1.5 rounded-full bg-brand" />
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </header>

              <div className="p-8 sm:p-9">
                <SensorToInsightVisual variant="embedded" />
              </div>
            </motion.article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
