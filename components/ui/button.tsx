import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-sm px-5 py-3 text-sm font-semibold tracking-wide transition duration-300",
        variant === "primary"
          ? "bg-brand text-black shadow-glow hover:-translate-y-0.5 hover:bg-brand-strong"
          : "border border-stroke bg-white/0 text-text hover:border-brand/50 hover:bg-white/5",
        className,
      )}
    >
      {children}
    </Link>
  );
}
