"use client";

import { useEffect, useState } from "react";

interface DeviceCapability {
  canRender3D: boolean;
  pixelRatio: number;
  isMobile: boolean;
}

/**
 * Detects device capability to decide whether to render 3D or fallback to 2D.
 */
export function useDeviceCapability(): DeviceCapability {
  const [capability, setCapability] = useState<DeviceCapability>({
    canRender3D: true,
    pixelRatio: 1.5,
    isMobile: false,
  });

  useEffect(() => {
    const isMobile =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      ) || window.innerWidth < 768;

    let hasWebGL = false;
    try {
      const canvas = document.createElement("canvas");
      hasWebGL = !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
      hasWebGL = false;
    }

    const canRender3D = hasWebGL && (!isMobile || window.innerWidth >= 1024);
    const pixelRatio = isMobile
      ? Math.min(window.devicePixelRatio, 1)
      : Math.min(window.devicePixelRatio, 1.25);

    setCapability({ canRender3D, pixelRatio, isMobile });
  }, []);

  return capability;
}
