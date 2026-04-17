import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "rgb(var(--canvas) / <alpha-value>)",
        base: "rgb(var(--base) / <alpha-value>)",
        panel: "rgb(var(--panel) / <alpha-value>)",
        panelSoft: "rgb(var(--panel-soft) / <alpha-value>)",
        stroke: "rgb(var(--stroke) / <alpha-value>)",
        text: "rgb(var(--text) / <alpha-value>)",
        muted: "#dcd6c4",
        brand: {
          DEFAULT: "rgb(var(--brand) / <alpha-value>)",
          soft: "rgb(var(--brand-soft) / <alpha-value>)",
          strong: "rgb(var(--brand-strong) / <alpha-value>)",
        },
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,196,0,0.1), 0 24px 80px rgba(255,196,0,0.12)",
        panel: "0 18px 60px rgba(0,0,0,0.35)",
      },
      fontFamily: {
        display: ["var(--font-space)"],
        brand: ["var(--font-brand)", "var(--font-space)"],
        sans: ["var(--font-manrope)"],
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at 35% 30%, rgba(255,196,0,0.24), transparent 30%), radial-gradient(circle at 70% 40%, rgba(255,196,0,0.12), transparent 28%), linear-gradient(180deg, rgba(255,196,0,0.04), rgba(0,0,0,0))",
        "grid-lines":
          "linear-gradient(rgba(255,196,0,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,196,0,0.08) 1px, transparent 1px)",
        "diagonal-lines":
          "repeating-linear-gradient(125deg, rgba(255,196,0,0.12), rgba(255,196,0,0.12) 1px, transparent 1px, transparent 26px)",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulseGlow: "pulseGlow 3.2s ease-in-out infinite",
        drift: "drift 18s linear infinite",
        spinSlow: "spinSlow 28s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.06)" },
        },
        drift: {
          "0%": { transform: "translate3d(-2%, 0, 0)" },
          "50%": { transform: "translate3d(2%, 1%, 0)" },
          "100%": { transform: "translate3d(-2%, 0, 0)" },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
