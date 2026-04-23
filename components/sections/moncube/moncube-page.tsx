"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { useLanguage } from "@/components/language-provider";
import { MoncubeBackground } from "@/components/three/moncube-background";
import { moncubePageTranslations } from "@/lib/i18n-moncube";
import { AIChatVisual } from "@/components/visuals/moncube/ai-chat-visual";
import { AISuggestionsVisual } from "@/components/visuals/moncube/ai-suggestions-visual";
import { DashboardPreview } from "@/components/visuals/moncube/dashboard-preview";
import { SensorToInsightVisual } from "@/components/visuals/moncube/sensor-to-insight";

export function MoncubePageSections() {
  const sceneStartThreshold = 0.12;
  const sceneFadeWindow = 0.08;
  const pageRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const t = moncubePageTranslations[language];

  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end end"],
  });

  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const sceneScrollProgress = useTransform(
    scrollYProgress,
    [sceneStartThreshold, 1],
    [0, 1],
  );
  const sceneOpacity = useTransform(
    scrollYProgress,
    [sceneStartThreshold - 0.02, sceneStartThreshold + sceneFadeWindow],
    [0, 1],
  );

  return (
    <div ref={pageRef} className="relative isolate overflow-hidden bg-canvas">
      <MoncubeBackground
        scrollProgress={sceneScrollProgress}
        revealOpacity={sceneOpacity}
      />

      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(180deg,rgba(6,8,10,0.08),rgba(6,8,10,0.24)_42%,rgba(6,8,10,0.5)_100%),radial-gradient(circle_at_50%_34%,rgba(255,255,255,0.02),rgba(6,8,10,0.08)_28%,rgba(6,8,10,0.42)_100%)]" />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-20 h-[2px] origin-left bg-brand shadow-[0_0_12px_rgba(240,191,17,0.16)]"
        style={{ scaleX: progressScale, width: "100%" }}
      />

      <div className="relative z-10">
        <section className="relative overflow-hidden border-b border-white/5 pb-20 pt-14 sm:pt-16 lg:pb-28 lg:pt-20">
          <div className="absolute inset-0 bg-hero-radial opacity-60" />
          <div className="absolute inset-0 bg-diagonal-lines opacity-12" />
          <div className="relative mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr,0.95fr] lg:items-center lg:px-8">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.26em] text-brand">{t.hero.eyebrow}</p>
              <h1 className="mt-5 max-w-xl font-display text-5xl font-bold tracking-tight text-text sm:text-6xl">
                {t.hero.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-text">{t.hero.summary}</p>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted">{t.hero.intro}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                {t.hero.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/#contact">{t.hero.ctaPrimary}</Button>
                <Button href="/products" variant="secondary">
                  {t.hero.ctaSecondary}
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative mx-auto aspect-square w-full max-w-[480px]">
                <div className="absolute inset-[-12%] rounded-full bg-[radial-gradient(circle,rgba(240,191,17,0.08),transparent_58%)] blur-3xl" />
                <div className="absolute inset-[3%] rounded-[2.35rem] border border-brand/10" />
                <div className="absolute inset-[11%] rounded-[2.15rem] border border-brand/8" />
                <div className="absolute inset-[19%] rounded-[1.95rem] border border-[#e0a14b]/35 bg-[rgba(18,20,16,0.08)] shadow-[inset_0_1px_0_rgba(240,191,17,0.08),0_0_18px_rgba(224,161,75,0.06)]" />
                <div className="absolute inset-[27%] rounded-[1.55rem] border border-[#cf8c3a]/28 bg-[rgba(12,14,10,0.04)] shadow-[inset_0_2px_12px_rgba(0,0,0,0.12),0_8px_32px_rgba(0,0,0,0.16)]" />
                <div className="absolute inset-[35%] rounded-[1.2rem] border border-brand/[0.1] bg-transparent" />
                <div className="absolute left-[14%] top-[18%] h-3 w-3 rounded-full bg-brand shadow-[0_0_14px_rgba(240,191,17,0.45),0_0_4px_rgba(240,191,17,0.8)]" />
                <div className="absolute right-[15%] top-[24%] h-2.5 w-2.5 rounded-full bg-brand/85 shadow-[0_0_12px_rgba(240,191,17,0.35),0_0_4px_rgba(240,191,17,0.55)]" />
                <div className="absolute left-[18%] bottom-[18%] h-2.5 w-2.5 rounded-full bg-brand/80 shadow-[0_0_12px_rgba(240,191,17,0.35),0_0_4px_rgba(240,191,17,0.55)]" />
                <div className="absolute right-[19%] bottom-[14%] h-3.5 w-3.5 rounded-full bg-brand shadow-[0_0_14px_rgba(240,191,17,0.45),0_0_4px_rgba(240,191,17,0.8)]" />
                <div className="absolute left-1/2 top-1/2 h-[56%] w-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,191,17,0.36),rgba(240,191,17,0.16)_28%,rgba(240,191,17,0.05)_54%,transparent_74%)] blur-[20px]" />
                <div className="absolute inset-x-[12%] top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-brand/26 to-transparent blur-[1px]" />
                <div className="absolute inset-x-[21%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-brand/18 to-transparent" />
                <div className="absolute inset-y-[12%] left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-brand/22 to-transparent blur-[1px]" />
                <div className="absolute inset-y-[21%] left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-brand/15 to-transparent" />
                <div className="absolute inset-[31%] rounded-[1.25rem] bg-[radial-gradient(circle_at_center,rgba(240,191,17,0.18),rgba(240,191,17,0.06)_46%,transparent_72%)]" />
                <div className="absolute inset-[33%] rounded-[1.15rem] shadow-[0_0_28px_rgba(240,191,17,0.12)]" />
                <div className="absolute inset-[31%] flex items-center justify-center">
                  <div className="relative h-full w-full cable-sway">
                    <Image
                      src="/brands/moncube-logo-default.svg"
                      alt="Moncube logo"
                      fill
                      className="object-contain p-[14%] drop-shadow-[0_0_30px_rgba(240,191,17,0.24)]"
                      priority
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {t.overviewCards.map((card, i) => (
                <Reveal key={card.title} delay={i * 0.06}>
                  <article className="group h-full rounded-[1.4rem] border border-white/10 bg-panel/90 p-6 shadow-panel transition duration-300 hover:border-brand/25 hover:bg-panel">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand/20 bg-brand/10">
                      <span className="text-lg">{card.icon}</span>
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-text">{card.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted">{card.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-base/92 py-20 lg:py-24 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.48fr,0.52fr] lg:items-center">
              <Reveal>
                <SectionHeader
                  eyebrow={t.sensorToInsight.eyebrow}
                  title={t.sensorToInsight.title}
                  description={t.sensorToInsight.description}
                  descriptionClassName="text-muted"
                />
              </Reveal>
              <Reveal delay={0.1}>
                <SensorToInsightVisual />
              </Reveal>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeader
                eyebrow={t.dashboardViews.eyebrow}
                title={t.dashboardViews.title}
                description={t.dashboardViews.description}
                centered
                descriptionClassName="text-muted"
              />
            </Reveal>

            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {t.dashboardViews.items.map((view, i) => (
                <Reveal key={view.title} delay={i * 0.06}>
                  <article className="group h-full rounded-[1.4rem] border border-white/10 bg-panel/90 p-6 shadow-panel transition duration-300 hover:border-brand/25 hover:bg-panel">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand/20 bg-brand/10">
                        <span className="text-xl">{view.icon}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-text">{view.title}</h3>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-muted">{view.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.15}>
              <div className="mt-10">
                <DashboardPreview />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-base/92 py-20 lg:py-24 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeader
                eyebrow={t.aiEngine.eyebrow}
                title={t.aiEngine.title}
                description={t.aiEngine.description}
                centered
                descriptionClassName="text-muted"
              />
            </Reveal>

            <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-2">
              <Reveal delay={0.06} className="h-full">
                <AISuggestionsVisual />
              </Reveal>
              <Reveal delay={0.12} className="h-full">
                <AIChatVisual />
              </Reveal>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeader
                eyebrow={t.maintenance.eyebrow}
                title={t.maintenance.title}
                description={t.maintenance.description}
                centered
                descriptionClassName="text-muted"
              />
            </Reveal>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {t.maintenance.items.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.06}>
                  <article className="h-full rounded-[1.4rem] border border-white/10 bg-panel/92 p-6 shadow-panel">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-sm">
                      {item.icon}
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-text">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
                    <ul className="mt-4 space-y-2">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2 text-sm text-muted">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand/60" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-base/92 py-20 lg:py-24 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeader
                eyebrow={t.businessIntel.eyebrow}
                title={t.businessIntel.title}
                description={t.businessIntel.description}
                centered
                descriptionClassName="text-muted"
              />
            </Reveal>

            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {t.businessIntel.items.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.06}>
                  <article className="group h-full rounded-[1.4rem] border border-white/10 bg-panel/92 p-6 shadow-panel transition duration-300 hover:border-brand/25 hover:bg-panel">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-sm">
                      {item.icon}
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-text">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
                    <ul className="mt-4 space-y-2">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2 text-sm text-muted">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand/60" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeader
                eyebrow={t.scada.eyebrow}
                title={t.scada.title}
                description={t.scada.description}
                centered
                descriptionClassName="text-muted"
              />
            </Reveal>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {t.scada.items.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.06}>
                  <article className="group h-full rounded-[1.4rem] border border-white/10 bg-panel/92 p-6 shadow-panel transition duration-300 hover:border-brand/25 hover:bg-panel">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-sm">
                      {item.icon}
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-text">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-base/92 py-20 lg:py-24 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeader
                eyebrow={t.platform.eyebrow}
                title={t.platform.title}
                description={t.platform.description}
                centered
                descriptionClassName="text-muted"
              />
            </Reveal>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {t.platform.items.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.06}>
                  <article className="group h-full rounded-[1.4rem] border border-white/10 bg-panel/92 p-6 shadow-panel transition duration-300 hover:border-brand/25 hover:bg-panel">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-sm">
                      {item.icon}
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-text">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
                    <ul className="mt-4 space-y-2">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2 text-sm text-muted">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand/60" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-black/92 py-24 backdrop-blur-sm">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.26em] text-brand">{t.cta.eyebrow}</p>
              <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
                {t.cta.title}
              </h2>
              <p className="mt-5 text-base leading-8 text-muted">{t.cta.description}</p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Button href="/#contact">{t.cta.primary}</Button>
                <Button href="mailto:info@placeholder-staris.co.id" variant="secondary">
                  {t.cta.secondary}
                </Button>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}
