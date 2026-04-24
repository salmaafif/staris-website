"use client";

import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { HomeScrollIntro } from "@/components/sections/home/home-scroll-intro";
import { ImplementationFootprint } from "@/components/sections/home/implementation-footprint";
import { AboutNarrativeAnimation } from "@/components/visuals/about/about-narrative-animation";
import { SolutionVisual } from "@/components/visuals/solutions/solution-visual";
import { InteractiveTile } from "@/components/ui/interactive-tile";
import { HomePortfolioProducts } from "@/components/sections/home/home-portfolio-products";
import { useLanguage } from "@/components/language-provider";
import { translations } from "@/lib/i18n-home";

const ENABLE_IMPLEMENTATION_FOOTPRINT = false;

export function HomepageSections() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <>
      <HomeScrollIntro />

      <section className="relative bg-base py-28 sm:py-32 lg:py-36 min-h-[88svh] flex items-center">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#060300] to-transparent" />
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-panel p-5 shadow-panel">
              <AboutNarrativeAnimation />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <SectionHeader eyebrow={t.about.eyebrow} title={t.about.title} description={t.about.description} />
            <blockquote className="mt-8 border-l-2 border-brand pl-5 text-sm italic leading-7 text-text">
              {t.about.quote}
            </blockquote>
            <div className="mt-8 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-text">
              <span className="h-2 w-2 rounded-full bg-brand" />
              <span>
                {t.about.metricPrefix} <span className="text-brand">{t.about.metric}</span>
              </span>
              <span className="text-muted font-normal tracking-normal">{t.about.metricDescription}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-canvas py-28 sm:py-32 lg:py-36 min-h-[88svh] flex items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            centered
            title={t.capabilities.title}
            description={t.capabilities.description}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {t.capabilities.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <InteractiveTile>
                  <item.icon className="h-7 w-7 text-brand transition duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6" />
                  <h3 className="mt-4 font-display text-xl font-semibold text-text">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted transition duration-300 group-hover:text-text">
                    {item.description}
                  </p>
                </InteractiveTile>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-base py-28 sm:py-32 lg:py-36 min-h-[88svh] flex items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            centered
            title={t.readiness.title}
            description={t.readiness.description}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {t.readiness.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className="group h-full rounded-[1.25rem] border border-white/10 bg-panel p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-glow">
                  <SolutionVisual solution={item} />
                  <item.icon className="mt-5 h-8 w-8 text-brand" />
                  <h3 className="mt-4 font-display text-xl font-semibold text-text">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas py-28 sm:py-32 lg:py-36 min-h-[88svh] flex items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader centered title={t.value.title} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {t.value.items.map((benefit, index) => (
              <Reveal key={benefit.title} delay={index * 0.05}>
                <InteractiveTile className="p-7">
                  <benefit.icon className="h-6 w-6 text-brand transition duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6" />
                  <h3 className="mt-4 text-lg font-semibold text-text">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted transition duration-300 group-hover:text-text">
                    {benefit.description}
                  </p>
                </InteractiveTile>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {ENABLE_IMPLEMENTATION_FOOTPRINT ? (
        <section className="bg-base py-32 sm:py-36 lg:py-40 min-h-[88svh]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader centered title={t.footprint.title} />
            <ImplementationFootprint projects={t.footprint.items} />
          </div>
        </section>
      ) : null}

      <section className="bg-canvas py-28 sm:py-32 lg:py-36 min-h-[88svh] flex items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            centered
            title={t.portfolio.title}
            description={t.portfolio.description}
          />
          <HomePortfolioProducts products={t.portfolio.items} />
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden bg-black py-28 sm:py-32 lg:py-36 min-h-[88svh] flex items-center">
        <div className="cta-orb cta-orb--a" aria-hidden />
        <div className="cta-orb cta-orb--b" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-diagonal-lines opacity-[0.12]" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/0 via-black/25 to-black/70" aria-hidden />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-4xl font-bold tracking-tight text-text sm:text-6xl">
              {t.contact.titlePart1}<span className="text-brand">{t.contact.titleBrand}</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted">
              {t.contact.description}
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="mailto:info@placeholder-staris.co.id"
                className="inline-flex items-center justify-center rounded-full bg-brand px-7 py-3.5 text-sm font-semibold tracking-wide text-[#2f2400] shadow-glow transition duration-300 hover:-translate-y-0.5 hover:bg-brand-strong"
              >
                {t.contact.btnContact}
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full border border-brand/55 bg-white/[0.02] px-7 py-3.5 text-sm font-semibold tracking-wide text-text transition duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-white/5"
              >
                {t.contact.btnProducts}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
