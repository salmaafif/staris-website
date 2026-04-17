"use client";

import Image from "next/image";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { useLanguage } from "@/components/language-provider";

export function MoncubeSpotlightSection({ product }: { product: Product }) {
  const { language } = useLanguage();

  const statLabels = (product.stats ?? []).map((stat) => {
    if (stat === "Visibilitas 24/7" && language === "en") return "24/7 Monitoring";
    if (stat === "Insight AI" && language === "en") return "AI Insight";
    if (stat === "Early Warning" && language === "en") return "Early Warning";
    return stat;
  });

  const detailBulletsId = [
    "Smart sensor multi-parameter (PD, arc, temperatur, kelembapan)",
    "Dashboard event & trend dengan notifikasi terarah",
    "Integrasi gateway untuk monitoring berkelanjutan di switchgear",
    "Dukungan DC supply dan parameter pendukung lainnya",
  ];

  const detailBulletsEn = [
    "Multi-parameter smart sensors (PD, arc, temperature, humidity)",
    "Event & trend dashboard with targeted notifications",
    "Gateway integration for continuous switchgear monitoring",
    "DC supply support and other supporting parameters",
  ];

  const detailBullets = language === "id" ? detailBulletsId : detailBulletsEn;

  return (
    <section className="border-b border-white/5 py-28 sm:py-32 lg:py-36">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <div className="max-w-xl">
              <SectionHeader
                eyebrow={product.category}
                title={product.name}
                description={product.shortDescription}
                descriptionClassName="text-text/90"
              />

              <div className="mt-10 flex flex-wrap gap-4">
                <Button href="/products/moncube">{language === "id" ? "Lihat Detail Moncube" : "View Moncube Details"}</Button>
                <Button href="/#contact" variant="secondary">
                  {language === "id" ? "Konsultasi Implementasi" : "Consult Implementation"}
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="overflow-hidden rounded-[2rem] border border-white/10 bg-panel/90 shadow-[0_0_0_1px_rgba(255,196,0,0.05),0_28px_96px_rgba(0,0,0,0.55)] ring-1 ring-brand/10 backdrop-blur-sm">
              <header className="flex items-center justify-between gap-4 border-b border-white/10 p-8 sm:p-9">
                <div className="flex items-center gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-3xl border border-brand/20 bg-black/45 p-2 shadow-panel">
                    <Image
                      src="/brands/moncube-logo-default.png"
                      alt="Logo Moncube"
                      width={56}
                      height={56}
                      className="h-full w-full object-contain drop-shadow-[0_0_22px_rgba(255,196,0,0.24)]"
                      priority
                    />
                  </span>
                  <div>
                    <h3 className="font-display text-3xl font-bold tracking-tight text-text">Moncube</h3>
                  </div>
                </div>
              </header>

              <div className="p-8 sm:p-9">
                {statLabels.length ? (
                  <div className="flex flex-wrap gap-3">
                    {statLabels.map((label) => (
                      <span
                        key={label}
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 text-[11px] font-semibold text-muted backdrop-blur-sm"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                        {label}
                      </span>
                    ))}
                  </div>
                ) : null}

                <ul className="mt-7 grid gap-3 text-sm text-text/90 sm:grid-cols-2">
                  {detailBullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-8 text-sm leading-7 text-muted">
                  {language === "id"
                    ? "Satu platform untuk membaca kondisi aset, melihat tren, dan bertindak preventif."
                    : "One platform to read asset conditions, view trends, and take preventive action."}
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
