interface ProductVisualProps {
  type: string;
}

export function ProductVisual({ type }: ProductVisualProps) {
  if (type === "Moncube Monitoring EWS") {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,196,0,0.2),transparent_28%),linear-gradient(145deg,#0f232d,#0a0a0a)]">
        <div className="absolute inset-4 rounded-[1.3rem] border border-white/10 bg-black/55 p-4">
          <div className="grid h-full gap-3 md:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
              <div className="flex h-full items-end gap-2">
                {[44, 72, 60, 88, 58, 75].map((value, index) => (
                  <div key={index} className="flex-1">
                    <div className="rounded-t-md bg-gradient-to-t from-brand to-brand/20" style={{ height: `${value}%` }} />
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              {["PD", "Temp", "Arc"].map((label, index) => (
                <div key={label} className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span>{label}</span>
                    <span className="text-brand">{["Alert", "Stable", "Normal"][index]}</span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-white/10">
                    <div className="h-2 rounded-full bg-brand" style={{ width: `${65 + index * 10}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "Cover Protector 20 kV") {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(255,196,0,0.18),transparent_22%),linear-gradient(145deg,#2b3d49,#080808)]">
        <div className="absolute inset-5 flex items-center justify-center gap-5">
          {[0, 1, 2].map((index) => (
            <div key={index} className="relative h-32 w-14 rounded-full border-2 border-brand bg-brand/15">
              <div className="absolute left-1/2 top-3 h-5 w-5 -translate-x-1/2 rounded-full border border-brand bg-black/60" />
              <div className="absolute inset-x-2 bottom-4 h-14 rounded-full border border-brand/60 bg-black/35" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,196,0,0.18),transparent_24%),linear-gradient(145deg,#20333a,#070707)]">
      <div className="absolute inset-5 rounded-[1.2rem] border border-white/10 bg-black/40 p-4">
        <div className="grid h-full grid-cols-[1fr_1.2fr] gap-4">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03]" />
          <div className="space-y-3">
            <div className="rounded-xl border border-brand/20 bg-brand/10 px-3 py-2 text-xs uppercase tracking-[0.18em] text-brand">
              Secured Panel
            </div>
            <div className="grid grid-cols-3 gap-2 overflow-hidden">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="aspect-square rounded-lg border border-white/10 bg-white/[0.04]" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
