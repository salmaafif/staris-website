export function HeroDevice() {
  return (
    <div className="relative mx-auto hidden aspect-square w-full max-w-xl lg:block">
      <div className="absolute inset-6 rounded-[2rem] border border-brand/15 animate-spinSlow" />
      <div className="absolute inset-16 rounded-[2rem] border border-brand/10" />
      <div className="absolute inset-0 bg-hero-radial opacity-80" />
      <div className="absolute inset-[14%] rounded-[2rem] border border-brand/20" />
      <div className="absolute inset-[22%] -rotate-6 rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 shadow-panel backdrop-blur-md">
        <div className="flex h-full flex-col justify-between rounded-[1.25rem] border border-white/10 bg-black/70 p-5">
          <div className="grid grid-cols-6 gap-2">
            {Array.from({ length: 18 }).map((_, index) => (
              <div
                key={index}
                className="aspect-square rounded-[6px] border border-brand/10 bg-white/[0.03]"
              />
            ))}
          </div>
          <div className="space-y-3">
            <div className="h-2 w-24 rounded-full bg-brand/80" />
            <div className="h-2 w-full rounded-full bg-white/10" />
            <div className="h-2 w-3/4 rounded-full bg-white/10" />
          </div>
          <div className="rounded-xl border border-brand/15 bg-brand/10 px-4 py-3 text-center font-display text-sm font-bold uppercase tracking-[0.18em] text-brand">
            Moncube EWS
          </div>
        </div>
      </div>
    </div>
  );
}
