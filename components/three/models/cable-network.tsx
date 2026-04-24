"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CableProps {
  start: THREE.Vector3;
  end: THREE.Vector3;
  sag?: number;
  color?: string;
  particleCount?: number;
}

function Cable({
  start,
  end,
  sag = 0.5,
  color = "#cfa24c",
  particleCount = 3,
}: CableProps) {
  const particlesRef = useRef<THREE.InstancedMesh>(null);

  const curve = useMemo(() => {
    const mid = new THREE.Vector3().lerpVectors(start, end, 0.5);
    mid.y -= sag;
    return new THREE.QuadraticBezierCurve3(start, mid, end);
  }, [start, end, sag]);

  const lineGeometry = useMemo(() => {
    const points = curve.getPoints(48);
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [curve]);

  const line = useMemo(() => {
    const material = new THREE.LineBasicMaterial({
      color,
      opacity: 0.12,
      transparent: true,
    });

    return new THREE.Line(lineGeometry, material);
  }, [color, lineGeometry]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    if (!particlesRef.current) {
      return;
    }

    for (let i = 0; i < particleCount; i += 1) {
      const t = (clock.elapsedTime * 0.06 + i / particleCount) % 1;
      const point = curve.getPoint(t);
      dummy.position.copy(point);
      dummy.scale.setScalar(0.022 + 0.006 * Math.sin(clock.elapsedTime * 1.8 + i));
      dummy.updateMatrix();
      particlesRef.current.setMatrixAt(i, dummy.matrix);
    }

    particlesRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <primitive object={line} />
      <instancedMesh ref={particlesRef} args={[undefined, undefined, particleCount]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

function LaserPillar({ position }: { position: THREE.Vector3 }) {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame(({ clock }) => {
    if (ref.current) {
      const heightPhase = Math.sin(clock.elapsedTime * 3.0 + position.x * 2.0);
      ref.current.scale.y = 1.0 + 0.05 * heightPhase;
      (ref.current.material as THREE.MeshBasicMaterial).opacity = 0.5 + 0.4 * Math.sin(clock.elapsedTime * 5.0 + position.z);
    }
  });

  return (
    <mesh ref={ref} position={[position.x, position.y + 3.0, position.z]}>
      <cylinderGeometry args={[0.03, 0.03, 6.0, 8]} />
      <meshBasicMaterial 
        color="#5bcf86" 
        transparent 
        opacity={0.6} 
        toneMapped={false} 
        blending={THREE.AdditiveBlending} 
        depthWrite={false} 
      />
    </mesh>
  );
}

interface NetworkNode {
  position: THREE.Vector3;
  connections: number[];
}

export function CableNetwork({
  position = [0, 0, 0] as [number, number, number],
}) {
  const nodes: NetworkNode[] = useMemo(
    () => [
      { position: new THREE.Vector3(-5.8, 1.4, -3.5), connections: [1] },
      { position: new THREE.Vector3(-2.5, 1.9, -2), connections: [2, 3] },
      { position: new THREE.Vector3(0, 1.7, -3), connections: [4] },
      { position: new THREE.Vector3(2.6, 2.15, -4), connections: [4, 5] },
      { position: new THREE.Vector3(5.2, 1.45, -5.4), connections: [] },
      { position: new THREE.Vector3(0.4, 1.25, 0.8), connections: [] },
    ],
    [],
  );

  const cables = useMemo(() => {
    const result: Array<{ start: THREE.Vector3; end: THREE.Vector3; key: string }> = [];
    nodes.forEach((node, i) => {
      node.connections.forEach((j) => {
        result.push({
          start: node.position,
          end: nodes[j].position,
          key: `${i}-${j}`,
        });
      });
    });
    return result;
  }, [nodes]);

  const cableSags = useMemo(
    () =>
      cables.reduce<Record<string, number>>((acc, cable, index) => {
        acc[cable.key] = 0.45 + ((index * 13) % 4) * 0.08;
        return acc;
      }, {}),
    [cables],
  );

  return (
    <group position={position}>
      {nodes.map((node, index) => (
        <group key={index}>
          <mesh position={node.position}>
            <octahedronGeometry args={[0.08, 0]} />
            <meshStandardMaterial color="#cfa24c" emissive="#cfa24c" emissiveIntensity={2.5} toneMapped={false} />
          </mesh>
          {(index % 2 === 0) && <LaserPillar position={node.position} />}
        </group>
      ))}
      {cables.map(({ start, end, key }) => (
        <Cable key={key} start={start} end={end} sag={cableSags[key]} />
      ))}
    </group>
  );
}
