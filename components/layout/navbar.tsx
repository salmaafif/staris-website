"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { navItems } from "@/lib/content";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/language-provider";

export function Navbar() {
  const pathname = usePathname();
  const { language, toggleLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
        <Link href="/" className="group flex items-center gap-3">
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
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  navLinkBaseClassName,
                  isActive(item.href)
                    ? "text-brand font-semibold after:w-full drop-shadow-[0_0_8px_rgba(240,191,17,0.4)] after:shadow-[0_0_8px_rgba(240,191,17,0.8)]"
                    : "",
                )}
              >
                {getTranslatedLabel(item.label)}
              </Link>
            ))}
          </nav>

          {/* Language Toggle */}
          <button
            type="button"
            onClick={toggleLanguage}
            className="group flex items-center justify-center rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.15em] text-muted transition-all duration-300 hover:border-brand/40 hover:bg-brand/5 hover:text-text hover:shadow-[0_0_12px_rgba(240,191,17,0.15)] focus-visible:outline-none"
            aria-label="Toggle language"
          >
            <span className={cn("transition-colors duration-300", language === "id" ? "text-brand drop-shadow-[0_0_8px_rgba(240,191,17,0.6)]" : "group-hover:text-white/80")}>
              ID
            </span>
            <span className="mx-2 text-white/10 font-light">|</span>
            <span className={cn("transition-colors duration-300", language === "en" ? "text-brand drop-shadow-[0_0_8px_rgba(240,191,17,0.6)]" : "group-hover:text-white/80")}>
              EN
            </span>
          </button>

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
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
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
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
