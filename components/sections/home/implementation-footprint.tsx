"use client";

import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { ProjectReference } from "@/lib/types";
import { Reveal } from "@/components/ui/reveal";

type SelectedProject = {
  name: string;
  summary: string;
  image: string;
};

export function ImplementationFootprint({
  projects,
}: {
  projects: ProjectReference[];
}) {
  const [selected, setSelected] = useState<SelectedProject | null>(null);

  const selectedAlt = useMemo(() => {
    if (!selected) return "";
    return `Implementasi ${selected.name}`;
  }, [selected]);

  useEffect(() => {
    if (!selected) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <>
      <div className="mt-16 grid gap-8 sm:grid-cols-2 xl:grid-cols-3 lg:gap-10">
        {projects.map((project, index) => (
          <Reveal key={`${project.location}-${project.name}`} delay={index * 0.08} duration={0.5} offsetY={18}>
            <article className="group overflow-hidden rounded-[1.75rem] border border-transparent bg-panel ring-1 ring-white/10 transition duration-300 ease-out hover:-translate-y-1 hover:border-brand/45 hover:ring-brand/20 hover:bg-white/[0.03] hover:shadow-[0_0_0_1px_rgba(255,196,0,0.08),0_18px_54px_rgba(255,196,0,0.10)]">
              <button
                type="button"
                className="block w-full text-left"
                onClick={() =>
                  setSelected({
                    name: project.name,
                    summary: project.summary,
                    image: project.image,
                  })
                }
                aria-label={`Buka foto ${project.name}`}
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`Implementasi ${project.name}`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/15" />
                  <div className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-2 text-xs font-semibold text-text opacity-0 shadow-panel backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4 text-brand" />
                    Perbesar
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="font-display text-2xl font-semibold text-text">
                    {project.name}
                  </h3>
                </div>
              </button>
            </article>
          </Reveal>
        ))}
      </div>

      {selected ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau foto ${selected.name}`}
          onClick={() => setSelected(null)}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

          <div className="relative z-10 w-full max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-panel shadow-panel" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
                  Jejak Implementasi
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-text sm:text-xl">
                  {selected.name}
                </h3>
              </div>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/40 text-text transition hover:bg-black/55"
                onClick={() => setSelected(null)}
                aria-label="Tutup pratinjau"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/9] bg-black/40">
              <Image
                src={selected.image}
                alt={selectedAlt}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 1024px"
                priority
              />
            </div>

            {selected.summary ? (
              <div className="border-t border-white/10 px-5 py-4 text-sm leading-7 text-muted sm:px-6">
                {selected.summary}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}

