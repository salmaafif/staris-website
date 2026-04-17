import { moncubeCapabilities, moncubeChallenges, moncubeImpacts, moncubeTimeline, products, technology } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { DashboardPreview } from "@/components/visuals/dashboard-preview";

const moncube = products.find((item) => item.slug === "moncube");

export function MoncubePageSections() {
  if (!moncube) return null;

  return (
    <div className="bg-canvas pt-28">
      <section className="relative overflow-hidden border-b border-white/5 py-28 sm:py-32 lg:py-36 min-h-[88svh] flex items-center">
        <div className="absolute inset-0 bg-hero-radial opacity-90" />
        <div className="absolute inset-0 bg-diagonal-lines opacity-20" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.02fr,0.98fr] lg:px-8">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.26em] text-brand">Produk Monitoring Unggulan</p>
            <h1 className="mt-5 max-w-xl font-display text-5xl font-bold tracking-tight text-text sm:text-6xl">
              {moncube.name}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted">{moncube.description}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/#contact">Minta Konsultasi</Button>
              <Button href="/products" variant="secondary">Lihat Produk Lainnya</Button>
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

      <section className="py-28 sm:py-32 lg:py-36 min-h-[88svh] flex items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Latar Belakang & Tantangan"
            description="Dalam operasional switchgear, indikasi gangguan dapat muncul cepat dan sulit ditangkap hanya dengan inspeksi berkala."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {moncubeChallenges.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="h-full rounded-[1.2rem] border border-white/10 bg-panel p-6">
                  <item.icon className="h-6 w-6 text-brand" />
                  <h3 className="mt-4 text-lg font-semibold text-text">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-base py-28 sm:py-32 lg:py-36 min-h-[88svh] flex items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.1fr,0.9fr] lg:items-start">
            <Reveal>
              <SectionHeader
                eyebrow="Solusi"
                title="Monitoring early warning yang siap operasional"
                description="Moncube menggabungkan pengambilan data multi-parameter, visibilitas dashboard, dan sinyal early warning untuk membantu tindakan preventif yang lebih cepat."
              />
              <ul className="mt-8 space-y-3 text-sm leading-7 text-muted">
                {moncube.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-[0.7rem] h-1.5 w-1.5 rounded-full bg-brand" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/#contact">Diskusikan Kebutuhan Anda</Button>
                <Button href="/products" variant="secondary">Kembali ke Produk</Button>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-[1.6rem] border border-brand/20 bg-panel p-8 shadow-glow">
                <p className="text-xs uppercase tracking-[0.24em] text-brand">Dampak untuk Mitra</p>
                <div className="mt-6 space-y-5">
                  {moncubeImpacts.map((impact) => (
                    <div key={impact.title} className="rounded-[1.1rem] border border-white/10 bg-black/25 p-5">
                      <div className="flex items-start gap-3">
                        <impact.icon className="mt-0.5 h-5 w-5 text-brand" />
                        <div>
                          <p className="text-sm font-semibold text-text">{impact.title}</p>
                          <p className="mt-2 text-sm leading-7 text-muted">{impact.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-28 sm:py-32 lg:py-36 min-h-[88svh] flex items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Kapabilitas Utama"
            description="Rangkuman kapabilitas monitoring yang mendukung early warning pada lingkungan switchgear."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {moncubeCapabilities.map((capability, index) => (
              <Reveal key={capability} delay={index * 0.04}>
                <div className="rounded-[1.2rem] border border-white/10 bg-panel p-5 text-sm text-text">
                  {capability}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-base py-28 sm:py-32 lg:py-36 min-h-[88svh] flex items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Teknologi Monitoring"
            description="Parameter monitoring yang dirancang untuk menangkap indikasi risiko pada aset secara lebih dini."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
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

      <section className="py-28 sm:py-32 lg:py-36 min-h-[88svh] flex items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Cara Kerja Moncube"
            description="Alur ringkas: sensor mengambil kondisi, perangkat komunikasi meneruskan data, dashboard memvisualisasikan, dan alert mendukung respons preventif."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {moncubeTimeline.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.05}>
                <article className="rounded-[1.25rem] border border-white/10 bg-panel p-6">
                  <div className="text-xs uppercase tracking-[0.24em] text-brand">Tahap {index + 1}</div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-text">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 sm:py-32 lg:py-36 min-h-[88svh] flex items-center">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr,1fr] lg:px-8">
          <Reveal>
            <SectionHeader
              title="Pratinjau Dashboard"
              description="Contoh tampilan dashboard untuk detail switchgear, temperatur, kelembapan, partial discharge, arc flash, dan antarmuka thermal/IR."
            />
            <p className="mt-8 text-sm leading-7 text-muted">
              Implementasi v1 ini mempertahankan area visual premium sebagai placeholder yang siap diganti dengan tampilan dashboard sebenarnya.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <DashboardPreview />
          </Reveal>
        </div>
      </section>

      <section className="bg-black py-28 sm:py-32 lg:py-36 min-h-[88svh] flex items-center">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
              Tingkatkan visibilitas early warning sebelum gangguan berkembang
            </h2>
            <p className="mt-5 text-base leading-8 text-muted">
              Gunakan Moncube untuk beralih dari inspeksi reaktif ke monitoring yang lebih terlihat, terukur, dan berbasis data pada lingkungan switchgear.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/#contact">Minta Konsultasi</Button>
              <Button href="mailto:info@placeholder-staris.co.id" variant="secondary">Email Kami</Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
