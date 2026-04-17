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
      "relative text-sm text-muted transition-colors duration-300 ease-out hover:text-text after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-brand after:transition-[width] after:duration-300 after:ease-out hover:after:w-full",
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
        "sticky inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter,box-shadow] duration-[400ms] ease-out",
        scrolled
          ? "border-white/10 bg-black/70 shadow-panel backdrop-blur-xl supports-[backdrop-filter]:bg-black/60"
          : "border-transparent bg-black/95 shadow-none backdrop-blur-0 supports-[backdrop-filter]:bg-black/95",
      )}
    >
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
            className="h-8 w-auto transition duration-300 ease-out group-hover:drop-shadow-[0_0_14px_rgba(255,211,29,0.28)]"
            priority
          />
          <span className="font-brand text-lg font-bold uppercase tracking-[0.18em] text-brand">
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
                    ? "text-brand font-semibold after:w-full"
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
            className="flex items-center justify-center rounded-full border border-stroke px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted transition-[background-color,border-color,color] duration-200 hover:border-brand/40 hover:bg-white/[0.04] hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
            aria-label="Toggle language"
          >
            <span className={cn("transition-colors duration-200", language === "id" ? "text-brand" : "")}>
              ID
            </span>
            <span className="mx-1 text-white/20">/</span>
            <span className={cn("transition-colors duration-200", language === "en" ? "text-brand" : "")}>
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
        <div className="border-t border-white/10 bg-black/90 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  navLinkBaseClassName,
                  isActive(item.href)
                    ? "text-brand font-semibold after:w-full"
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
