"use client";

import { contactInfo, visionMission } from "@/lib/content";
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

      {/* ═══ HERO ═══════════════════════════════════════════════ */}
      <section className="relative overflow-hidden border-b border-white/5">
        {/* ambient glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(255,196,0,0.10),transparent)]" />

        <div className="mx-auto max-w-5xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-brand">
                Tentang Kami
              </p>
              <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-text sm:text-5xl lg:text-[3.5rem] lg:leading-[1.15]">
                Membangun Kepercayaan Melalui{" "}
                <span className="text-brand">Kualitas Kerja</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg sm:leading-8">
                PT Staris Semesta Perkasa adalah perusahaan engineering and construction
                yang menghadirkan solusi terukur di bidang konstruksi, proteksi, monitoring,
                dan maintenance — didukung pengalaman kemitraan bersama PLN sejak 2020.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══ COMPANY FACTS ═════════════════════════════════════ */}
      <section className="border-b border-white/5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-start lg:gap-16">
            {/* Left text */}
            <Reveal>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
                  Profil Perusahaan
                </p>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
                  Engineering yang presisi, eksekusi yang dapat diandalkan.
                </h2>
                <p className="mt-5 text-base leading-8 text-muted">
                  Empat aspek utama yang membentuk identitas dan komitmen kerja perusahaan.
                </p>
              </div>
            </Reveal>

            {/* Right grid */}
            <div className="grid gap-4 sm:grid-cols-2">
              {companyFacts.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.05} className="h-full">
                  <article className="group flex h-full flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-colors duration-300 hover:border-brand/20 hover:bg-white/[0.04]">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-muted transition-colors group-hover:bg-brand/10 group-hover:text-brand">
                      <item.icon className="h-[18px] w-[18px]" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-text">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ VISION · MISSION · VALUES ═══════════════════════════ */}
      <section className="border-b border-white/5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
                Visi, Misi &amp; Nilai
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
                Landasan yang mengarahkan setiap keputusan dan standar kerja kami.
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-0 overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/[0.02] lg:grid-cols-3">
            {visionMission.items.map((item, index) => (
              <Reveal key={item.key} delay={index * 0.06} className="h-full">
                <article
                  className={[
                    "flex h-full flex-col p-7 sm:p-8",
                    index < visionMission.items.length - 1
                      ? "border-b border-white/8 lg:border-b-0 lg:border-r"
                      : "",
                  ].join(" ")}
                >
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-brand">
                    {item.label}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold text-text">
                    {item.heading}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-muted">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CONTACT ════════════════════════════════════════════ */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
                Hubungi Kami
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
                Siap mendiskusikan kebutuhan proyek Anda.
              </h2>
              <p className="mt-5 text-base leading-8 text-muted">
                Hubungi kami melalui email, telepon, atau kunjungi kantor kami secara langsung.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {/* Address */}
            <Reveal delay={0}>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactInfo.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-all duration-300 hover:border-brand/20 hover:bg-white/[0.04]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-muted transition-colors group-hover:bg-brand/10 group-hover:text-brand">
                  <MapPin className="h-[18px] w-[18px]" />
                </div>
                <p className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-muted">
                  Kantor
                </p>
                <p className="text-sm leading-relaxed text-text/80 group-hover:text-text">
                  {contactInfo.address}
                </p>
                <span className="mt-auto flex items-center gap-1 pt-4 text-xs font-medium text-brand opacity-0 transition-opacity group-hover:opacity-100">
                  Lihat di Maps <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </Reveal>

            {/* Email */}
            <Reveal delay={0.05}>
              <a
                href={`mailto:${contactInfo.email}`}
                className="group flex h-full flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-all duration-300 hover:border-brand/20 hover:bg-white/[0.04]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-muted transition-colors group-hover:bg-brand/10 group-hover:text-brand">
                  <Mail className="h-[18px] w-[18px]" />
                </div>
                <p className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-muted">
                  Email
                </p>
                <p className="text-sm leading-relaxed text-text/80 group-hover:text-text">
                  {contactInfo.email}
                </p>
                <span className="mt-auto flex items-center gap-1 pt-4 text-xs font-medium text-brand opacity-0 transition-opacity group-hover:opacity-100">
                  Kirim email <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </Reveal>

            {/* Phone */}
            <Reveal delay={0.1}>
              <a
                href="https://wa.me/6281217382016"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-all duration-300 hover:border-brand/20 hover:bg-white/[0.04]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-muted transition-colors group-hover:bg-brand/10 group-hover:text-brand">
                  <Phone className="h-[18px] w-[18px]" />
                </div>
                <p className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-muted">
                  WhatsApp
                </p>
                <p className="text-sm leading-relaxed text-text/80 group-hover:text-text">
                  {contactInfo.phone}
                </p>
                <span className="mt-auto flex items-center gap-1 pt-4 text-xs font-medium text-brand opacity-0 transition-opacity group-hover:opacity-100">
                  Chat via WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}