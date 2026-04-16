export function AmbientLines() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-diagonal-lines opacity-35" />
      <div
        className="absolute inset-0 bg-grid-lines opacity-[0.07]"
        style={{ backgroundSize: "72px 72px" }}
      />
      <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-brand/20 blur-[120px] animate-drift" />
    </div>
  );
}
