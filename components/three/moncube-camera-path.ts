import * as THREE from "three";

export interface MoncubeCameraKeyframe {
  progress: number;
  position: THREE.Vector3;
  lookAt: THREE.Vector3;
  label: string;
}

export const moncubeCameraKeyframes: MoncubeCameraKeyframe[] = [
  {
    progress: 0,
    position: new THREE.Vector3(0.35, 0.55, 8.8),
    lookAt: new THREE.Vector3(0, 0.05, 0),
    label: "hero-establishing",
  },
  {
    progress: 0.14,
    position: new THREE.Vector3(-1.15, 0.6, 7.9),
    lookAt: new THREE.Vector3(-0.2, 0.1, -0.05),
    label: "proof-drift-left",
  },
  {
    progress: 0.28,
    position: new THREE.Vector3(-1.55, 0.75, 7.1),
    lookAt: new THREE.Vector3(-0.15, 0.15, -0.12),
    label: "pipeline-focus",
  },
  {
    progress: 0.44,
    position: new THREE.Vector3(0.95, 0.55, 6.8),
    lookAt: new THREE.Vector3(0.2, 0.08, -0.1),
    label: "views-center",
  },
  {
    progress: 0.6,
    position: new THREE.Vector3(1.5, 0.45, 6.4),
    lookAt: new THREE.Vector3(0.35, 0.02, -0.08),
    label: "ai-right",
  },
  {
    progress: 0.76,
    position: new THREE.Vector3(-0.4, 0.65, 7.4),
    lookAt: new THREE.Vector3(0, 0.1, -0.05),
    label: "stack-pullback",
  },
  {
    progress: 1,
    position: new THREE.Vector3(0.25, 0.9, 8.7),
    lookAt: new THREE.Vector3(0, 0.04, 0),
    label: "cta-settle",
  },
];

export interface MoncubeModelKeyframe {
  progress: number;
  position: THREE.Vector3;
  rotation: THREE.Vector3;
  scale: number;
  label: string;
}

export const moncubeModelKeyframes: MoncubeModelKeyframe[] = [
  {
    progress: 0,
    position: new THREE.Vector3(0, -0.18, 0),
    rotation: new THREE.Vector3(-0.18, -0.48, 0.08),
    scale: 1.06,
    label: "hero-establishing",
  },
  {
    progress: 0.14,
    position: new THREE.Vector3(-0.12, -0.14, 0),
    rotation: new THREE.Vector3(-0.12, -0.18, 0.02),
    scale: 1.1,
    label: "proof-drift-left",
  },
  {
    progress: 0.28,
    position: new THREE.Vector3(-0.14, -0.08, -0.06),
    rotation: new THREE.Vector3(-0.08, 0.12, -0.02),
    scale: 1.14,
    label: "pipeline-focus",
  },
  {
    progress: 0.44,
    position: new THREE.Vector3(0.08, -0.02, -0.1),
    rotation: new THREE.Vector3(-0.05, 0.52, -0.06),
    scale: 1.18,
    label: "views-center",
  },
  {
    progress: 0.6,
    position: new THREE.Vector3(0.16, 0.04, -0.08),
    rotation: new THREE.Vector3(-0.1, 0.92, -0.08),
    scale: 1.22,
    label: "ai-right",
  },
  {
    progress: 0.76,
    position: new THREE.Vector3(0.04, -0.04, -0.02),
    rotation: new THREE.Vector3(-0.14, 1.32, -0.03),
    scale: 1.14,
    label: "stack-pullback",
  },
  {
    progress: 1,
    position: new THREE.Vector3(0, -0.12, 0),
    rotation: new THREE.Vector3(-0.18, 1.74, 0.04),
    scale: 1.04,
    label: "cta-settle",
  },
];

function resolveKeyframeWindow<T extends { progress: number }>(
  progress: number,
  keyframes: T[],
): { startKeyframe: T; endKeyframe: T; easedProgress: number } {
  const clamped = THREE.MathUtils.clamp(progress, 0, 1);

  let startIdx = 0;
  for (let i = 0; i < keyframes.length - 1; i += 1) {
    if (clamped >= keyframes[i].progress) {
      startIdx = i;
    }
  }

  const endIdx = Math.min(startIdx + 1, keyframes.length - 1);
  const startKeyframe = keyframes[startIdx];
  const endKeyframe = keyframes[endIdx];

  if (startIdx === endIdx) {
    return {
      startKeyframe,
      endKeyframe,
      easedProgress: 0,
    };
  }

  const range = endKeyframe.progress - startKeyframe.progress;
  const localProgress = range > 0 ? (clamped - startKeyframe.progress) / range : 0;
  const easedProgress = localProgress * localProgress * (3 - 2 * localProgress);

  return {
    startKeyframe,
    endKeyframe,
    easedProgress,
  };
}

export function interpolateMoncubeCamera(
  progress: number,
  keyframes: MoncubeCameraKeyframe[] = moncubeCameraKeyframes,
): { position: THREE.Vector3; lookAt: THREE.Vector3 } {
  const { startKeyframe, endKeyframe, easedProgress } = resolveKeyframeWindow(progress, keyframes);

  if (startKeyframe === endKeyframe) {
    return {
      position: startKeyframe.position.clone(),
      lookAt: startKeyframe.lookAt.clone(),
    };
  }

  return {
    position: new THREE.Vector3().lerpVectors(
      startKeyframe.position,
      endKeyframe.position,
      easedProgress,
    ),
    lookAt: new THREE.Vector3().lerpVectors(
      startKeyframe.lookAt,
      endKeyframe.lookAt,
      easedProgress,
    ),
  };
}

export function interpolateMoncubeModelTransform(
  progress: number,
  keyframes: MoncubeModelKeyframe[] = moncubeModelKeyframes,
): { position: THREE.Vector3; rotation: THREE.Vector3; scale: number } {
  const { startKeyframe, endKeyframe, easedProgress } = resolveKeyframeWindow(progress, keyframes);

  if (startKeyframe === endKeyframe) {
    return {
      position: startKeyframe.position.clone(),
      rotation: startKeyframe.rotation.clone(),
      scale: startKeyframe.scale,
    };
  }

  return {
    position: new THREE.Vector3().lerpVectors(
      startKeyframe.position,
      endKeyframe.position,
      easedProgress,
    ),
    rotation: new THREE.Vector3().lerpVectors(
      startKeyframe.rotation,
      endKeyframe.rotation,
      easedProgress,
    ),
    scale: THREE.MathUtils.lerp(
      startKeyframe.scale,
      endKeyframe.scale,
      easedProgress,
    ),
  };
}
