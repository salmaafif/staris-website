import type { CSSProperties } from "react";

const cablePaths = [
  "M16 56 C64 56, 72 18, 120 18 S176 56, 228 56",
  "M24 104 C72 104, 90 72, 138 72 S196 112, 246 112",
  "M8 152 C68 152, 86 122, 146 122 S214 162, 262 162",
];

export function CubicleCableAnimation() {
  return (
    <div className="relative mx-auto hidden h-[440px] w-full max-w-[540px] lg:block">
      <div className="absolute inset-0 rounded-[2rem] border border-brand/10 bg-[linear-gradient(145deg,rgba(255,196,0,0.08),rgba(14,14,14,0.75))] shadow-panel" />
      <div className="absolute inset-5 rounded-[1.75rem] border border-white/10 bg-black/65 backdrop-blur-sm" />
      <div className="absolute -right-8 top-10 h-40 w-40 rounded-full bg-brand/15 blur-[90px]" />
      <div className="absolute inset-10 rounded-[1.5rem] border border-brand/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))]" />

      <div className="absolute left-10 top-10 bottom-10 w-16 rounded-[1.2rem] border border-white/10 bg-white/[0.02]" />
      <div className="absolute right-10 top-10 bottom-10 w-20 rounded-[1.2rem] border border-white/10 bg-white/[0.02]" />

      <div className="absolute inset-[3.75rem] [perspective:1400px]">
        <div className="cable-sway relative h-full w-full [transform:rotateX(18deg)_rotateY(-12deg)]">
          <svg
            viewBox="0 0 270 180"
            className="absolute left-6 top-12 h-[230px] w-[420px] overflow-visible"
            aria-hidden
          >
            {cablePaths.map((path, index) => (
              <g key={path}>
                <path
                  d={path}
                  className="fill-none stroke-white/10"
                  strokeWidth="15"
                  strokeLinecap="round"
                />
                <path
                  d={path}
                  className="cable-dash-glow fill-none stroke-brand/45"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray="10 18"
                  style={
                    {
                      "--dash-duration": `${5.2 + index * 0.6}s`,
                    } as CSSProperties
                  }
                />
                <path
                  d={path}
                  className="cable-dash fill-none stroke-brand/95"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: "10 18",
                    ...({
                      "--dash-duration": `${5.2 + index * 0.6}s`,
                    } as CSSProperties),
                  }}
                />
              </g>
            ))}
          </svg>

          {[
            "left-10 top-12",
            "left-20 bottom-16",
            "right-10 top-20",
            "right-16 bottom-24",
            "left-[42%] top-[28%]",
            "left-[50%] bottom-[26%]",
          ].map((position, index) => (
            <div
              key={position}
              className={`cable-node absolute ${position} h-3.5 w-3.5 rounded-full border border-brand/40 bg-brand shadow-glow before:absolute before:inset-[-8px] before:rounded-full before:bg-brand/10 before:blur-md`}
              style={
                {
                  "--node-duration": `${3.2 + index * 0.24}s`,
                } as CSSProperties
              }
            />
          ))}

          {[
            "left-16 top-28 h-24",
            "left-36 top-20 h-40",
            "right-24 top-24 h-32",
            "right-12 top-14 h-44",
          ].map((position) => (
            <div
              key={position}
              className={`absolute ${position} w-[1px] bg-gradient-to-b from-brand/0 via-brand/45 to-brand/0`}
            />
          ))}
        </div>
      </div>

      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 rounded-full border border-brand/20 bg-black/80 px-5 py-2 text-xs uppercase tracking-[0.24em] text-brand">
        Cubicle cable flow
      </div>
    </div>
  );
}
