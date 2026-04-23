"use client";

import { useEffect, useMemo, useRef } from "react";
import type { MotionValue } from "framer-motion";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Environment, useGLTF } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { interpolateMoncubeModelTransform } from "./moncube-camera-path";

const MONCUBE_MODEL_URL = "/models/moncube/chips.glb";

export function MoncubeSceneEnvironment({
  scrollProgress,
}: {
  scrollProgress: MotionValue<number>;
}) {
  return (
    <>
      <color attach="background" args={["#07090b"]} />
      <ambientLight intensity={0.34} color="#f1e3cc" />
      <pointLight
        position={[2.6, 2, 4.4]}
        intensity={5.2}
        color="#d79c55"
        distance={18}
        decay={2}
      />
      <pointLight
        position={[-4.2, 1.1, 4.6]}
        intensity={1.65}
        color="#c9894a"
        distance={18}
        decay={2}
      />
      <pointLight
        position={[0.4, 0.9, -4.8]}
        intensity={0.95}
        color="#b56f36"
        distance={14}
        decay={2}
      />
      <directionalLight position={[3.2, 4.2, 6]} intensity={0.66} color="#f6d7ae" />

      <fog attach="fog" args={["#07090b", 7.5, 15]} />
      <Environment preset="studio" />
      <MoncubeChipsModel scrollProgress={scrollProgress} />

      <EffectComposer enableNormalPass={false} multisampling={4}>
        <Bloom luminanceThreshold={0.88} luminanceSmoothing={0.96} height={180} intensity={0.2} />
        <Vignette eskil={false} offset={0.2} darkness={0.82} />
      </EffectComposer>
    </>
  );
}

function MoncubeChipsModel({
  scrollProgress,
}: {
  scrollProgress: MotionValue<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const currentScale = useRef(1.06);
  const { scene } = useGLTF(MONCUBE_MODEL_URL);
  const initialTransform = interpolateMoncubeModelTransform(0);

  const { clonedScene, centeredOffset } = useMemo(() => {
    const clone = scene.clone(true);

    clone.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) {
        return;
      }

      object.castShadow = false;
      object.receiveShadow = false;

      const materials = Array.isArray(object.material)
        ? object.material
        : [object.material];

      materials.forEach((material: THREE.Material) => {
        if (!(material instanceof THREE.MeshStandardMaterial)) {
          return;
        }

        material.color.lerp(new THREE.Color("#c48645"), 0.18);
        material.envMapIntensity = 0.54;
        material.roughness = THREE.MathUtils.clamp(Math.max(material.roughness, 0.28) * 1.02, 0.2, 1);
        material.metalness = THREE.MathUtils.clamp(Math.max(material.metalness, 0.42) * 0.78, 0, 0.68);
      });
    });

    const bounds = new THREE.Box3().setFromObject(clone);
    const center = bounds.getCenter(new THREE.Vector3());

    return {
      clonedScene: clone,
      centeredOffset: center.multiplyScalar(-1),
    };
  }, [scene]);

  useEffect(() => {
    if (!groupRef.current) {
      return;
    }

    groupRef.current.position.copy(initialTransform.position);
    groupRef.current.rotation.set(
      initialTransform.rotation.x,
      initialTransform.rotation.y,
      initialTransform.rotation.z,
    );
    groupRef.current.scale.setScalar(initialTransform.scale);
    currentScale.current = initialTransform.scale;
  }, [initialTransform]);

  useFrame((_, delta) => {
    if (!groupRef.current) {
      return;
    }

    const target = interpolateMoncubeModelTransform(scrollProgress.get());
    const damp = 1 - Math.exp(-delta * 4.4);

    groupRef.current.position.lerp(target.position, damp);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      target.rotation.x,
      damp,
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      target.rotation.y,
      damp,
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      target.rotation.z,
      damp,
    );

    currentScale.current = THREE.MathUtils.lerp(currentScale.current, target.scale, damp);
    groupRef.current.scale.setScalar(currentScale.current);
  });

  return (
    <group ref={groupRef}>
      <group position={centeredOffset}>
        <primitive object={clonedScene} />
      </group>
    </group>
  );
}

useGLTF.preload(MONCUBE_MODEL_URL);
