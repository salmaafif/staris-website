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
          ? "bg-brand text-[#2f2400] shadow-glow hover:-translate-y-0.5 hover:bg-brand-strong"
          : "border border-brand/45 bg-white/[0.02] text-text hover:border-brand hover:bg-white/5",
        className,
      )}
    >
      {children}
    </Link>
  );
}
