import Link from "next/link";
import { contactInfo, navItems } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <div className="font-display text-sm font-bold uppercase tracking-[0.2em] text-brand">
            Staris
          </div>
          <p className="mt-4 max-w-xs text-sm leading-7 text-muted">
            PT Staris Semesta Perkasa adalah perusahaan engineering and construction
            yang bergerak di bidang general contractor, supplier, dan maintenance service.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-text">Navigation</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="hover:text-brand">
                  {item.label}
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
          <h3 className="text-sm font-semibold text-text">Contact</h3>
          <div className="mt-4 space-y-3 text-sm text-muted">
            <p>{contactInfo.address}</p>
            <p>
              <a href={`mailto:${contactInfo.email}`} className="hover:text-brand">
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
