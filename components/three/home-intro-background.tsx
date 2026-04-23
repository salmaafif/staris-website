"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import type { MotionValue } from "framer-motion";
import { motion } from "framer-motion";
import { Environment, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, ChromaticAberration, EffectComposer, Noise, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { BlendFunction } from "postprocessing";
import { useDeviceCapability } from "@/hooks/use-device-capability";

const HOME_INTRO_MODEL_URL = "/models/home/square-chips-falling-in-place.glb";

export function HomeIntroBackground({
  scrollProgress,
}: {
  scrollProgress: MotionValue<number>;
}) {
  const { canRender3D, pixelRatio } = useDeviceCapability();

  if (!canRender3D) {
    return (
      <motion.div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(circle at 52% 34%, rgba(255, 222, 122, 0.24), transparent 28%)",
            "radial-gradient(circle at 50% 55%, rgba(255, 213, 4, 0.14), transparent 38%)",
            "radial-gradient(circle at 75% 28%, rgba(196, 110, 12, 0.22), transparent 24%)",
            "radial-gradient(circle at 25% 72%, rgba(114, 129, 33, 0.18), transparent 26%)",
            "linear-gradient(180deg, #050200 0%, #090703 52%, #0d0c09 100%)",
          ].join(", "),
        }}
      />
    );
  }

  return (
    <div aria-hidden className="absolute inset-0">
      <Canvas
        dpr={pixelRatio}
        camera={{ fov: 34, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
        style={{ background: "#060300" }}
      >
        <Suspense fallback={null}>
          <HomeIntroScene scrollProgress={scrollProgress} />
        </Suspense>
      </Canvas>
    </div>
  );
}

function HomeIntroScene({
  scrollProgress,
}: {
  scrollProgress: MotionValue<number>;
}) {
  return (
    <>
      <color attach="background" args={["#060300"]} />
      <fog attach="fog" args={["#060300", 14, 34]} />

      <ambientLight intensity={0.62} color="#ffe7a8" />
      <directionalLight position={[6, 7, 4]} intensity={1.34} color="#ffe177" />
      <pointLight position={[0, 1.6, 10.8]} intensity={24} color="#ffd504" distance={30} decay={2} />
      <pointLight position={[0, -0.4, 8.4]} intensity={10} color="#ffd504" distance={18} decay={2} />
      <pointLight position={[7, 2, 8]} intensity={14} color="#d96f11" distance={30} decay={2} />
      <pointLight position={[-7, 2.5, 9]} intensity={9} color="#8ea33d" distance={26} decay={2} />
      <pointLight position={[0, -2.6, 6.5]} intensity={7} color="#ffbf38" distance={24} decay={2} />

      <Environment preset="warehouse" />
      <HomeIntroCameraRig scrollProgress={scrollProgress} />
      <HomeIntroModel scrollProgress={scrollProgress} />

      <EffectComposer enableNormalPass={false} multisampling={4}>
        <Bloom luminanceThreshold={0.36} luminanceSmoothing={0.9} intensity={1.68} mipmapBlur />
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={new THREE.Vector2(0.0009, 0.0007)}
          radialModulation
          modulationOffset={0.2}
        />
        <Noise opacity={0.018} />
        <Vignette eskil={false} offset={0.16} darkness={0.9} />
      </EffectComposer>
    </>
  );
}

function HomeIntroCameraRig({
  scrollProgress,
}: {
  scrollProgress: MotionValue<number>;
}) {
  const { camera } = useThree();
  const currentPosition = useRef(new THREE.Vector3(0.65, 0.35, 17.2));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    camera.position.copy(currentPosition.current);
    camera.lookAt(currentLookAt.current);
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = 34;
      camera.updateProjectionMatrix();
    }
  }, [camera]);

  useFrame((state, delta) => {
    const progress = scrollProgress.get();
    const eased = easeInOutCubic(progress);
    const orbit = 1 - eased;
    const time = state.clock.getElapsedTime();

    const targetPosition = new THREE.Vector3(
      THREE.MathUtils.lerp(0.7, -0.15, eased) + Math.sin(time * 0.35) * 0.12 * orbit,
      THREE.MathUtils.lerp(0.3, 1.65, eased) + Math.cos(time * 0.4) * 0.08 * orbit,
      THREE.MathUtils.lerp(17.2, 23.8, eased),
    );

    const targetLookAt = new THREE.Vector3(
      THREE.MathUtils.lerp(0.4, -0.2, eased),
      THREE.MathUtils.lerp(0, 0.8, eased),
      THREE.MathUtils.lerp(0.2, -1.8, eased),
    );

    const damp = 1 - Math.exp(-delta * 4.2);
    currentPosition.current.lerp(targetPosition, damp);
    currentLookAt.current.lerp(targetLookAt, damp);

    camera.position.copy(currentPosition.current);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}

function HomeIntroModel({
  scrollProgress,
}: {
  scrollProgress: MotionValue<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const scaleRef = useRef(1.18);
  const targetPosition = useRef(new THREE.Vector3());
  const targetRotation = useRef(new THREE.Euler());
  const { scene } = useGLTF(HOME_INTRO_MODEL_URL);
  const initialTransform = {
    position: new THREE.Vector3(0.45, -0.35, -1.6),
    rotation: new THREE.Euler(-0.26, 0.86, 0.18),
    scale: 1.18,
  };

  const { clonedScene, centeredOffset } = useMemo(() => {
    const clone = scene.clone(true);
    const palette = [
      {
        color: new THREE.Color("#f0df57"),
        emissive: new THREE.Color("#fff2ac"),
        emissiveIntensity: 0.34,
        roughness: 0.12,
        metalness: 0.76,
      },
      {
        color: new THREE.Color("#d18a16"),
        emissive: new THREE.Color("#ffb84b"),
        emissiveIntensity: 0.22,
        roughness: 0.18,
        metalness: 0.68,
      },
      {
        color: new THREE.Color("#82440c"),
        emissive: new THREE.Color("#ba661b"),
        emissiveIntensity: 0.14,
        roughness: 0.24,
        metalness: 0.58,
      },
      {
        color: new THREE.Color("#4c5921"),
        emissive: new THREE.Color("#93a83d"),
        emissiveIntensity: 0.16,
        roughness: 0.2,
        metalness: 0.54,
      },
      {
        color: new THREE.Color("#12140f"),
        emissive: new THREE.Color("#5f6827"),
        emissiveIntensity: 0.08,
        roughness: 0.3,
        metalness: 0.34,
      },
    ];
    let meshIndex = 0;

    clone.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) {
        return;
      }

      object.castShadow = false;
      object.receiveShadow = false;

      const materials = Array.isArray(object.material)
        ? object.material
        : [object.material];

      const remappedMaterials = materials.map((material: THREE.Material) => {
        if (!(material instanceof THREE.MeshStandardMaterial)) {
          return material;
        }

        const clonedMaterial = material.clone();
        const paletteIndex = (meshIndex * 7 + object.name.length) % palette.length;
        const paletteEntry = palette[paletteIndex];
        const sourceColor = clonedMaterial.color.clone();

        clonedMaterial.color.copy(paletteEntry.color).lerp(sourceColor, 0.18);
        clonedMaterial.emissive.copy(paletteEntry.emissive);
        clonedMaterial.emissiveIntensity = Math.max(clonedMaterial.emissiveIntensity, paletteEntry.emissiveIntensity);
        clonedMaterial.envMapIntensity = 1.18;
        clonedMaterial.roughness = THREE.MathUtils.clamp(
          clonedMaterial.roughness * 0.32 + paletteEntry.roughness * 0.92,
          0.08,
          0.68,
        );
        clonedMaterial.metalness = THREE.MathUtils.clamp(
          clonedMaterial.metalness * 0.3 + paletteEntry.metalness,
          0.22,
          0.92,
        );

        return clonedMaterial;
      });

      object.material = Array.isArray(object.material)
        ? remappedMaterials
        : remappedMaterials[0];
      meshIndex += 1;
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
    scaleRef.current = initialTransform.scale;
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) {
      return;
    }

    const progress = scrollProgress.get();
    const eased = easeInOutCubic(progress);
    const settle = 1 - eased;
    const time = performance.now() * 0.001;
    const damp = 1 - Math.exp(-delta * 4);

    targetPosition.current.set(
      THREE.MathUtils.lerp(0.45, -0.25, eased),
      THREE.MathUtils.lerp(-0.35, 1.85, eased),
      THREE.MathUtils.lerp(-1.6, -5.8, eased),
    );
    targetPosition.current.x += Math.sin(time * 0.55) * 0.12 * settle;
    targetPosition.current.y += Math.cos(time * 0.62) * 0.1 * settle;

    targetRotation.current.set(
      THREE.MathUtils.lerp(-0.26, -0.42, eased) + Math.sin(time * 0.4) * 0.03 * settle,
      THREE.MathUtils.lerp(0.86, -0.12, eased) + Math.cos(time * 0.35) * 0.05 * settle,
      THREE.MathUtils.lerp(0.18, -0.22, eased),
    );

    groupRef.current.position.lerp(targetPosition.current, damp);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotation.current.x, damp);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotation.current.y, damp);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotation.current.z, damp);

    scaleRef.current = THREE.MathUtils.lerp(scaleRef.current, THREE.MathUtils.lerp(1.18, 0.82, eased), damp);
    groupRef.current.scale.setScalar(scaleRef.current);
  });

  return (
    <group ref={groupRef}>
      <group position={centeredOffset}>
        <primitive object={clonedScene} />
      </group>
    </group>
  );
}

function easeInOutCubic(value: number) {
  return value < 0.5
    ? 4 * value * value * value
    : 1 - Math.pow(-2 * value + 2, 3) / 2;
}

useGLTF.preload(HOME_INTRO_MODEL_URL);
