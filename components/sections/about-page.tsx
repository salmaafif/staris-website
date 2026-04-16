import { about, partnership, products } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

export function AboutPageSections() {
  return (
    <div className="bg-canvas pt-28">
      <section className="border-b border-white/5 py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader eyebrow="About PT Staris Semesta Perkasa" title={about.title} description={about.description} centered />
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            {
              title: "Company Focus",
              body: "Improving operational reliability through protection and monitoring solutions for electrical infrastructure.",
            },
            {
              title: "Partnership Basis",
              body: "The company profile states a PLN partnership presence since 2020, forming a key trust signal in the corporate narrative.",
            },
            {
              title: "Solution Domains",
              body: `The current site structure centers on ${products.length} public-facing solution families, led by Moncube as the flagship platform.`,
            },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <article className="rounded-[1.4rem] border border-white/10 bg-panel p-6">
                <h2 className="font-display text-2xl font-semibold text-text">{item.title}</h2>
                <p className="mt-4 text-sm leading-7 text-muted">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-[1.8rem] border border-brand/20 bg-panel p-8 shadow-glow">
              <h2 className="font-display text-3xl font-bold text-text">{partnership.title}</h2>
              <p className="mt-4 text-sm leading-8 text-muted">{partnership.description}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
