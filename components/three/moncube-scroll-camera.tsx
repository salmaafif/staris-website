"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { interpolateMoncubeCamera } from "./moncube-camera-path";

export function MoncubeScrollCamera({
  scrollProgress,
}: {
  scrollProgress: MotionValue<number>;
}) {
  const { camera } = useThree();
  const initialCamera = interpolateMoncubeCamera(0);
  const currentPosition = useRef(initialCamera.position.clone());
  const currentLookAt = useRef(initialCamera.lookAt.clone());

  useEffect(() => {
    camera.up.set(0, 1, 0);
    camera.position.copy(initialCamera.position);
    camera.lookAt(initialCamera.lookAt);
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = 42;
      camera.updateProjectionMatrix();
    }
  }, [camera, initialCamera]);

  useFrame((_, delta) => {
    const { position, lookAt } = interpolateMoncubeCamera(scrollProgress.get());
    const damp = 1 - Math.exp(-delta * 4.2);

    currentPosition.current.lerp(position, damp);
    currentLookAt.current.lerp(lookAt, damp);

    camera.position.copy(currentPosition.current);
    camera.up.set(0, 1, 0);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}
