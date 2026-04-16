import { products } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { ProductVisual } from "@/components/visuals/product-visual";

export function ProductsPageSections() {
  const featured = products.find((item) => item.featured) ?? products[0];
  const others = products.filter((item) => item.slug !== featured.slug);
  const orderedProducts = [featured, ...others];

  return (
    <div className="bg-canvas pt-28">
      <section className="border-b border-white/5 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr,0.9fr] lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Product Portfolio"
              title="Protection and Monitoring Solutions for Critical Assets"
              description="This product page groups the company profile offering into a flagship monitoring solution and supporting protection systems that reinforce electrical reliability."
              descriptionClassName="text-text"
            />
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
              <p className="mt-4 text-sm leading-7 text-text">{featured.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-text">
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
          <div className="space-y-24 lg:space-y-32">
            {others.map((product, index) => {
              const reverse = index % 2 === 0;

              return (
                <Reveal key={product.slug} delay={index * 0.05}>
                  <div
                    className={[
                      "grid gap-12 lg:grid-cols-2 lg:items-center",
                      reverse ? "lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1" : "",
                    ].join(" ")}
                  >
                    <div className={reverse ? "lg:pl-8" : "lg:pr-8"}>
                      <SectionHeader
                        eyebrow={product.featured ? "Featured" : product.category}
                        title={product.name}
                        description={product.description}
                        descriptionClassName="text-text"
                      />
                      <div className="mt-8 flex gap-4">
                        <Button href={product.slug === "moncube" ? "/products/moncube" : "/#contact"}>
                          {product.slug === "moncube" ? "View Product" : "Request Details"}
                        </Button>
                      </div>
                    </div>

                    <article className="w-full overflow-hidden rounded-[1.8rem] border border-brand/20 bg-panel shadow-glow">
                      <div className="relative h-48 overflow-hidden border-b border-white/10 sm:h-[13.5rem]">
                        <ProductVisual type={product.name} />
                      </div>
                      <div className="p-6 sm:px-8 sm:py-6">
                        <ul className="space-y-3 text-sm text-text">
                          {product.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-3">
                              <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                              <span className="leading-relaxed">{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {others.length ? (
            <div className="mt-16 rounded-[1.5rem] border border-white/10 bg-panelSoft p-8">
              <h3 className="font-display text-2xl font-semibold text-text">Protection Scope from the Company Profile</h3>
              <p className="mt-3 text-sm leading-8 text-text">
                Provides an extended list of Cover Protector applications for multiple connection points, bushings, arresters, disconnecting switch, travers, isolator variants, and thermovision-ready configurations. The site summarizes these under a single maintainable product family.
              </p>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
