"use client";

import { useLanguage } from "@/components/language-provider";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";
import type { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

function MoncubeMiniVisual() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_30%,rgba(240,191,17,0.16),transparent_40%),radial-gradient(circle_at_70%_48%,rgba(240,191,17,0.10),transparent_46%)] opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/25 to-black/80" />
      <div className="absolute inset-0 opacity-[0.10] [background:linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:72px_72px]" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="absolute h-44 w-44 rounded-full bg-brand/10 blur-[70px]" />
        <motion.div
          className="relative grid h-[5.75rem] w-[5.75rem] place-items-center rounded-[2.2rem] border border-brand/25 bg-black/55 p-4 shadow-[0_0_0_1px_rgba(255,196,0,0.06),0_22px_70px_rgba(0,0,0,0.55)]"
          animate={reduceMotion ? undefined : { y: [0, -8, 0], scale: [1, 1.02, 1] }}
          transition={reduceMotion ? undefined : { duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/brands/moncube-logo-default.png"
            alt="Logo Moncube"
            width={72}
            height={72}
            className="h-full w-full object-contain drop-shadow-[0_0_26px_rgba(255,196,0,0.24)]"
          />
        </motion.div>
      </div>

      {!reduceMotion ? (
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 640 260" preserveAspectRatio="none" aria-hidden>
          <path
            d="M24,192 C160,160 210,210 320,170 C420,136 480,220 616,170"
            className="protector-electric-line"
            style={{ ["--dash-duration" as string]: "8.6s" } as React.CSSProperties}
            stroke="rgba(240,191,17,0.5)"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M24,130 C160,110 240,150 320,122 C424,86 520,150 616,118"
            className="protector-electric-line"
            style={{ ["--dash-duration" as string]: "10.4s" } as React.CSSProperties}
            stroke="rgba(240,191,17,0.35)"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      ) : null}
    </div>
  );
}

function CoverProtectorMiniVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_40%,rgba(240,191,17,0.10),transparent_48%),radial-gradient(circle_at_78%_28%,rgba(240,191,17,0.08),transparent_54%)] opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/28 to-black/85" />

      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 640 260" preserveAspectRatio="none" aria-hidden>
        <path d="M32 224 H608" stroke="rgba(255,255,255,0.08)" strokeWidth="2" fill="none" />

        <path d="M88 224 L112 92 L136 224" stroke="rgba(255,255,255,0.14)" strokeWidth="2" fill="none" />
        <path d="M98 194 H126" stroke="rgba(255,255,255,0.10)" strokeWidth="2" fill="none" />
        <path d="M96 164 H128" stroke="rgba(255,255,255,0.10)" strokeWidth="2" fill="none" />
        <path d="M94 134 H130" stroke="rgba(255,255,255,0.10)" strokeWidth="2" fill="none" />
        <path d="M112 92 V72" stroke="rgba(255,255,255,0.14)" strokeWidth="2" fill="none" />
        <circle cx="112" cy="66" r="4" fill="rgba(255,255,255,0.16)" />

        <path d="M520 224 L546 114 L572 224" stroke="rgba(255,255,255,0.12)" strokeWidth="2" fill="none" />
        <path d="M532 198 H560" stroke="rgba(255,255,255,0.10)" strokeWidth="2" fill="none" />
        <path d="M530 172 H562" stroke="rgba(255,255,255,0.10)" strokeWidth="2" fill="none" />
        <path d="M528 146 H564" stroke="rgba(255,255,255,0.10)" strokeWidth="2" fill="none" />

        <path d="M112 72 C210 58 280 110 372 84 C446 62 508 78 546 128" stroke="rgba(255,255,255,0.16)" strokeWidth="2" fill="none" />
        <path d="M112 92 C210 78 280 132 372 106 C446 84 508 102 546 148" stroke="rgba(255,255,255,0.10)" strokeWidth="2" fill="none" />
        {!reduceMotion ? (
          <>
            <path
              d="M112 72 C210 58 280 110 372 84 C446 62 508 78 546 128"
              className="protector-electric-line"
              style={{ ["--dash-duration" as string]: "7.4s" } as React.CSSProperties}
              stroke="rgba(240,191,17,0.72)"
              strokeWidth="1.2"
              fill="none"
            />
            <path
              d="M112 92 C210 78 280 132 372 106 C446 84 508 102 546 148"
              className="protector-electric-line"
              style={{ ["--dash-duration" as string]: "9.2s" } as React.CSSProperties}
              stroke="rgba(240,191,17,0.52)"
              strokeWidth="1.1"
              fill="none"
            />
          </>
        ) : null}

        <g transform="translate(320 130) scale(0.82)">
          <motion.g
            animate={reduceMotion ? undefined : { y: [0, -5, 0], scale: [1, 1.03, 1] }}
            transition={reduceMotion ? undefined : { duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.circle
              r="34"
              fill="rgba(240,191,17,0.06)"
              stroke="rgba(240,191,17,0.16)"
              strokeWidth="1.5"
              animate={reduceMotion ? undefined : { opacity: [0.45, 0.85, 0.45], r: [32, 38, 32] }}
              transition={reduceMotion ? undefined : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            />
            <path
              d="M0 -30 C12 -30 22 -26 26 -22 V-4 C26 14 14 24 0 30 C-14 24 -26 14 -26 -4 V-22 C-22 -26 -12 -30 0 -30 Z"
              fill="rgba(0,0,0,0.55)"
              stroke="rgba(240,191,17,0.78)"
              strokeWidth="2.2"
            />
            <path
              d="M2 -22 L-10 2 H-2 L-6 22 L10 -4 H2 L6 -22 Z"
              fill="rgba(240,191,17,0.82)"
              stroke="rgba(240,191,17,0.28)"
              strokeWidth="1.1"
            />
          </motion.g>
        </g>
      </svg>
    </div>
  );
}

function PanelMiniVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_46%,rgba(240,191,17,0.08),transparent_56%),radial-gradient(circle_at_78%_30%,rgba(240,191,17,0.06),transparent_60%)] opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/28 to-black/85" />

      <motion.div
        className="absolute inset-0"
        animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
        transition={reduceMotion ? undefined : { duration: 6.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg className="h-full w-full" viewBox="0 0 640 260" aria-hidden>
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <rect x="156" y="28" width="328" height="204" rx="18" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
            <path d="M156 48 H484" stroke="rgba(255,255,255,0.10)" strokeWidth="2" />

            <circle cx="252" cy="60" r="6" fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
            <circle cx="320" cy="60" r="6" fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
            <circle cx="388" cy="60" r="6" fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />

            {!reduceMotion ? (
              <>
                <motion.circle
                  cx="252"
                  cy="60"
                  r="4"
                  fill="rgba(255,64,64,0.85)"
                  animate={{ opacity: [0.25, 0.9, 0.25] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.circle
                  cx="320"
                  cy="60"
                  r="4"
                  fill="rgba(240,191,17,0.92)"
                  animate={{ opacity: [0.15, 0.95, 0.15] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                />
                <motion.circle
                  cx="388"
                  cy="60"
                  r="4"
                  fill="rgba(92,224,140,0.92)"
                  animate={{ opacity: [0.2, 0.95, 0.2] }}
                  transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
                />
              </>
            ) : null}

            <rect x="240" y="92" width="160" height="98" rx="22" fill="rgba(0,0,0,0.35)" stroke="rgba(255,255,255,0.18)" strokeWidth="3" />
            <rect x="258" y="110" width="124" height="62" rx="18" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.10)" strokeWidth="2" />

          </g>
        </svg>
      </motion.div>
    </div>
  );
}

function ProductCard({
  product,
  title,
  href,
  ctaLabel,
  Visual,
}: {
  product: Product;
  title: string;
  href: string;
  ctaLabel: string;
  Visual: React.ComponentType;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-panel shadow-panel transition duration-300 hover:-translate-y-1">
      <div className="relative h-52 overflow-hidden border-b border-white/5">
        <Visual />
        <div className="absolute bottom-4 left-4 rounded-full border border-brand/20 bg-black/65 px-3 py-1 text-xs uppercase tracking-[0.18em] text-brand">
          {product.category}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="min-h-[3.25rem] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden font-display text-2xl font-semibold leading-tight text-text">
          {title}
        </h3>
        <p className="mt-3 min-h-[5.25rem] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:3] overflow-hidden text-sm leading-7 text-muted">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-6">
          <Button href={href} variant="secondary">
            {ctaLabel}
          </Button>
        </div>
      </div>
    </article>
  );
}

export function HomePortfolioProducts({ products }: { products: Product[] }) {
  const { language } = useLanguage();
  const moncube = products.find((item) => item.slug === "moncube");
  const cover = products.find((item) => item.slug === "cover-protector-20kv");
  const panel = products.find((item) => item.slug === "panel-protection-keypoints-rtu");

  const cards = [
    moncube
      ? {
          key: moncube.slug,
          product: moncube,
          title: "Moncube",
          href: "/products/moncube",
          ctaLabel: language === "id" ? "Jelajahi Moncube" : "Explore Moncube",
          Visual: MoncubeMiniVisual,
        }
      : null,
    cover
      ? {
          key: cover.slug,
          product: cover,
          title: cover.name,
          href: "/#contact",
          ctaLabel: language === "id" ? "Minta Detail" : "Request Details",
          Visual: CoverProtectorMiniVisual,
        }
      : null,
    panel
      ? {
          key: panel.slug,
          product: panel,
          title: panel.name,
          href: "/#contact",
          ctaLabel: language === "id" ? "Minta Detail" : "Request Details",
          Visual: PanelMiniVisual,
        }
      : null,
  ].filter(Boolean) as Array<{
    key: string;
    product: Product;
    title: string;
    href: string;
    ctaLabel: string;
    Visual: React.ComponentType;
  }>;

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-3">
      {cards.map(({ key, ...cardProps }, index) => (
        <Reveal key={key} delay={index * 0.08}>
          <ProductCard {...cardProps} />
        </Reveal>
      ))}
    </div>
  );
}
