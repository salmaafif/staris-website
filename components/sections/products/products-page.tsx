"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CoverProtectorSection } from "@/components/sections/products/cover-protector-section";
import { MoncubeSpotlightSection } from "@/components/sections/products/moncube-spotlight";
import { PanelProtectionSection } from "@/components/sections/products/panel-protection-section";
import { ProductsHero } from "@/components/sections/products/products-hero";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { ProductVisual } from "@/components/visuals/products/product-visual";
import { useLanguage } from "@/components/language-provider";
import { translations } from "@/lib/i18n-home";
import { products as defaultProducts } from "@/lib/content";

export function ProductsPageSections() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const { language } = useLanguage();
  const reduceMotion = !!useReducedMotion();
  const currentProducts = language === "id" ? defaultProducts : translations.en.portfolio.items;

  const moncube = currentProducts.find((item) => item.slug === "moncube");
  const catalog = currentProducts.filter((item) => item.slug !== "moncube");
  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 20,
    mass: 0.28,
  });

  const videoY = useTransform(smoothProgress, [0, 1], ["-4%", "8%"]);
  const videoScale = useTransform(smoothProgress, [0, 1], [1.04, 1.16]);
  const videoOpacity = useTransform(smoothProgress, [0, 0.18, 0.62, 1], [0.22, 0.34, 0.3, 0.2]);
  const glowOpacity = useTransform(smoothProgress, [0, 0.4, 1], [0.2, 0.3, 0.18]);

  return (
    <div ref={pageRef} className="relative isolate overflow-hidden bg-black">
      <motion.div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden
        style={reduceMotion ? { opacity: 0.18 } : { opacity: videoOpacity }}
      >
        <motion.video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          style={reduceMotion ? undefined : { y: videoY, scale: videoScale }}
        >
          <source src="/models/products/products-wire.webm" type="video/webm" />
        </motion.video>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_32%,rgba(240,191,17,0.16),transparent_42%),radial-gradient(circle_at_18%_18%,rgba(255,255,255,0.08),transparent_30%)]" />
      </motion.div>

      <motion.div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden
        style={reduceMotion ? { opacity: 0.2 } : { opacity: glowOpacity }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.38),rgba(0,0,0,0.26)_24%,rgba(0,0,0,0.38)_55%,rgba(0,0,0,0.68)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(0,0,0,0.04),rgba(0,0,0,0.26)_60%,rgba(0,0,0,0.58)_100%)]" />
      </motion.div>

      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px] opacity-[0.02]" />

      <div className="relative z-10">
      <ProductsHero />
      {moncube ? <MoncubeSpotlightSection product={moncube} /> : null}

      <div id="product-list">
      {catalog.map((product, index) => {
        if (product.slug === "cover-protector-20kv") {
          return <CoverProtectorSection key={product.slug} product={product} />;
        }

        if (product.slug === "panel-protection-keypoints-rtu") {
          return <PanelProtectionSection key={product.slug} product={product} />;
        }

        const reverse = index % 2 === 0;

        return (
          <section
            key={product.slug}
            className="border-b border-white/5 py-28 sm:py-32 lg:py-36 min-h-[88svh] flex items-center"
          >
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <Reveal delay={index * 0.05}>
                <div
                  className={[
                    "grid gap-12 lg:grid-cols-2 lg:items-center",
                    reverse ? "lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1" : "",
                  ].join(" ")}
                >
                  <div className={reverse ? "lg:pl-8" : "lg:pr-8"}>
                    <SectionHeader
                      eyebrow={product.featured ? (language === "id" ? "Unggulan" : "Featured") : product.category}
                      title={product.name}
                      description={product.description}
                      descriptionClassName="text-text"
                    />
                    <div className="mt-8 flex gap-4">
                      <Button href="/#contact">
                        {language === "id" ? "Minta Detail" : "Request Details"}
                      </Button>
                    </div>
                  </div>

                  <article className="flex min-h-[28rem] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-panel/90 shadow-[0_0_0_1px_rgba(255,196,0,0.05),0_28px_96px_rgba(0,0,0,0.55)] ring-1 ring-brand/10 backdrop-blur-sm sm:h-[30rem]">
                    <div className="relative flex h-56 items-center justify-center overflow-hidden border-b border-white/10 sm:h-60">
                      <ProductVisual type={product.name} />
                    </div>
                    <div className="flex flex-1 flex-col p-8 sm:p-9">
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
            </div>
          </section>
        );
      })}
      </div>
      </div>
    </div>
  );
}
