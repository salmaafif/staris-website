import { about, aboutFocus, visionMission } from "@/lib/content";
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
          <Reveal delay={0.08}>
            <div className="mt-10 rounded-[1.8rem] border border-white/10 bg-panel p-8">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
                    Profil Singkat
                  </p>
                  <p className="mt-4 text-sm leading-8 text-muted">
                    Perusahaan hadir untuk membantu mitra menjaga keandalan sistem kelistrikan
                    melalui pendekatan proteksi, monitoring, dan implementasi yang sesuai kebutuhan
                    operasional.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
                    Kemitraan
                  </p>
                  <p className="mt-4 text-sm leading-8 text-muted">
                    Sejak tahun 2020, PT Staris Semesta Perkasa telah menjadi mitra PLN dan terus
                    mengembangkan solusi yang mendukung kesiapan lapangan serta pencegahan gangguan.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-white/5 bg-white/[0.02] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Vision & Mission"
              title="Visi dan misi perusahaan"
              description="Arah perusahaan dalam menghadirkan solusi proteksi dan monitoring yang mendukung keandalan operasional."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_1.35fr]">
            <Reveal>
              <article className="rounded-[1.8rem] border border-brand/20 bg-panel p-8 shadow-glow">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
                  Visi
                </p>
                <p className="mt-5 font-display text-2xl font-semibold leading-tight text-text">
                  {visionMission.vision}
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.08}>
              <article className="rounded-[1.8rem] border border-white/10 bg-panel p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
                  Misi
                </p>
                <div className="mt-5 space-y-4">
                  {visionMission.missions.map((mission, index) => (
                    <div
                      key={mission}
                      className="flex gap-4 rounded-[1.2rem] border border-white/8 bg-black/10 p-4"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/15 text-sm font-semibold text-brand">
                        {index + 1}
                      </span>
                      <p className="text-sm leading-7 text-muted">{mission}</p>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* <section className="pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-[1.8rem] border border-brand/20 bg-panel p-8 shadow-glow">
              <h2 className="font-display text-3xl font-bold text-text">{aboutFocus.title}</h2>
              <p className="mt-4 text-sm leading-8 text-muted">{aboutFocus.description}</p>
            </div>
          </Reveal>
        </div>
      </section> */}
    </div>
  );
}
