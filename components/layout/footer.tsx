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
            Integrated protection and monitoring solutions for electrical reliability,
            with Moncube as the flagship monitoring platform.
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
          <h3 className="text-sm font-semibold text-text">Products</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li>
              <Link href="/products/moncube" className="hover:text-brand">
                Moncube Monitoring EWS
              </Link>
            </li>
            <li>Cover Protector 20 kV</li>
            <li>Panel Protection for Keypoints RTU</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-text">Contact</h3>
          <div className="mt-4 space-y-3 text-sm text-muted">
            <p>{contactInfo.address}</p>
            <p>{contactInfo.email}</p>
            <p>{contactInfo.phone}</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-muted sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© 2026 PT Staris Semesta Perkasa. Built for industrial reliability.</p>
          <p>PLN partnership highlighted based on the company profile PDF.</p>
        </div>
      </div>
    </footer>
  );
}
