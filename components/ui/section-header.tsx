import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
  descriptionClassName?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  centered = false,
  descriptionClassName,
}: SectionHeaderProps) {
  return (
    <div className={centered ? "mx-auto max-w-4xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-brand">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-[2.1]",
            descriptionClassName,
          )}
        >
          <span className="box-decoration-clone rounded-sm bg-brand/20 px-2 py-1 text-text">
            {description}
          </span>
        </p>
      ) : null}
    </div>
  );
}
