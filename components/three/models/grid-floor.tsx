"use client";

import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function GridFloor() {
  const gridMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color("#d3a84a") },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform vec3 uColor;
          varying vec2 vUv;

          void main() {
            vec2 grid = abs(fract(vUv * 26.0 - 0.5) - 0.5) / fwidth(vUv * 26.0);
            float line = min(grid.x, grid.y);
            float gridAlpha = 1.0 - min(line, 1.0);

            float dist = length(vUv - 0.5) * 2.0;
            float fade = smoothstep(1.08, 0.18, dist);
            float pulse = 0.88 + 0.12 * sin(uTime * 0.28 + dist * 2.2);

            float alpha = gridAlpha * fade * pulse * 0.055;
            vec3 color = mix(vec3(0.45), uColor, gridAlpha * 0.45);

            gl_FragColor = vec4(color, alpha);
          }
        `,
      }),
    [],
  );

  useFrame((_, delta) => {
    gridMaterial.uniforms.uTime.value += delta;
  });

  return (
    <group rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
      <mesh material={gridMaterial}>
        <planeGeometry args={[88, 88, 1, 1]} />
      </mesh>
      <mesh position={[0, 0, -0.01]}>
        <planeGeometry args={[88, 88]} />
        <meshBasicMaterial color="#000000" opacity={0.18} transparent />
      </mesh>
    </group>
  );
}
