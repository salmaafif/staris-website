"use client";

import { contactInfo } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { useLanguage } from "@/components/language-provider";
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

/* ── translations ────────────────────────────────────────────── */

const t = {
  id: {
    hero: {
      eyebrow: "Tentang Kami",
      titlePart1: "Membangun Kepercayaan Melalui ",
      titleBrand: "Kualitas Kerja",
      description: "PT Staris Semesta Perkasa adalah perusahaan engineering and construction yang menghadirkan solusi terukur di bidang konstruksi, proteksi, monitoring, dan maintenance.",
    },
    stats: [
      { value: "2022", label: "Tahun Berdiri", icon: Calendar },
      { value: "4+", label: "Lini Layanan", icon: Briefcase },
      { value: "PLN", label: "Mitra Strategis", icon: Handshake },
      { value: "K3", label: "Standar Kerja", icon: ShieldCheck },
    ],
    facts: {
      eyebrow: "Profil Perusahaan",
      title: "Profil Staris Semesta Perkasa",
      items: [
        {
          title: "Didirikan 10 Februari 2022",
          body: "Merespons peluang konstruksi dan engineering di Indonesia dengan SDM berpengalaman.",
          icon: Calendar,
        },
        {
          title: "Engineering & General Contractor",
          body: "Engineering, general contractor, supplier, dan maintenance service.",
          icon: HardHat,
        },
        {
          title: "Standar Kerja Terukur",
          body: "Perencanaan matang, pengendalian efisien, dan penerapan standar K3 yang ketat.",
          icon: ShieldCheck,
        },
        {
          title: "Legalitas & Kredibilitas",
          body: "Didukung SK Menkumham, NIB, dan dokumentasi pengujian independen.",
          icon: Briefcase,
        },
      ]
    },
    visionMission: {
      eyebrow: "Visi, Misi & Nilai",
      title: "Visi, Misi, & Nilai Perusahaan",
      items: [
        {
          label: "Vision",
          heading: "Visi",
          body: "Menjadi pemimpin pasar regional dalam penyediaan layanan rekayasa sipil dan konstruksi bangunan.",
        },
        {
          label: "Mission",
          heading: "Misi",
          body: "Menjadi perusahaan konstruksi engineering kelas dunia yang menyediakan layanan efisien, terjangkau, berkelanjutan, dan cost effective dengan tingkat kualitas terbaik.",
        },
        {
          label: "Values",
          heading: "Nilai",
          body: "Menjaga standar tertinggi dalam profesionalisme, integritas, kreativitas, dan sikap positif, serta memberikan hasil kerja yang melampaui ekspektasi melalui solusi yang tepat dan berkelanjutan.",
        },
      ]
    },
    contact: {
      eyebrow: "Hubungi Kami",
      title: "Siap mendiskusikan kebutuhan proyek Anda.",
      description: "Hubungi kami melalui email, telepon, atau kunjungi kantor kami secara langsung.",
      office: "Kantor",
      viewOnMaps: "Lihat di Maps",
      emailTitle: "Email",
      sendEmail: "Salin email",
      emailCopied: "Email disalin!",
      whatsappTitle: "WhatsApp",
      chatWhatsapp: "Chat via WhatsApp"
    }
  },
  en: {
    hero: {
      eyebrow: "About Us",
      titlePart1: "Building Trust Through ",
      titleBrand: "Quality Work",
      description: "PT Staris Semesta Perkasa is an engineering and construction company delivering measurable solutions in construction, protection, monitoring, and maintenance.",
    },
    stats: [
      { value: "2022", label: "Established", icon: Calendar },
      { value: "4+", label: "Service Lines", icon: Briefcase },
      { value: "PLN", label: "Strategic Partner", icon: Handshake },
      { value: "OHS", label: "Work Standards", icon: ShieldCheck },
    ],
    facts: {
      eyebrow: "Company Profile",
      title: "Staris Semesta Perkasa Profile",
      items: [
        {
          title: "Founded February 10, 2022",
          body: "Responding to construction and engineering opportunities in Indonesia with experienced human resources.",
          icon: Calendar,
        },
        {
          title: "Engineering & General Contractor",
          body: "Engineering, general contractor, supplier, and maintenance services.",
          icon: HardHat,
        },
        {
          title: "Measurable Work Standards",
          body: "Thorough planning, efficient control, and strict implementation of OHS standards.",
          icon: ShieldCheck,
        },
        {
          title: "Legality & Credibility",
          body: "Supported by Ministry of Law and Human Rights decree, NIB, and independent testing documentation.",
          icon: Briefcase,
        },
      ]
    },
    visionMission: {
      eyebrow: "Vision, Mission & Values",
      title: "Company Vision, Mission, & Values",
      items: [
        {
          label: "Vision",
          heading: "Vision",
          body: "To become a regional market leader in providing civil engineering and building construction services.",
        },
        {
          label: "Mission",
          heading: "Mission",
          body: "To become a world-class engineering construction company providing efficient, affordable, sustainable, and cost-effective services with the highest quality.",
        },
        {
          label: "Values",
          heading: "Values",
          body: "Maintaining the highest standards in professionalism, integrity, creativity, and positive attitude, while delivering work that exceeds expectations through precise and sustainable solutions.",
        },
      ]
    },
    contact: {
      eyebrow: "Contact Us",
      title: "Ready to discuss your project needs.",
      description: "Contact us via email, phone, or visit our office directly.",
      office: "Office",
      viewOnMaps: "View on Maps",
      emailTitle: "Email",
      sendEmail: "Copy email",
      emailCopied: "Email copied!",
      whatsappTitle: "WhatsApp",
      chatWhatsapp: "Chat via WhatsApp"
    }
  }
};

/* ── component ───────────────────────────────────────────────── */

export function AboutPageSections() {
  const { language } = useLanguage();
  const currentLang = t[language];

  return (
    <div className="bg-canvas">
      {/* ═══ HERO ═══════════════════════════════════════════════ */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(255,196,0,0.10),transparent)]" />

        <div className="mx-auto max-w-5xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-brand">
                {currentLang.hero.eyebrow}
              </p>
              <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-text sm:text-5xl lg:text-[3.5rem] lg:leading-[1.15]">
                {currentLang.hero.titlePart1}
                <span className="text-brand">{currentLang.hero.titleBrand}</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg sm:leading-8">
                {currentLang.hero.description}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {currentLang.stats.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col items-center rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-5 text-center transition-colors hover:border-brand/20 hover:bg-white/[0.05]"
                >
                  <s.icon className="mb-3 h-5 w-5 text-brand" />
                  <p className="font-display text-2xl font-bold text-text">{s.value}</p>
                  <p className="mt-1 text-[0.7rem] font-medium uppercase tracking-wider text-muted">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══ COMPANY FACTS ═════════════════════════════════════ */}
      <section className="border-b border-white/5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
                {currentLang.facts.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
                {currentLang.facts.title}
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {currentLang.facts.items.map((item, i) => (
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
      </section>
    
      {/* ═══ VISION · MISSION · VALUES ═══════════════════════════ */}
      <section className="border-b border-white/5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
                {currentLang.visionMission.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
                {currentLang.visionMission.title}
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-0 overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/[0.02] lg:grid-cols-3">
            {currentLang.visionMission.items.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.06} className="h-full">
                <article
                  className={[
                    "flex h-full flex-col p-7 sm:p-8",
                    index < currentLang.visionMission.items.length - 1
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
      <section id="contact" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
                {currentLang.contact.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
                {currentLang.contact.title}
              </h2>
              <p className="mt-5 text-base leading-8 text-muted">
                {currentLang.contact.description}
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
                  {currentLang.contact.office}
                </p>
                <p className="text-sm leading-relaxed text-text/80 group-hover:text-text">
                  {contactInfo.address}
                </p>
                <span className="mt-auto flex items-center gap-1 pt-4 text-xs font-medium text-brand opacity-0 transition-opacity group-hover:opacity-100">
                  {currentLang.contact.viewOnMaps} <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </Reveal>

            {/* Email */}
            <Reveal delay={0.05}>
              <a
                href={`mailto:${contactInfo.email}`}
                onClick={(e) => {
                  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                  if (!isMobile) {
                    e.preventDefault();
                    navigator.clipboard.writeText(contactInfo.email);
                    const target = e.currentTarget;
                    const originalText = target.querySelector('.email-action-text')?.textContent;
                    const actionText = target.querySelector('.email-action-text');
                    if (actionText && originalText) {
                      actionText.textContent = currentLang.contact.emailCopied || "Email disalin!";
                      setTimeout(() => {
                        actionText.textContent = originalText;
                      }, 2000);
                    }
                  }
                }}
                className="group flex h-full flex-col rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-all duration-300 hover:border-brand/20 hover:bg-white/[0.04]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-muted transition-colors group-hover:bg-brand/10 group-hover:text-brand">
                  <Mail className="h-[18px] w-[18px]" />
                </div>
                <p className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-muted">
                  {currentLang.contact.emailTitle}
                </p>
                <p className="text-sm leading-relaxed text-text/80 group-hover:text-text">
                  {contactInfo.email}
                </p>
                <span className="mt-auto flex items-center gap-1 pt-4 text-xs font-medium text-brand opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="email-action-text">{currentLang.contact.sendEmail}</span> <ArrowUpRight className="h-3.5 w-3.5" />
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
                  {currentLang.contact.whatsappTitle}
                </p>
                <p className="text-sm leading-relaxed text-text/80 group-hover:text-text">
                  {contactInfo.phone}
                </p>
                <span className="mt-auto flex items-center gap-1 pt-4 text-xs font-medium text-brand opacity-0 transition-opacity group-hover:opacity-100">
                  {currentLang.contact.chatWhatsapp} <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
