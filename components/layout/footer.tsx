"use client";

import Link from "next/link";
import { contactInfo, navItems } from "@/lib/content";
import { useLanguage } from "@/components/language-provider";

export function Footer() {
  const { language } = useLanguage();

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
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <div className="font-display text-sm font-bold uppercase tracking-[0.2em] text-brand">
            Staris
          </div>
          <p className="mt-4 max-w-xs text-sm leading-7 text-muted">
            {language === "id"
              ? "PT Staris Semesta Perkasa adalah perusahaan engineering and construction yang bergerak di bidang general contractor, supplier, dan maintenance service."
              : "PT Staris Semesta Perkasa is an engineering and construction company operating as a general contractor, supplier, and maintenance service provider."}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-text">{language === "id" ? "Navigasi" : "Navigation"}</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="hover:text-brand">
                  {getTranslatedLabel(item.label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-text">Company</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li>Established on 10 February 2022</li>
            <li>Engineering and Construction</li>
            <li>General Contractor, Supplier, Maintenance Service</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-text">{language === "id" ? "Kontak" : "Contact"}</h3>
          <div className="mt-4 space-y-3 text-sm text-muted">
            <p>{contactInfo.address}</p>
            <p>
              <a 
                href={`mailto:${contactInfo.email}`} 
                onClick={(e) => {
                  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
                  if (!isMobile) {
                    e.preventDefault();
                    navigator.clipboard.writeText(contactInfo.email);
                    const target = e.currentTarget;
                    const originalText = target.textContent;
                    if (originalText) {
                      target.textContent = language === "id" ? "Email disalin!" : "Email copied!";
                      setTimeout(() => {
                        target.textContent = originalText;
                      }, 2000);
                    }
                  }
                }}
                className="hover:text-brand transition-colors"
              >
                {contactInfo.email}
              </a>
            </p>
            <p>
              <a href="https://wa.me/6281217382016" className="hover:text-brand">
                {contactInfo.phone}
              </a>
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-muted sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© 2026 PT Staris Semesta Perkasa. Engineering and Construction.</p>
        </div>
      </div>
    </footer>
  );
}
