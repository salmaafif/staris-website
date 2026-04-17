import Image from "next/image";

export function MoncubeFlowVisual() {
  return (
    <div className="relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-panel p-6 shadow-glow">
      <div className="absolute inset-0 bg-diagonal-lines opacity-[0.08]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(240,191,17,0.12),transparent_55%)]" />

      <div className="relative h-[420px]">
        <div className="absolute left-1/2 top-[20%] h-[64px] w-[2px] -translate-x-1/2 bg-gradient-to-b from-brand/70 to-transparent" />
        <div className="absolute left-[27%] top-[48%] h-[2px] w-[24%] bg-gradient-to-r from-brand/60 to-transparent" />
        <div className="absolute right-[27%] top-[48%] h-[2px] w-[24%] bg-gradient-to-l from-brand/60 to-transparent" />
        <div className="absolute left-1/2 bottom-[18%] h-[16%] w-[2px] -translate-x-1/2 bg-gradient-to-b from-brand/60 to-transparent" />

        <div className="absolute left-1/2 top-[6%] flex -translate-x-1/2 flex-col items-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-[1.4rem] border border-white/10 bg-black/35 shadow-panel">
            <div className="relative h-11 w-11">
              <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-brand shadow-[0_0_18px_rgba(240,191,17,0.3)]" />
              <span className="absolute left-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-brand/85 shadow-[0_0_14px_rgba(240,191,17,0.24)]" />
              <span className="absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-brand/85 shadow-[0_0_14px_rgba(240,191,17,0.24)]" />
              <span className="absolute bottom-0 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-brand shadow-[0_0_18px_rgba(240,191,17,0.3)]" />
            </div>
          </div>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.24em] text-brand">
            Sensors
          </p>
        </div>

        <div className="absolute left-[6%] top-[38%] flex w-[26%] flex-col items-center">
          <div className="flex h-28 w-full items-center justify-center rounded-[1.5rem] border border-white/10 bg-black/30 shadow-panel">
            <div className="space-y-2">
              <div className="h-2 w-16 rounded-full bg-brand/70" />
              <div className="h-2 w-12 rounded-full bg-white/20" />
              <div className="h-2 w-14 rounded-full bg-brand/40" />
            </div>
          </div>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.24em] text-brand">
            Gateway
          </p>
        </div>

        <div className="absolute right-[6%] top-[38%] flex w-[26%] flex-col items-center">
          <div className="flex h-28 w-full items-center justify-center rounded-[1.5rem] border border-white/10 bg-black/30 shadow-panel">
            <div className="grid w-[70%] grid-cols-2 gap-2">
              <div className="h-8 rounded-lg border border-white/10 bg-white/[0.04]" />
              <div className="h-8 rounded-lg border border-white/10 bg-white/[0.04]" />
              <div className="col-span-2 h-10 rounded-lg border border-brand/20 bg-brand/10" />
            </div>
          </div>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.24em] text-brand">
            Dashboard
          </p>
        </div>

        <div className="absolute left-1/2 top-[30%] flex h-[42%] w-[42%] -translate-x-1/2 items-center justify-center">
          <div className="absolute inset-0 rounded-[2rem] border border-brand/12 bg-[radial-gradient(circle,rgba(240,191,17,0.18),rgba(240,191,17,0.04)_48%,transparent_75%)] blur-[1px]" />
          <div className="absolute inset-[12%] rounded-[1.7rem] border border-white/10 bg-black/35" />
          <div className="absolute inset-[22%] rounded-[1.4rem] border border-brand/20 bg-black/45 shadow-[0_0_40px_rgba(240,191,17,0.12)]" />
          <div className="relative z-10 h-[44%] w-[44%] min-h-[88px] min-w-[88px] cable-sway">
            <Image
              src="/products/moncube/moncube-logo.png"
              alt="Moncube flow"
              fill
              className="object-contain drop-shadow-[0_0_28px_rgba(240,191,17,0.28)]"
            />
          </div>
        </div>

        <div className="absolute bottom-[4%] left-1/2 flex -translate-x-1/2 flex-col items-center">
          <div className="rounded-full border border-brand/20 bg-brand/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand">
            Early Warning
          </div>
          <p className="mt-3 text-center text-sm leading-6 text-muted">
            Data dari sensor diteruskan ke Moncube, dianalisis,
            <br />
            lalu ditampilkan sebagai insight dan alert.
          </p>
        </div>
      </div>
    </div>
  );
}
