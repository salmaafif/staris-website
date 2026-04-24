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
        "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wide outline-none transition-[transform,box-shadow,background-color,border-color,opacity] duration-200 ease-out focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transform-none motion-reduce:transition-none",
        variant === "primary"
          ? "bg-brand text-[#2f2400] shadow-glow hover:-translate-y-0.5 hover:bg-brand-strong active:translate-y-0 active:opacity-95"
          : "border border-brand/45 bg-white/[0.02] text-text hover:-translate-y-0.5 hover:border-brand hover:bg-white/5 hover:shadow-panel active:translate-y-0 active:opacity-95",
        className,
      )}
    >
      {children}
    </Link>
  );
}
