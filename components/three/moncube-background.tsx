"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { useDeviceCapability } from "@/hooks/use-device-capability";
import { MoncubeSceneEnvironment } from "@/components/three/moncube-scene";
import { MoncubeScrollCamera } from "@/components/three/moncube-scroll-camera";
import { PerformanceMonitor } from "@/components/three/performance-monitor";

export function MoncubeBackground({
  scrollProgress,
  revealOpacity,
}: {
  scrollProgress: MotionValue<number>;
  revealOpacity: MotionValue<number>;
}) {
  const { canRender3D, pixelRatio } = useDeviceCapability();

  if (!canRender3D) {
    return (
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          opacity: revealOpacity,
          background:
            "radial-gradient(ellipse 70% 50% at 50% 18%, rgba(240,191,17,0.07) 0%, rgba(10,12,15,0) 55%), linear-gradient(180deg, #0a0c0f 0%, #060709 100%)",
        }}
      />
    );
  }

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{ opacity: revealOpacity }}
    >
      <Canvas
        dpr={pixelRatio}
        camera={{ fov: 42, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
        style={{ background: "#07090b" }}
      >
        <Suspense fallback={null}>
          <MoncubeSceneEnvironment scrollProgress={scrollProgress} />
          <MoncubeScrollCamera scrollProgress={scrollProgress} />
          <PerformanceMonitor />
        </Suspense>
      </Canvas>
    </motion.div>
  );
}
