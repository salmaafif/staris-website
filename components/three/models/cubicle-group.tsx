"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function IndicatorLight({
  position,
  color = "#d3a84a",
  delay = 0,
}: {
  position: [number, number, number];
  color?: string;
  delay?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) {
      return;
    }

    const material = ref.current.material as THREE.MeshStandardMaterial;
    material.emissiveIntensity = 2.0 + 1.5 * Math.sin(clock.elapsedTime * 2.0 + delay);
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.06, 12, 12]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.5} toneMapped={false} />
    </mesh>
  );
}

function ServerScanner({ offset = 0 }: { offset?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = 1.0 + Math.sin(clock.elapsedTime * 0.8 + offset) * 0.85;
      (ref.current.material as THREE.MeshBasicMaterial).opacity = 0.5 + 0.3 * Math.sin(clock.elapsedTime * 4.0 + offset);
    }
  });

  return (
    <mesh ref={ref} position={[0, 1, 0.42]}>
      <boxGeometry args={[1.08, 0.03, 0.04]} />
      <meshBasicMaterial color="#5bcf86" transparent opacity={0.6} toneMapped={false} />
    </mesh>
  );
}

function Cubicle({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[1.18, 2, 0.82]} />
        <meshStandardMaterial color="#15181c" metalness={0.62} roughness={0.42} />
      </mesh>
      <mesh position={[0, 1, 0.401]}>
        <planeGeometry args={[1.04, 1.72]} />
        <meshStandardMaterial color="#0f1215" metalness={0.4} roughness={0.55} />
      </mesh>
      <mesh position={[0, 1, 0.402]}>
        <planeGeometry args={[1.08, 1.78]} />
        <meshBasicMaterial color="#d3a84a" opacity={0.022} transparent side={THREE.DoubleSide} />
      </mesh>
      <IndicatorLight position={[0.3, 1.68, 0.41]} color="#5bcf86" delay={0} />
      <IndicatorLight position={[0.3, 1.48, 0.41]} color="#d3a84a" delay={1.2} />
      <IndicatorLight position={[0.3, 1.28, 0.41]} color="#ff7a66" delay={2.4} />
      <mesh position={[-0.15, 1.48, 0.41]}>
        <planeGeometry args={[0.46, 0.28]} />
        <meshBasicMaterial color="#0c1511" opacity={0.78} transparent />
      </mesh>
      <mesh position={[-0.15, 1.48, 0.411]}>
        <planeGeometry args={[0.4, 0.22]} />
        <meshBasicMaterial color="#d3a84a" opacity={0.12} transparent />
      </mesh>
      <ServerScanner offset={position[0]} />
    </group>
  );
}

export function CubicleGroup({
  position = [0, 0, 0] as [number, number, number],
  count = 5,
}) {
  const cubicles = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        key: `cubicle-${index}`,
        position: [index * 1.7 - ((count - 1) * 1.7) / 2, 0, 0] as [number, number, number],
        scale: 0.94 + ((index * 19) % 6) / 60,
      })),
    [count],
  );

  const links = useMemo(
    () =>
      Array.from({ length: Math.max(0, count - 1) }, (_, index) => {
        const x1 = index * 1.7 - ((count - 1) * 1.7) / 2 + 0.6;
        const x2 = (index + 1) * 1.7 - ((count - 1) * 1.7) / 2 - 0.6;

        return {
          key: `cable-${index}`,
          position: [(x1 + x2) / 2, 1.88, 0] as [number, number, number],
          width: x2 - x1,
        };
      }),
    [count],
  );

  return (
    <group position={position}>
      {cubicles.map((cubicle) => (
        <Cubicle key={cubicle.key} position={cubicle.position} scale={cubicle.scale} />
      ))}
      {links.map((link) => (
        <mesh key={link.key} position={link.position}>
          <boxGeometry args={[link.width, 0.025, 0.025]} />
          <meshStandardMaterial color="#cfa24c" emissive="#cfa24c" emissiveIntensity={1.5} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}
