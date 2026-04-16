import Image from "next/image";
import { about, benefits, hero, moncubeHighlight, partnership, products, projects, solutions, technology } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { AmbientLines } from "@/components/visuals/ambient-lines";
import { CubicleCableAnimation } from "@/components/visuals/cubicle-cable-animation";
import { DashboardPreview } from "@/components/visuals/dashboard-preview";
import { ProductVisual } from "@/components/visuals/product-visual";
import { SolutionVisual } from "@/components/visuals/solution-visual";

export function HomepageSections() {
  return (
    <>
      <section id="home" className="relative overflow-hidden border-b border-white/5 bg-canvas pt-28">
        <AmbientLines />
        <div className="mx-auto grid max-w-7xl gap-16 px-4 pb-20 pt-8 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pb-28 lg:pt-14">
          <Reveal className="relative z-10">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.22em] text-brand">
              <span className="h-2 w-2 rounded-full bg-brand animate-pulseGlow" />
              {hero.eyebrow}
            </div>
            <h1 className="mt-6 max-w-xl font-display text-5xl font-bold leading-[0.92] tracking-tight text-text sm:text-6xl lg:text-7xl">
              {hero.title}
              <span className="mt-2 block text-brand">{hero.accent}</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-[2.1] text-text sm:text-lg">
              <span className="box-decoration-clone rounded-sm bg-brand/20 px-2 py-1 text-text">
                {hero.description}
              </span>
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/products">Explore Products</Button>
              <Button href="/#contact" variant="secondary">
                Contact Us
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative z-10">
            <CubicleCableAnimation />
          </Reveal>
        </div>
      </section>

      <section className="bg-base py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr,1.05fr] lg:items-center lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-panel p-5 shadow-panel">
              <div className="aspect-[1.18/0.82] rounded-[1.4rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(255,196,0,0.18),transparent_28%),linear-gradient(145deg,#12313d_0%,#0c1116_65%)] p-5">
                <div className="grid h-full grid-cols-4 gap-3">
                  {Array.from({ length: 12 }).map((_, index) => (
                    <div key={index} className="rounded-xl border border-cyan-400/15 bg-cyan-300/5" />
                  ))}
                </div>
              </div>
              <div className="absolute bottom-5 left-5 rounded-2xl border border-white/10 bg-black/85 p-5 shadow-glow">
                <p className="font-display text-4xl font-bold text-brand">{about.metric}</p>
                <p className="mt-2 max-w-[12rem] text-xs leading-6 text-muted">
                  {about.metricDescription}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <SectionHeader eyebrow="About Us" title={about.title} description={about.description} />
            <blockquote className="mt-8 border-l-2 border-brand pl-5 text-sm italic leading-7 text-text">
              {about.quote}
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader centered title="Why Staris?" description="A focused solution stack built around asset protection, real-time monitoring, operational reliability, and field implementation experience." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {solutions.map((item, index) => (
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

      <section className="bg-base py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader centered title="Core Solutions" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.slug} delay={index * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-panel shadow-panel transition duration-300 hover:-translate-y-1">
                  <div className="relative h-56 overflow-hidden border-b border-white/5">
                    <ProductVisual type={product.name} />
                    <div className="absolute bottom-4 left-4 rounded-full border border-brand/20 bg-black/65 px-3 py-1 text-xs uppercase tracking-[0.18em] text-brand">
                      {product.category}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl font-semibold text-text">{product.name}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted">{product.shortDescription}</p>
                    <ul className="mt-5 space-y-2 text-sm text-text">
                      {product.bullets.slice(0, 3).map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <span className="mt-[0.4rem] h-1.5 w-1.5 rounded-full bg-brand" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <Button href="/products">
                        View Products
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr,0.95fr] lg:items-center lg:px-8">
          <Reveal>
            <SectionHeader eyebrow="Flagship Product" title={moncubeHighlight.title} description={moncubeHighlight.description} />
            <ul className="mt-8 space-y-3">
              {moncubeHighlight.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm leading-7 text-muted">
                  <span className="mt-[0.7rem] h-1.5 w-1.5 rounded-full bg-brand" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/products">See Product Line</Button>
              <Button href="/#contact" variant="secondary">
                Contact Us
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <DashboardPreview />
          </Reveal>
        </div>
      </section>

      <section className="bg-base py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader centered title="Monitoring Technology" description="The monitoring stack is adapted from the Moncube sections of the company profile and grouped into a clear, easy-to-update feature grid." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {technology.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <article className="h-full rounded-[1.2rem] border border-white/10 bg-panelSoft p-5 transition duration-300 hover:border-brand/25 hover:bg-white/[0.04]">
                  <item.icon className="h-6 w-6 text-brand" />
                  <h3 className="mt-4 text-base font-semibold text-text">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader centered title="Implementation Footprint" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={`${project.location}-${project.name}`} delay={index * 0.06}>
                <article className="group overflow-hidden rounded-[1.5rem] border border-white/10 bg-panel">
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={`${project.name} implementation`}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold text-text">{project.name}</h3>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-base py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader centered title="Strategic Value for Partners" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {benefits.map((benefit, index) => (
              <Reveal key={benefit.title} delay={index * 0.05}>
                <article className="h-full rounded-[1.2rem] border border-white/10 bg-panel p-6">
                  <benefit.icon className="h-6 w-6 text-brand" />
                  <h3 className="mt-4 text-lg font-semibold text-text">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{benefit.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-[2rem] border border-white/10 bg-panel p-8 text-center shadow-panel sm:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-brand">Partnership</p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">{partnership.title}</h2>
              <p className="mx-auto mt-5 max-w-3xl text-sm leading-[2.1]">
                <span className="box-decoration-clone rounded-sm bg-brand/20 px-2 py-1 text-text">
                  {partnership.description}
                </span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden bg-black py-24 sm:py-28">
        <div className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-[140px]" />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-4xl font-bold tracking-tight text-text sm:text-6xl">
              Build Operational Reliability with <span className="text-brand">Staris</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted">
              Request a demonstration, discuss your asset-protection priorities, or prepare the next phase of monitoring deployment.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="mailto:info@placeholder-staris.co.id">Request Demo</Button>
              <Button href="/about" variant="secondary">
                Company Overview
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
