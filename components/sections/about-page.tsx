import { about, companyDetails, companyOverview, visionMission } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import {
  ArrowUpRight,
  Briefcase,
  Calendar,
  HardHat,
  Handshake,
  MapPin,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { SectionHeader } from "../ui/section-header";

/* ── static data ─────────────────────────────────────────────── */

const stats = [
  { value: "2022", label: "Tahun Berdiri", icon: Calendar },
  { value: "4+", label: "Lini Layanan", icon: Briefcase },
  { value: "PLN", label: "Mitra Strategis", icon: Handshake },
  { value: "K3", label: "Standar Kerja", icon: ShieldCheck },
];

const companyFacts = [
  {
    title: "Didirikan 10 Februari 2022",
    body: "Berdiri sebagai respons terhadap kebutuhan engineering dan konstruksi yang terus berkembang di Indonesia, didukung oleh SDM yang berpengalaman di bidangnya.",
    icon: Calendar,
  },
  {
    title: "Engineering & General Contractor",
    body: "Bergerak di bidang engineering, general contractor, supplier, dan maintenance service — dengan orientasi pada kualitas layanan dan kepuasan klien.",
    icon: HardHat,
  },
  {
    title: "Standar Kerja Terukur",
    body: "Setiap proyek dijalankan dengan perencanaan yang matang, pengendalian yang efisien, serta penerapan standar K3 dan lingkungan kerja yang ketat.",
    icon: ShieldCheck,
  },
  {
    title: "Legalitas & Kredibilitas",
    body: "Didukung SK Menkumham, NIB, surat domisili, serta dokumentasi pengujian independen sebagai landasan kepercayaan klien.",
    icon: Briefcase,
  },
];

/* ── component ───────────────────────────────────────────────── */

export function AboutPageSections() {
  return (
    <div className="bg-canvas">
      <section className="border-b border-white/5 pb-20 pt-14 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader eyebrow="About PT Staris Semesta Perkasa" title={about.title} description={about.description} centered />
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {companyDetails.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.05}>
                <article className="h-full rounded-[1.4rem] border border-white/10 bg-panel p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand">
                    {item.label}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-text">
                    {item.value}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Company Overview"
              title="Informasi umum perusahaan"
              description="Ringkasan profil umum PT Staris Semesta Perkasa berdasarkan company profile yang Anda lampirkan."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {companyOverview.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className="h-full rounded-[1.5rem] border border-white/10 bg-panel p-7">
                  <h3 className="font-display text-2xl font-semibold text-text">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-8 text-muted">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-white/[0.02] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Vision & Mission"
              title={visionMission.title}
              description={visionMission.description}
            />
          </Reveal>

          <div className="mt-10 grid auto-rows-fr gap-6 lg:grid-cols-3">
            {visionMission.items.map((item, index) => (
              <Reveal key={item.key} delay={index * 0.08} className="h-full">
                <article className="relative flex h-full flex-col overflow-hidden rounded-[1.8rem] border border-white/10 bg-panel p-8 shadow-glow">
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand via-brand-soft to-transparent" />
                  <div>
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-brand">
                      {item.label}
                    </p>
                    <h3 className="mt-3 font-display text-3xl font-bold text-text">
                      {item.heading}
                    </h3>
                  </div>

                  <p className="mt-8 text-base leading-8 text-muted">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
