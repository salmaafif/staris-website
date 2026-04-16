export function DashboardPreview() {
  return (
    <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#111111] p-5 shadow-panel">
      <div className="absolute inset-0 bg-diagonal-lines opacity-15" />
      <div className="relative space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-brand">
              Monitoring Dashboard
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-text">
              Live Cubicle Overview
            </h3>
          </div>
          <div className="rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-xs text-brand">
            Real Time
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-[1.2fr,0.8fr]">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex h-44 items-end gap-2">
              {[56, 78, 44, 90, 62, 68, 88, 74].map((value, index) => (
                <div key={index} className="flex-1">
                  <div
                    className="rounded-t-md bg-gradient-to-t from-brand to-brand/30"
                    style={{ height: `${value}%` }}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            {["Temperature", "Humidity", "Partial Discharge"].map((label, index) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <div className="flex items-center justify-between text-sm text-muted">
                  <span>{label}</span>
                  <span className="text-brand">{["Normal", "Stable", "Alert"][index]}</span>
                </div>
                <div className="mt-4 h-2 rounded-full bg-white/10">
                  <div
                    className="h-2 rounded-full bg-brand"
                    style={{ width: `${60 + index * 10}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
