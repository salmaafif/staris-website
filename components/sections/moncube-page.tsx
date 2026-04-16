import { moncubeCapabilities, moncubeTimeline, products } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { DashboardPreview } from "@/components/visuals/dashboard-preview";

const moncube = products.find((item) => item.slug === "moncube");

export function MoncubePageSections() {
  if (!moncube) return null;

  return (
    <div className="bg-canvas pt-28">
      <section className="relative overflow-hidden border-b border-white/5 py-20">
        <div className="absolute inset-0 bg-hero-radial opacity-90" />
        <div className="absolute inset-0 bg-diagonal-lines opacity-20" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.02fr,0.98fr] lg:px-8">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.26em] text-brand">Flagship Product</p>
            <h1 className="mt-5 max-w-xl font-display text-5xl font-bold tracking-tight text-text sm:text-6xl">
              {moncube.name}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted">{moncube.description}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/#contact">Request Demo</Button>
              <Button href="/products" variant="secondary">
                Back to Products
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative mx-auto aspect-square w-full max-w-xl">
              <div className="absolute inset-[12%] rounded-[2rem] border border-brand/15" />
              <div className="absolute inset-[22%] rounded-[1.8rem] border border-brand/30 animate-spinSlow" />
              <div className="absolute inset-[29%] rounded-[1.8rem] border border-white/10 bg-black/45 backdrop-blur-md" />
              <div className="absolute inset-[35%] rounded-[1.5rem] border border-brand/20 bg-gradient-to-br from-brand/20 to-white/[0.02] shadow-glow" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Key Monitoring Capabilities" description="Adapted directly from the Moncube monitoring matrix in the company profile." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {moncubeCapabilities.map((capability, index) => (
              <Reveal key={capability} delay={index * 0.04}>
                <div className="rounded-[1.2rem] border border-white/10 bg-panel p-5 text-sm text-text/90">
                  {capability}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-base py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title="How Moncube Works" description="A simplified flow mapped from the PDF: sensors capture field condition, communication devices relay it, dashboards visualize it, and alerts support preventive response." />
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {moncubeTimeline.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.05}>
                <article className="rounded-[1.25rem] border border-white/10 bg-panel p-6">
                  <div className="text-xs uppercase tracking-[0.24em] text-brand">Step {index + 1}</div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-text">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr,1fr] lg:px-8">
          <Reveal>
            <SectionHeader title="Dashboard Preview" description="The PDF shows multiple dashboard and interface views across switchgear detail, temperature, humidity, partial discharge, arc flash, and IR camera interfaces. This v1 implementation keeps a premium placeholder area ready for replacement." />
            <ul className="mt-8 space-y-3 text-sm leading-7 text-muted">
              {moncube.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <span className="mt-[0.7rem] h-1.5 w-1.5 rounded-full bg-brand" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <DashboardPreview />
          </Reveal>
        </div>
      </section>

      <section className="bg-black py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
              Deploy early warning visibility before failures escalate
            </h2>
            <p className="mt-5 text-base leading-8 text-muted">
              Use Moncube to move from reactive inspection toward visible, data-backed monitoring across the switchgear environment.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/#contact">Request Demo</Button>
              <Button href="mailto:info@placeholder-staris.co.id" variant="secondary">
                Contact Sales
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
