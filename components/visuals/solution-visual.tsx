import type { Feature } from "@/lib/types";

interface SolutionVisualProps {
  solution: Feature;
}

export function SolutionVisual({ solution }: SolutionVisualProps) {
  const shared = "absolute inset-0 bg-[linear-gradient(145deg,rgba(255,196,0,0.1),rgba(0,0,0,0))]";

  if (solution.visual === "reliability") {
    return (
      <div className="relative h-40 overflow-hidden rounded-[1rem] border border-white/10 bg-[#111111]">
        <div className={shared} />
        <div className="absolute inset-4 flex items-end gap-2">
          {[45, 58, 63, 78, 86, 92].map((value, index) => (
            <div key={index} className="flex-1 rounded-t-md bg-gradient-to-t from-brand to-brand/15" style={{ height: `${value}%` }} />
          ))}
        </div>
      </div>
    );
  }

  if (solution.visual === "protection") {
    return (
      <div className="relative h-40 overflow-hidden rounded-[1rem] border border-white/10 bg-[#101010]">
        <div className={shared} />
        <div className="absolute inset-0 flex items-center justify-center gap-4">
          {[0, 1, 2].map((index) => (
            <div key={index} className="h-24 w-12 rounded-full border-2 border-brand bg-brand/10 shadow-glow" />
          ))}
        </div>
      </div>
    );
  }

  if (solution.visual === "monitoring") {
    return (
      <div className="relative h-40 overflow-hidden rounded-[1rem] border border-white/10 bg-[#101010]">
        <div className={shared} />
        <div className="absolute inset-4 rounded-[0.9rem] border border-white/10 bg-white/[0.04] p-3">
          <div className="grid h-full gap-2">
            <div className="rounded-lg border border-white/10 bg-white/[0.04]" />
            <div className="grid grid-cols-3 gap-2">
              {["PD", "Temp", "Arc"].map((item) => (
                <div key={item} className="rounded-lg border border-brand/15 bg-brand/10 px-2 py-2 text-center text-[10px] uppercase tracking-[0.18em] text-brand">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-40 overflow-hidden rounded-[1rem] border border-white/10 bg-[#101010]">
      <div className={shared} />
      <div className="absolute inset-4 grid grid-cols-3 gap-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="rounded-xl border border-white/10 bg-white/[0.04]" />
        ))}
      </div>
    </div>
  );
}
