import Image from "next/image";
import {
  moncubeCaseStudy,
  moncubeDashboardViews,
  moncubeMaintenanceWorkflow,
  moncubeBusinessIntel,
  moncubeScadaIntegration,
  moncubePlatformFeatures,
  products,
} from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { DashboardPreview } from "@/components/visuals/dashboard-preview";
import { Moncube3DCube } from "@/components/visuals/moncube-3d-cube";
import { SensorToInsightVisual } from "@/components/visuals/sensor-to-insight";
import { AIChatVisual } from "@/components/visuals/ai-chat-visual";
import { AISuggestionsVisual } from "@/components/visuals/ai-suggestions-visual";

const moncube = products.find((item) => item.slug === "moncube");

export function MoncubePageSections() {
  if (!moncube) return null;

  return (
    <div className="bg-canvas">
      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden border-b border-white/5 pb-20 pt-14 sm:pt-16 lg:pb-28 lg:pt-20">
        <div className="absolute inset-0 bg-hero-radial opacity-90" />
        <div className="absolute inset-0 bg-diagonal-lines opacity-20" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr,0.95fr] lg:items-center lg:px-8">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.26em] text-brand">
              {moncubeCaseStudy.eyebrow}
            </p>
            <h1 className="mt-5 max-w-xl font-display text-5xl font-bold tracking-tight text-text sm:text-6xl">
              {moncubeCaseStudy.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-text">
              {moncubeCaseStudy.summary}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
              {moncubeCaseStudy.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {moncubeCaseStudy.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/#contact">Discuss Your Project</Button>
              <Button href="/products" variant="secondary">
                View All Products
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
                    src="/products/moncube/moncube-logo.png"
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

      {/* ─── OVERVIEW CARDS ─── */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {moncubeCaseStudy.overviewCards.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.06}>
                <article className="group h-full rounded-[1.4rem] border border-white/10 bg-panel p-6 transition duration-300 hover:border-brand/25 hover:bg-white/[0.04]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand/20 bg-brand/10">
                    <span className="text-lg">
                      {i === 0 ? "📡" : i === 1 ? "🧠" : i === 2 ? "🔧" : "📈"}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-text">{card.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{card.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FROM SENSOR TO INSIGHT ─── */}
      <section className="bg-base py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.48fr,0.52fr] lg:items-center">
            <Reveal>
              <SectionHeader
                eyebrow="Data Pipeline"
                title="From Sensor to Insight"
                description="Raw data from 9 sensor types is aggregated, processed by AI, and transformed into real-time dashboards and actionable alerts."
              />
              <div className="mt-8 flex items-center justify-center lg:justify-start">
                <Moncube3DCube />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <SensorToInsightVisual />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── DASHBOARD VIEWS ─── */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Monitoring Views"
              title="See Everything, Miss Nothing"
              description="Four purpose-built views — each designed for a different operator, environment, and decision speed."
              centered
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {moncubeDashboardViews.map((view, i) => (
              <Reveal key={view.title} delay={i * 0.06}>
                <article className="group h-full rounded-[1.4rem] border border-white/10 bg-panel p-6 transition duration-300 hover:border-brand/25 hover:bg-white/[0.04]">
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

          {/* Live Dashboard Preview */}
          <Reveal delay={0.15}>
            <div className="mt-10">
              <DashboardPreview />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── AI CLASSIFICATION & SUGGESTIONS ─── */}
      <section className="bg-base py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Intelligence Engine"
              title="Auto Classification & AI-Powered Suggestions"
              description="ML models calculate Health Index, Criticality Index, and Risk Index for every cubicle — automatically classifying equipment condition in real time. The AI analyzes degradation trends and historical patterns to generate prioritized maintenance recommendations."
              centered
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

      {/* ─── MAINTENANCE WORKFLOW ─── */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Operations"
              title="Streamlined Maintenance"
              description="From alarm to resolution — a complete workflow that connects field engineers with real-time intelligence."
              centered
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {moncubeMaintenanceWorkflow.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <article className="h-full rounded-[1.4rem] border border-white/10 bg-panel p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-sm">
                    {i === 0 ? "🎫" : i === 1 ? "📱" : "🔔"}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-text">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
                  <ul className="mt-4 space-y-2">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-muted">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand/60" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BUSINESS INTELLIGENCE ─── */}
      <section className="bg-base py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Business Intelligence"
              title="From Data to Decision"
              description="Translate complex sensor telemetry and maintenance history into clear financial models, risk scorecards, and executive-ready investment proposals — automatically."
              centered
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {moncubeBusinessIntel.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <article className="group h-full rounded-[1.4rem] border border-white/10 bg-panel p-6 transition duration-300 hover:border-brand/25">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-sm">
                    {i === 0 ? "💰" : "📄"}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-text">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
                  <ul className="mt-4 space-y-2">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-muted">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand/60" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SCADA INTEGRATION ─── */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="SCADA Integration"
              title="Bridge Legacy & Modern"
              description="MonCube exposes processed data to existing SCADA systems via Modbus TCP — control rooms pull real-time AI insights directly."
              centered
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {moncubeScadaIntegration.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <article className="group h-full rounded-[1.4rem] border border-white/10 bg-panel p-6 transition duration-300 hover:border-brand/25 hover:bg-white/[0.04]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-sm">
                    {i === 0 ? "🔌" : i === 1 ? "📋" : "🔗"}
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-text">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PLATFORM FEATURES ─── */}
      <section className="bg-base py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Platform"
              title="Built for Scale"
              description="Multi-tenant isolation, role-based security, and responsive design across all devices."
              centered
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {moncubePlatformFeatures.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <article className="group h-full rounded-[1.4rem] border border-white/10 bg-panel p-6 transition duration-300 hover:border-brand/25 hover:bg-white/[0.04]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-sm">
                    {i === 0 ? "🏢" : i === 1 ? "🔒" : "📲"}
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-text">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
                  <ul className="mt-4 space-y-2">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-muted">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand/60" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="bg-black py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.26em] text-brand">
              Transform Your Operations
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
              Ready to modernize your electrical asset management?
            </h2>
            <p className="mt-5 text-base leading-8 text-muted">
              With MonCube, PT Staris Semesta Perkasa successfully transformed their electrical asset management into a proactive, data-driven system that scales with future industrial demands.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button href="/#contact">Discuss Your Project</Button>
              <Button href="mailto:info@placeholder-staris.co.id" variant="secondary">
                Email Us
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
