"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { useLanguage } from "@/components/language-provider";
import dynamic from "next/dynamic";
const MoncubeBackground = dynamic(
  () => import("@/components/three/moncube-background").then((mod) => mod.MoncubeBackground),
  { ssr: false }
);
import { moncubePageTranslations } from "@/lib/i18n-moncube";
import { AIChatVisual } from "@/components/visuals/moncube/ai-chat-visual";
import { AISuggestionsVisual } from "@/components/visuals/moncube/ai-suggestions-visual";
import { DashboardPreview } from "@/components/visuals/moncube/dashboard-preview";
import { SensorToInsightVisual } from "@/components/visuals/moncube/sensor-to-insight";

export function MoncubePageSections() {
  const pageRef = useRef<HTMLDivElement>(null);
  const dataPipelineRef = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const t = moncubePageTranslations[language];

  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end end"],
  });

  const { scrollYProgress: opacityProgress } = useScroll({
    target: dataPipelineRef,
    offset: ["start 80%", "start 20%"],
  });

  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const sceneOpacity = useTransform(opacityProgress, [0, 1], [0.02, 1]);

  return (
    <div ref={pageRef} className="relative isolate overflow-hidden bg-canvas">
      <MoncubeBackground
        scrollProgress={scrollYProgress}
        revealOpacity={sceneOpacity}
      />

      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(180deg,rgba(6,8,10,0.08),rgba(6,8,10,0.24)_42%,rgba(6,8,10,0.5)_100%),radial-gradient(circle_at_50%_34%,rgba(255,255,255,0.02),rgba(6,8,10,0.08)_28%,rgba(6,8,10,0.42)_100%)]" />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-20 h-[2px] origin-left bg-brand shadow-[0_0_12px_rgba(240,191,17,0.16)]"
        style={{ scaleX: progressScale, width: "100%" }}
      />

      <div className="relative z-10">
        <section className="relative overflow-hidden border-b border-white/5 pb-20 pt-14 sm:pt-16 lg:pb-28 lg:pt-20">
          <div className="absolute inset-0 bg-hero-radial opacity-90" />
          <div className="absolute inset-0 bg-diagonal-lines opacity-20" />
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
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand"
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
              <div className="relative mx-auto aspect-square w-full max-w-xl">
                <div className="absolute inset-[10%] rounded-[2.4rem] border border-brand/10" />
                <div className="absolute inset-[18%] rounded-[2rem] border border-brand/30 animate-spinSlow" />
                <div className="absolute inset-[26%] rounded-[1.9rem] border border-white/10 bg-black/45 backdrop-blur-md" />
                <div className="absolute inset-[32%] rounded-[1.6rem] border border-brand/20 bg-gradient-to-br from-brand/20 via-transparent to-white/[0.02] shadow-glow" />
                <div className="absolute inset-[39%] rounded-[1.4rem] border border-white/12 bg-black/50" />
                <div className="absolute left-[18%] top-[22%] h-3 w-3 rounded-full bg-brand shadow-[0_0_18px_rgba(240,191,17,0.26)]" />
                <div className="absolute right-[20%] top-[28%] h-2.5 w-2.5 rounded-full bg-brand/80 shadow-[0_0_14px_rgba(240,191,17,0.18)]" />
                <div className="absolute bottom-[22%] left-[22%] h-2.5 w-2.5 rounded-full bg-brand/80 shadow-[0_0_14px_rgba(240,191,17,0.18)]" />
                <div className="absolute bottom-[18%] right-[24%] h-3 w-3 rounded-full bg-brand shadow-[0_0_18px_rgba(240,191,17,0.26)]" />
                <div className="absolute inset-x-[22%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-brand/60 to-transparent" />
                <div className="absolute inset-y-[22%] left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-brand/50 to-transparent" />
                <div className="absolute inset-[12%] flex items-center justify-center">
                  <div className="relative z-10 flex h-[72%] w-[72%] min-h-[280px] min-w-[280px] max-h-[400px] max-w-[400px] items-center justify-center cable-sway">
                    <div className="absolute inset-[4%] rounded-[1.8rem] border border-brand/15 bg-[radial-gradient(circle,rgba(240,191,17,0.22),rgba(240,191,17,0.06)_42%,transparent_78%)] shadow-[0_0_70px_rgba(240,191,17,0.08)]" />
                    <div className="absolute inset-[10%] rounded-[1.35rem] border border-white/10 bg-black/18 backdrop-blur-[2px]" />
                    <div className="absolute inset-[-18%] rounded-full bg-[radial-gradient(circle,rgba(240,191,17,0.14),transparent_68%)] blur-2xl" />
                    <Image
                      src="/brands/moncube-logo-default.svg"
                      alt="Moncube logo"
                      fill
                      className="object-contain p-[10%] drop-shadow-[0_0_36px_rgba(240,191,17,0.15)]"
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
                  <article className="moncube-info-card h-full rounded-[1.4rem] p-6">
                    <div className="moncube-info-icon flex h-11 w-11 items-center justify-center rounded-xl">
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

        <section ref={dataPipelineRef} className="bg-base/92 py-20 lg:py-24 backdrop-blur-sm">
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
                  <article className="moncube-info-card h-full rounded-[1.4rem] p-6">
                    <div className="flex items-center gap-4">
                      <div className="moncube-info-icon flex h-12 w-12 items-center justify-center rounded-xl">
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
                  <article className="moncube-info-card h-full rounded-[1.4rem] p-6">
                    <div className="moncube-info-icon flex h-10 w-10 items-center justify-center rounded-xl text-sm">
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
                  <article className="moncube-info-card h-full rounded-[1.4rem] p-6">
                    <div className="moncube-info-icon flex h-10 w-10 items-center justify-center rounded-xl text-sm">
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
                  <article className="moncube-info-card h-full rounded-[1.4rem] p-6">
                    <div className="moncube-info-icon flex h-10 w-10 items-center justify-center rounded-xl text-sm">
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
                  <article className="moncube-info-card h-full rounded-[1.4rem] p-6">
                    <div className="moncube-info-icon flex h-10 w-10 items-center justify-center rounded-xl text-sm">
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
