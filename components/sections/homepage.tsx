import { about, benefits, capabilities, differentiators, hero, partnership, products, projects } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { HomeHero } from "@/components/sections/home-hero";
import { ImplementationFootprint } from "@/components/sections/implementation-footprint";
import { AboutNarrativeAnimation } from "@/components/visuals/about-narrative-animation";
import { ProductVisual } from "@/components/visuals/product-visual";
import { SolutionVisual } from "@/components/visuals/solution-visual";

export function HomepageSections() {
  return (
    <>
      <HomeHero hero={hero} />

      <section className="bg-canvas py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-[2rem] border border-white/10 bg-panel p-8 text-center shadow-panel sm:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-brand">Partnership</p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
                {partnership.title}
              </h2>
              <p className="mx-auto mt-5 max-w-3xl text-sm leading-[2.1] text-text">
                <span className="box-decoration-clone rounded-sm bg-brand/20 px-2 py-1 text-text">
                  {partnership.description}
                </span>
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button href="/#contact">Request Consultation</Button>
                <Button href="/about" variant="secondary">
                  Company Overview
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-base py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr,1.05fr] lg:items-center lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-panel p-5 shadow-panel">
              <AboutNarrativeAnimation />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <SectionHeader eyebrow="About Us" title={about.title} description={about.description} />
            <blockquote className="mt-8 border-l-2 border-brand pl-5 text-sm italic leading-7 text-text">
              {about.quote}
            </blockquote>
            <div className="mt-8 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-text">
              <span className="h-2 w-2 rounded-full bg-brand" />
              <span>
                Since <span className="text-brand">{about.metric}</span>
              </span>
              <span className="text-muted font-normal tracking-normal">{about.metricDescription}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            centered
            title="Capabilities"
            description="A company-led delivery scope: assessment, deployment, integration, and operational support for reliability work."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {capabilities.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className="h-full rounded-[1.25rem] border border-white/10 bg-panel p-6">
                  <item.icon className="h-7 w-7 text-brand" />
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
          <SectionHeader
            centered
            title="Why Partner With Staris"
            description="Differentiators designed for operational environments: field execution, protection focus, monitoring readiness, and partner-ready support."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {differentiators.map((item, index) => (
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

      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader centered title="Partner Outcomes" />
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

      <section className="bg-base py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader centered title="Implementation Footprint" />
          <ImplementationFootprint projects={projects} />
        </div>
      </section>

      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            centered
            title="Product Portfolio"
            description="A short overview of our product line. Full monitoring technology details are available on the Products pages."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {products.slice(0, 3).map((product, index) => (
              <Reveal key={product.slug} delay={index * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-panel shadow-panel transition duration-300 hover:-translate-y-1">
                  <div className="relative h-52 overflow-hidden border-b border-white/5">
                    <ProductVisual type={product.name} />
                    <div className="absolute bottom-4 left-4 rounded-full border border-brand/20 bg-black/65 px-3 py-1 text-xs uppercase tracking-[0.18em] text-brand">
                      {product.category}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl font-semibold text-text">{product.name}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted">{product.shortDescription}</p>
                    <div className="mt-6">
                      <Button href="/products" variant="secondary">
                        Explore Products
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden bg-black py-24 sm:py-28">
        <div className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-[140px]" />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-4xl font-bold tracking-tight text-text sm:text-6xl">
              Let’s strengthen reliability with <span className="text-brand">Staris</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted">
              Discuss your site priorities, plan the next deployment phase, or request a consultation for protection and monitoring readiness.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="mailto:info@placeholder-staris.co.id">Contact Us</Button>
              <Button href="/products" variant="secondary">
                View Products
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
