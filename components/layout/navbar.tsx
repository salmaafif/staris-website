"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, ChevronDown, Menu, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { navItems } from "@/lib/content";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/language-provider";

const languageOptions = [
  { code: "id", label: "Indonesia", shortLabel: "ID", flagClassName: "bg-gradient-to-b from-[#e11d48] from-50% to-white to-50%", flagSrc: undefined },
  { code: "en", label: "English", shortLabel: "EN", flagClassName: "bg-[#1f3f8f]", flagSrc: "/brands/us-flag.svg" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);
  const languageRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/products") return pathname.startsWith("/products");
    if (href === "/about") return pathname === "/about";
    return false;
  };

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 10);
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;

      if (productsRef.current && !productsRef.current.contains(target)) {
        setProductsOpen(false);
      }

      if (languageRef.current && !languageRef.current.contains(target)) {
        setLanguageOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  useEffect(() => {
    const routes = ["/", "/about", "/products", "/products/moncube"];
    routes.forEach((route) => router.prefetch(route));
  }, [router]);

  const navLinkBaseClassName = useMemo(
    () =>
      "relative text-sm text-muted transition-all duration-300 ease-out hover:text-text hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.4)] after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-brand after:transition-[width,box-shadow] after:duration-300 after:ease-out hover:after:w-full hover:after:shadow-[0_0_8px_rgba(240,191,17,0.8)]",
    [],
  );

  const getTranslatedLabel = (label: string) => {
    if (language === "id") return label;
    switch (label) {
      case "Beranda": return "Home";
      case "Produk": return "Products";
      case "Tentang Kami": return "About Us";
      default: return label;
    }
  };

  const currentLanguage = languageOptions.find((option) => option.code === language) ?? languageOptions[0];

  const LanguageFlag = ({ flagClassName, label, flagSrc }: { flagClassName: string; label: string; flagSrc?: string }) => (
    <span
      className={cn(
        "relative h-5 w-5 overflow-hidden rounded-full border border-white/20 shadow-[0_0_10px_rgba(255,255,255,0.12)]",
        flagClassName,
      )}
      aria-label={`${label} flag`}
      role="img"
    >
      {flagSrc ? (
        <Image
          src={flagSrc}
          alt={`${label} flag`}
          fill
          className="object-cover"
        />
      ) : null}
    </span>
  );

  return (
    <header
      className={cn(
        "sticky inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,box-shadow] duration-[400ms] ease-out",
        scrolled
          ? "bg-[#06080A]/60 shadow-panel backdrop-blur-xl supports-[backdrop-filter]:bg-[#06080A]/60"
          : "bg-transparent shadow-none backdrop-blur-0",
      )}
    >
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-opacity duration-500 ease-out",
          scrolled ? "opacity-100" : "opacity-0"
        )}
      />
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-7 lg:px-8 transition-[padding] duration-[400ms] ease-out",
          scrolled ? "py-3" : "py-5",
        )}
      >
        <Link href="/" prefetch className="group flex items-center gap-3">
          <Image
            src="/logo-staris-navbar.svg"
            alt="PT Staris Semesta Perkasa logo"
            width={32}
            height={32}
            className="h-8 w-auto transition-all duration-500 ease-out group-hover:scale-105 group-hover:drop-shadow-[0_0_16px_rgba(240,191,17,0.5)]"
            priority
          />
          <span className="font-display text-lg font-bold uppercase tracking-[0.2em] text-brand transition-all duration-500 ease-out group-hover:drop-shadow-[0_0_12px_rgba(240,191,17,0.4)]">
            PT STARIS SEMESTA PERKASA
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => {
              if (item.href === "/products") {
                return (
                  <div key={item.label} ref={productsRef} className="relative">
                    <button
                      type="button"
                      className={cn(
                        navLinkBaseClassName,
                        "inline-flex items-center gap-1.5 after:-bottom-1.5",
                        isActive(item.href) || productsOpen
                          ? "text-brand font-semibold after:w-full drop-shadow-[0_0_8px_rgba(240,191,17,0.4)] after:shadow-[0_0_8px_rgba(240,191,17,0.8)]"
                          : "",
                      )}
                      onClick={() => setProductsOpen((value) => !value)}
                      aria-haspopup="menu"
                      aria-expanded={productsOpen}
                    >
                      {getTranslatedLabel(item.label)}
                      <ChevronDown
                        size={15}
                        className={cn("transition-transform duration-200", productsOpen ? "rotate-180" : "")}
                      />
                    </button>

                    {productsOpen ? (
                      <div className="absolute left-1/2 top-full mt-4 w-[390px] -translate-x-1/2 overflow-hidden rounded-[24px] border border-stroke/70 bg-[linear-gradient(165deg,rgba(240,191,17,0.12),rgba(23,23,23,0.98)_28%,rgba(13,13,13,0.98)_100%)] text-text shadow-panel backdrop-blur-xl">
                        <div className="relative px-6 pb-4 pt-5">
                          <div className="absolute right-4 top-4 h-16 w-16 rounded-full bg-brand/25 blur-2xl" />
                          <p className="relative text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-brand-soft/90">
                            {language === "id" ? "Produk Kami" : "Our Products"}
                          </p>
                          <Link
                            href="/products"
                            prefetch
                            className="group relative mt-2 flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition-all duration-300 hover:border-brand/45 hover:bg-brand/10"
                            onClick={() => setProductsOpen(false)}
                          >
                            <span>
                              <span className="block text-base font-bold text-text">
                                {language === "id" ? "Semua Produk" : "All Products"}
                              </span>
                              <span className="mt-1 block text-sm font-medium text-[#ddd4bc]">
                                {language === "id" ? "Jelajahi rangkaian solusi" : "Explore our product suite"}
                              </span>
                            </span>
                            <span className="mt-0.5 text-xl font-semibold leading-none text-brand transition-transform group-hover:translate-x-1">
                              -&gt;
                            </span>
                          </Link>
                        </div>

                        <div className="h-px bg-gradient-to-r from-transparent via-brand/45 to-transparent" />

                        <div className="px-5 py-3">
                          <Link
                            href="/products/moncube"
                            prefetch
                            className="group relative flex items-center gap-4 rounded-2xl border border-white/10 bg-black/25 px-3 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-brand/10"
                            onClick={() => setProductsOpen(false)}
                          >
                            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-brand/35 bg-black/45 shadow-[inset_0_0_18px_rgba(240,191,17,0.08)]">
                              <Image
                                src="/brands/moncube-logo-default.svg"
                                alt="Moncube logo"
                                width={34}
                                height={34}
                                className="h-8 w-8 object-contain"
                              />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-base font-bold text-text">Moncube</span>
                              <span className="mt-0.5 block text-sm font-medium text-[#ddd4bc]">
                                AI-Powered Monitoring
                              </span>
                            </span>
                            <span className="ml-auto rounded-full border border-brand/35 bg-brand/10 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-brand-soft">
                              {language === "id" ? "Unggulan" : "Featured"}
                            </span>
                          </Link>
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  prefetch
                  className={cn(
                    navLinkBaseClassName,
                    isActive(item.href)
                      ? "text-brand font-semibold after:w-full drop-shadow-[0_0_8px_rgba(240,191,17,0.4)] after:shadow-[0_0_8px_rgba(240,191,17,0.8)]"
                      : "",
                  )}
                >
                  {getTranslatedLabel(item.label)}
                </Link>
              );
            })}
          </nav>

          <div ref={languageRef} className="relative">
            <button
              type="button"
              onClick={() => setLanguageOpen((value) => !value)}
              className="group flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.15em] text-muted transition-all duration-300 hover:border-brand/40 hover:bg-brand/5 hover:text-text hover:shadow-[0_0_12px_rgba(240,191,17,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              aria-label="Select language"
              aria-haspopup="menu"
              aria-expanded={languageOpen}
            >
              <LanguageFlag flagClassName={currentLanguage.flagClassName} label={currentLanguage.label} flagSrc={currentLanguage.flagSrc} />
              <span className="text-brand drop-shadow-[0_0_8px_rgba(240,191,17,0.45)]">{currentLanguage.shortLabel}</span>
              <ChevronDown
                size={13}
                className={cn("transition-transform duration-200", languageOpen ? "rotate-180" : "")}
              />
            </button>

            {languageOpen ? (
              <div className="absolute right-0 top-full mt-3 w-44 overflow-hidden rounded-2xl border border-white/10 bg-[#080b0f]/95 p-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-xl">
                {languageOptions.map((option) => (
                  <button
                    key={option.code}
                    type="button"
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-muted transition-colors hover:bg-white/[0.06] hover:text-text",
                      language === option.code ? "bg-brand/10 text-text" : "",
                    )}
                    onClick={() => {
                      setLanguage(option.code);
                      setLanguageOpen(false);
                    }}
                  >
                    <LanguageFlag flagClassName={option.flagClassName} label={option.label} flagSrc={option.flagSrc} />
                    <span className="flex-1">{option.label}</span>
                    {language === option.code ? <Check size={15} className="text-brand" /> : null}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-stroke p-2 text-text outline-none transition-[transform,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-brand/40 hover:bg-white/[0.04] active:translate-y-0 focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transform-none motion-reduce:transition-none lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Buka/Tutup menu"
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-white/10 bg-black/90 px-4 py-4 lg:hidden backdrop-blur-xl">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => {
              if (item.href === "/products") {
                return (
                  <div key={item.label} className="flex flex-col gap-3">
                    <button
                      type="button"
                      className={cn(
                        navLinkBaseClassName,
                        "flex w-full items-center justify-between text-left after:hidden",
                        isActive(item.href) ? "text-brand font-semibold" : "",
                      )}
                      onClick={() => setProductsOpen((value) => !value)}
                      aria-expanded={productsOpen}
                    >
                      {getTranslatedLabel(item.label)}
                      <ChevronDown
                        size={16}
                        className={cn("transition-transform duration-200", productsOpen ? "rotate-180" : "")}
                      />
                    </button>
                    {productsOpen ? (
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-2">
                        <Link
                          href="/products/moncube"
                          prefetch
                          className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm font-semibold text-text transition-colors hover:bg-white/[0.06]"
                          onClick={() => {
                            setOpen(false);
                            setProductsOpen(false);
                          }}
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white">
                            <Image
                              src="/brands/moncube-logo-default.svg"
                              alt="Moncube logo"
                              width={26}
                              height={26}
                              className="h-6 w-6 object-contain"
                            />
                          </span>
                          <span>
                            <span className="block">Moncube</span>
                            <span className="block text-xs font-medium text-muted">AI-Powered Monitoring</span>
                          </span>
                        </Link>
                      </div>
                    ) : null}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  prefetch
                  className={cn(
                    navLinkBaseClassName,
                    isActive(item.href)
                      ? "text-brand font-semibold after:w-full drop-shadow-[0_0_8px_rgba(240,191,17,0.4)] after:shadow-[0_0_8px_rgba(240,191,17,0.8)]"
                      : "",
                  )}
                  onClick={() => setOpen(false)}
                >
                  {getTranslatedLabel(item.label)}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
