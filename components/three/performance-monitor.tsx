"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";

/**
 * Monitors FPS and adaptively reduces quality if performance drops.
 */
export function PerformanceMonitor() {
  const { gl } = useThree();
  const frameTimesRef = useRef<number[]>([]);
  const lastDowngradeRef = useRef(0);

  useFrame(() => {
    const now = performance.now();
    const frameTimes = frameTimesRef.current;
    frameTimes.push(now);

    if (frameTimes.length > 60) frameTimes.shift();
    if (frameTimes.length < 30) return;
    if (now - lastDowngradeRef.current < 2000) return;

    const elapsed = frameTimes[frameTimes.length - 1] - frameTimes[0];
    const avgFps = ((frameTimes.length - 1) / elapsed) * 1000;

    if (avgFps < 25) {
      const currentRatio = gl.getPixelRatio();
      if (currentRatio > 1) {
        const newRatio = Math.max(1, currentRatio - 0.25);
        gl.setPixelRatio(newRatio);
        lastDowngradeRef.current = now;
        if (process.env.NODE_ENV === "development") {
          console.warn(
            `[PerformanceMonitor] FPS ${avgFps.toFixed(0)} < 25. Lowering pixel ratio to ${newRatio}`
          );
        }
      }
    }
  });

  return null;
}
