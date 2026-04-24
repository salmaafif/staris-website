export function AmbientLines() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-diagonal-lines opacity-30"
        style={{
          WebkitMaskImage:
            "radial-gradient(circle at 30% 28%, black 0%, black 55%, transparent 78%)",
          maskImage:
            "radial-gradient(circle at 30% 28%, black 0%, black 55%, transparent 78%)",
        }}
      />
      <div
        className="absolute inset-0 bg-grid-lines opacity-[0.07]"
        style={{
          backgroundSize: "72px 72px",
          WebkitMaskImage:
            "radial-gradient(circle at 30% 28%, black 0%, black 45%, transparent 78%)",
          maskImage:
            "radial-gradient(circle at 30% 28%, black 0%, black 45%, transparent 78%)",
        }}
      />
      <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-brand/20 blur-[120px] animate-drift motion-reduce:animate-none" />
    </div>
  );
}
