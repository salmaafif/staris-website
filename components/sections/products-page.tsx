import { products } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

export function ProductsPageSections() {
  const featured = products.find((item) => item.featured) ?? products[0];
  const others = products.filter((item) => item.slug !== featured.slug);

  return (
    <div className="bg-canvas pt-28">
      <section className="border-b border-white/5 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr,0.9fr] lg:px-8">
          <Reveal>
            <SectionHeader eyebrow="Product Portfolio" title="Protection and Monitoring Solutions for Critical Assets" description="This product page groups the company profile offering into a flagship monitoring solution and supporting protection systems that reinforce electrical reliability." />
            <div className="mt-8 flex gap-4">
              <Button href="/products/moncube">Explore Moncube</Button>
              <Button href="/#contact" variant="secondary">
                Request Consultation
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <article className="rounded-[1.8rem] border border-brand/20 bg-panel p-8 shadow-glow">
              <p className="text-xs uppercase tracking-[0.24em] text-brand">Featured</p>
              <h2 className="mt-4 font-display text-3xl font-bold text-text">{featured.name}</h2>
              <p className="mt-4 text-sm leading-7 text-muted">{featured.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-text/90">
                {featured.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-[0.45rem] h-1.5 w-1.5 rounded-full bg-brand" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.slug} delay={index * 0.05}>
                <article className="flex h-full flex-col rounded-[1.5rem] border border-white/10 bg-panel p-6">
                  <p className="text-xs uppercase tracking-[0.22em] text-brand">{product.category}</p>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-text">{product.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{product.description}</p>
                  <ul className="mt-5 space-y-2 text-sm text-text/90">
                    {product.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="mt-[0.45rem] h-1.5 w-1.5 rounded-full bg-brand" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <Button href={product.slug === "moncube" ? "/products/moncube" : "/#contact"} variant={product.featured ? "primary" : "secondary"}>
                      {product.slug === "moncube" ? "View Product Detail" : "Request Details"}
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {others.length ? (
            <div className="mt-16 rounded-[1.5rem] border border-white/10 bg-panelSoft p-8">
              <h3 className="font-display text-2xl font-semibold text-text">Protection Scope from the Company Profile</h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                The PDF provides an extended list of Cover Protector applications for multiple connection points, bushings, arresters, disconnecting switch, travers, isolator variants, and thermovision-ready configurations. The v1 site summarizes these under a single maintainable product family.
              </p>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
