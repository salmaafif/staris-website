"use client";

import { motion, useReducedMotion } from "framer-motion";

export function Moncube3DCube() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto h-[280px] w-[280px] sm:h-[320px] sm:w-[320px]">
      <div className="absolute inset-0 rounded-[2rem] border border-white/6 bg-[linear-gradient(180deg,rgba(26,24,16,0.94),rgba(11,12,12,0.98))] shadow-[0_28px_90px_rgba(0,0,0,0.35)]" />
      <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_center,rgba(240,191,17,0.16),rgba(240,191,17,0.03)_38%,transparent_76%)]" />

      <div className="absolute inset-[7%] rotate-45 rounded-[1.7rem] border border-brand/12" />
      <div className="absolute inset-[18%] rotate-45 rounded-[1.3rem] border border-brand/10" />

      <div className="absolute left-[9%] top-[16%] h-2.5 w-2.5 rounded-full bg-brand/90 shadow-[0_0_16px_rgba(240,191,17,0.3)]" />
      <div className="absolute right-[9%] top-[24%] h-2.5 w-2.5 rounded-full bg-brand/85 shadow-[0_0_16px_rgba(240,191,17,0.24)]" />
      <div className="absolute bottom-[12%] left-[16%] h-2.5 w-2.5 rounded-full bg-brand/80 shadow-[0_0_16px_rgba(240,191,17,0.24)]" />
      <div className="absolute bottom-[10%] right-[12%] h-3 w-3 rounded-full bg-brand shadow-[0_0_18px_rgba(240,191,17,0.32)]" />

      <div className="absolute inset-x-[17%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-brand/18 to-transparent" />
      <div className="absolute inset-y-[17%] left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-brand/16 to-transparent" />

      <motion.div
        className="absolute inset-[19%] rounded-[2rem] border border-white/8 bg-[linear-gradient(180deg,rgba(16,16,14,0.96),rgba(10,10,10,0.94))] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03),0_24px_60px_rgba(0,0,0,0.28)]"
        animate={reduceMotion ? undefined : { scale: [1, 1.01, 1] }}
        transition={reduceMotion ? undefined : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-[24%] rounded-[1.6rem] border border-brand/10 bg-[radial-gradient(circle_at_center,rgba(240,191,17,0.12),rgba(240,191,17,0.02)_58%,transparent_86%)]" />
      <div className="absolute left-1/2 top-1/2 h-[148px] w-[148px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,191,17,0.22),rgba(240,191,17,0.08)_36%,rgba(240,191,17,0.02)_62%,transparent_78%)] blur-[18px]" />
      <div className="absolute left-1/2 top-1/2 h-[2px] w-[170px] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-brand/30 to-transparent" />
      <div className="absolute left-1/2 top-1/2 h-[170px] w-[2px] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-brand/24 to-transparent" />

      <motion.div
        className="absolute inset-[31%] rounded-[1.25rem] border border-white/10 bg-[linear-gradient(180deg,rgba(31,29,19,0.92),rgba(20,19,14,0.88))] shadow-[inset_0_0_24px_rgba(255,196,0,0.07),0_0_38px_rgba(240,191,17,0.08)]"
        animate={reduceMotion ? undefined : { boxShadow: ["inset 0 0 24px rgba(255,196,0,0.05), 0 0 28px rgba(240,191,17,0.06)", "inset 0 0 30px rgba(255,196,0,0.08), 0 0 42px rgba(240,191,17,0.1)", "inset 0 0 24px rgba(255,196,0,0.05), 0 0 28px rgba(240,191,17,0.06)"] }}
        transition={reduceMotion ? undefined : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-x-[30%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-brand/14 to-transparent" />
      <div className="absolute inset-y-[30%] left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-brand/12 to-transparent" />

      <motion.div
        className="absolute left-1/2 top-1/2 flex h-[92px] w-[92px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[1.35rem] border border-white/12 bg-[linear-gradient(180deg,rgba(47,40,18,0.92),rgba(22,21,15,0.95))] shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_0_34px_rgba(240,191,17,0.12)] sm:h-[104px] sm:w-[104px]"
        animate={reduceMotion ? undefined : { y: [0, -2, 0] }}
        transition={reduceMotion ? undefined : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 rounded-[1.35rem] bg-[radial-gradient(circle_at_center,rgba(240,191,17,0.18),transparent_72%)]" />
        <div className="absolute inset-x-[8%] top-1/2 h-[1px] -translate-y-1/2 bg-gradient-to-r from-transparent via-brand/24 to-transparent" />
        <div className="absolute inset-y-[8%] left-1/2 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-brand/20 to-transparent" />
        <motion.div
          className="absolute inset-[12%] rounded-[1rem] border border-brand/18 bg-[radial-gradient(circle_at_center,rgba(255,186,0,0.16),rgba(255,186,0,0.03)_64%,transparent_84%)]"
          animate={reduceMotion ? undefined : { opacity: [0.7, 1, 0.7] }}
          transition={reduceMotion ? undefined : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <MoncubeCubeIcon />
      </motion.div>
    </div>
  );
}

function MoncubeCubeIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 64"
      className="relative z-10 h-11 w-11 drop-shadow-[0_0_14px_rgba(255,170,0,0.24)] sm:h-[52px] sm:w-[52px]"
    >
      <path d="M32 8 46 16 32 24 18 16Z" fill="#FFB21C" />
      <path d="M18 16v18l14 8V24Z" fill="#F69312" />
      <path d="M46 16v18l-14 8V24Z" fill="#FF9F0A" />
      <path d="M32 24v18" stroke="#D96B00" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M24.5 19.5 32 24l7.5-4.5" stroke="#D96B00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24.5 29.5 32 34l7.5-4.5" stroke="#D96B00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
      <path d="m34.2 20.7-6 9h4.1l-2 6.6 7.2-10.4h-4.4l1.1-5.2Z" fill="#FFE08A" />
    </svg>
  );
}
