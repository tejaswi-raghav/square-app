"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { color } from "@/design/tokens";

export type Mood = "studio" | "night";

/**
 * Warm studio: one large softbox key, a strip rim and a low fill, all generated in-scene
 * (no HDR downloads). "night" is the closing shot: a single narrow key on near-black.
 */
export function Lights({ mood = "studio" }: { mood?: Mood }) {
  const night = mood === "night";
  return (
    <>
      <ambientLight intensity={night ? 0.08 : 0.35} color={color.claro} />
      <directionalLight
        position={night ? [-6, 14, 4] : [8, 14, 9]}
        intensity={night ? 3.2 : 2.1}
        color={night ? color.claro : color.paper}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
      />
      {!night && <directionalLight position={[-10, 6, -6]} intensity={0.55} color={color.coloradoClaro} />}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={night ? 0.6 : 2.2} color={color.paper} position={[4, 6, 6]} scale={[10, 6, 1]} />
        <Lightformer form="rect" intensity={night ? 0.4 : 1.2} color={color.coloradoClaro} position={[-8, 2, -4]} rotation-y={Math.PI / 2} scale={[12, 1.5, 1]} />
        {!night && <Lightformer form="rect" intensity={0.6} color={color.claro} position={[0, -4, 6]} scale={[14, 4, 1]} />}
      </Environment>
    </>
  );
}

/** Pulls the camera back on tall, narrow screens so the object always fits. */
export function Fit() {
  useFrame(({ camera, size }) => {
    const aspect = size.width / Math.max(1, size.height);
    const zoom = Math.min(1, Math.max(0.5, aspect / 1.3));
    if (Math.abs(camera.zoom - zoom) > 0.001) {
      camera.zoom = zoom;
      camera.updateProjectionMatrix();
    }
  });
  return null;
}

/** Moves the camera smoothly toward a target position and look-at point. */
export function CameraRig({ pos, look, speed = 3 }: { pos: React.RefObject<THREE.Vector3>; look: React.RefObject<THREE.Vector3>; speed?: number }) {
  const { camera } = useThree();
  const curLook = useRef(new THREE.Vector3().copy(look.current));
  useFrame((_, dt) => {
    const k = 1 - Math.exp(-speed * dt);
    camera.position.lerp(pos.current, k);
    curLook.current.lerp(look.current, k);
    camera.lookAt(curLook.current);
  });
  return null;
}

export function Studio({
  children,
  mood = "studio",
  camera = [10, 9, 14],
  fov = 30,
  shadowY = -3.92, // base of the device at DEVICE_SCALE (see Kit.tsx)
  onCreated,
  className,
}: {
  children: React.ReactNode;
  mood?: Mood;
  camera?: [number, number, number];
  fov?: number;
  shadowY?: number;
  onCreated?: () => void;
  className?: string;
}) {
  return (
    <Canvas
      className={className}
      shadows="soft"
      dpr={[1, 1.75]}
      camera={{ position: camera, fov, near: 0.5, far: 120 }}
      gl={{ antialias: true, powerPreference: "high-performance", toneMapping: THREE.AgXToneMapping, toneMappingExposure: mood === "night" ? 1.0 : 1.15 }}
      onCreated={() => onCreated?.()}
    >
      <Suspense fallback={null}>
        <Fit />
        <Lights mood={mood} />
        {children}
        <ContactShadows position={[0, shadowY - 0.01, 0]} opacity={mood === "night" ? 0.7 : 0.45} scale={40} blur={2.6} far={10} resolution={512} color={color.oscuro} />
      </Suspense>
    </Canvas>
  );
}
