"use client";
import { Suspense, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { color } from "@/design/tokens";

/**
 * A lamp-lit schematic of one α4β2 nicotinic receptor sitting in a cell membrane. It is a teaching
 * model: subunit shapes, sizes, ion counts and the dopamine read-out are illustrative, not measured.
 *
 * `beat` (0..3, fractional while scrolling) drives four states:
 *   0 nothing bound: closed · 1 nicotine: wide open · 2 varenicline: part-way · 3 varenicline holds the
 *   site while nicotine arrives and cannot bind.
 */
export type ReceptorFrame = { beat: number };

const KINDS = ["a4", "b2", "a4", "b2", "b2"] as const;
// openness per beat, matching the schematic cases on the page
const OPEN = [0.04, 1, 0.45, 0.5];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Deterministic jitter, so the membrane is the same on every render. */
const rand = (i: number) => {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};
const at = (arr: number[], b: number) => {
  const i = Math.min(arr.length - 2, Math.max(0, Math.floor(b)));
  const t = THREE.MathUtils.smoothstep(b - i, 0, 1);
  return lerp(arr[i], arr[i + 1], t);
};

export function ReceptorStage({ frame, compact, onReady }: { frame: React.RefObject<ReceptorFrame>; compact: boolean; onReady?: () => void }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 6, 22], fov: 30, near: 0.3, far: 200 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: THREE.AgXToneMapping, toneMappingExposure: 1.1 }}
      onCreated={() => onReady?.()}
    >
      <Suspense fallback={null}>
        <fog attach="fog" args={[color.oscuro, 22, 46]} />
        <hemisphereLight intensity={0.35} color={color.claro} groundColor={color.oscuro} />
        {/* one warm lamp from high right, a cool rim behind: the lantern-lit room of the street at night */}
        <spotLight position={[10, 16, 8]} angle={0.5} penumbra={0.8} intensity={420} color={color.paper} castShadow shadow-mapSize={[1024, 1024]} />
        <directionalLight position={[-12, 4, -10]} intensity={1.4} color={color.coloradoClaro} />
        <Environment resolution={64} frames={1}>
          <Lightformer form="rect" intensity={1.6} color={color.paper} position={[8, 10, 6]} scale={[6, 6, 1]} />
          <Lightformer form="rect" intensity={0.8} color={color.coloradoClaro} position={[-10, 2, -6]} rotation-y={Math.PI / 2} scale={[10, 3, 1]} />
        </Environment>
        <Rig frame={frame} compact={compact} />
        <Membrane />
        <Pentamer frame={frame} />
        <Ligands frame={frame} />
        <Ions frame={frame} />
        <Sparkles count={40} scale={[30, 16, 20]} size={1.6} speed={0.12} opacity={0.35} color={color.claro} />
        <ContactShadows position={[0, -4.2, 0]} opacity={0.35} scale={40} blur={3} far={6} color={color.oscuro} />
      </Suspense>
    </Canvas>
  );
}

/** A slow camera that settles closer as the story moves from the whole receptor to the binding site. */
function Rig({ frame, compact }: { frame: React.RefObject<ReceptorFrame>; compact: boolean }) {
  const cur = useRef(new THREE.Vector3(0, 6, 24));
  const look = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera, clock }, dt) => {
    const b = frame.current?.beat ?? 0;
    const dist = (compact ? 1.45 : 1) * at([24, 17, 18, 16], b);
    const az = at([-0.5, 0.15, -0.25, 0.35], b) + Math.sin(clock.elapsedTime * 0.15) * 0.05;
    const el = at([0.32, 0.22, 0.26, 0.3], b);
    const want = new THREE.Vector3(Math.sin(az) * Math.cos(el) * dist, Math.sin(el) * dist + 1.2, Math.cos(az) * Math.cos(el) * dist);
    cur.current.lerp(want, 1 - Math.exp(-3 * dt));
    camera.position.copy(cur.current);
    look.set(0, at([0.6, 1.2, 1.2, 1.6], b), 0);
    camera.lookAt(look);
  });
  return null;
}

/** Lipid bilayer: two leaflets of heads with tails, cut to a disc, a hole left for the receptor. */
function Membrane() {
  const heads = useRef<THREE.InstancedMesh>(null);
  const tails = useRef<THREE.InstancedMesh>(null);
  const spots = useMemo(() => {
    const out: Array<[number, number, number]> = [];
    const step = 0.62;
    for (let x = -13; x <= 13; x += step)
      for (let z = -9; z <= 9; z += step * 0.866) {
        const ox = (Math.round(z / (step * 0.866)) % 2) * (step / 2);
        const px = x + ox;
        const r = Math.hypot(px, z * 1.35);
        if (r > 13 || Math.hypot(px, z) < 2.35) continue;
        out.push([px + (rand(out.length) - 0.5) * 0.08, z + (rand(out.length + 999) - 0.5) * 0.08, r]);
      }
    return out;
  }, []);
  const count = spots.length * 2;
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const h = heads.current, t = tails.current;
    if (!h || !t) return;
    let i = 0;
    for (const [x, z] of spots) {
      for (const side of [1, -1]) {
        m.makeTranslation(x, side * 1.25 - 1.6, z);
        h.setMatrixAt(i, m);
        m.makeTranslation(x, side * 0.62 - 1.6, z);
        t.setMatrixAt(i, m);
        i++;
      }
    }
    h.instanceMatrix.needsUpdate = true;
    t.instanceMatrix.needsUpdate = true;
  }, [spots]);
  return (
    <group>
      <instancedMesh ref={heads} args={[undefined, undefined, count]} castShadow receiveShadow>
        <sphereGeometry args={[0.27, 12, 10]} />
        <meshStandardMaterial color={color.claro} roughness={0.55} metalness={0.05} />
      </instancedMesh>
      <instancedMesh ref={tails} args={[undefined, undefined, count]}>
        <cylinderGeometry args={[0.07, 0.05, 1.05, 6]} />
        <meshStandardMaterial color={color.maduro} roughness={0.8} />
      </instancedMesh>
    </group>
  );
}

/** Five subunits around a pore. They lean apart as the channel opens. */
function Pentamer({ frame }: { frame: React.RefObject<ReceptorFrame> }) {
  const subs = useRef<Array<THREE.Group | null>>([]);
  const pore = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => new THREE.CapsuleGeometry(0.78, 4.6, 8, 24), []);
  const mats = useMemo(
    () => ({
      a4: new THREE.MeshPhysicalMaterial({ color: color.accent, roughness: 0.38, metalness: 0.1, clearcoat: 0.6, clearcoatRoughness: 0.35, sheen: 0.6, sheenColor: new THREE.Color(color.paper) }),
      b2: new THREE.MeshPhysicalMaterial({ color: color.claro, roughness: 0.45, metalness: 0.05, clearcoat: 0.4, clearcoatRoughness: 0.4, sheen: 0.4, sheenColor: new THREE.Color(color.paper) }),
    }),
    [],
  );
  useFrame(() => {
    const open = at(OPEN, frame.current?.beat ?? 0);
    subs.current.forEach((g, i) => {
      if (!g) return;
      const a = (i / 5) * Math.PI * 2;
      const r = 1.02 + open * 0.42;
      g.position.set(Math.cos(a) * r, 0.9, Math.sin(a) * r);
      g.rotation.set(0, -a, 0);
      // lean outward at the top as the gate opens
      g.children[0].rotation.z = -0.12 + open * 0.2;
    });
    if (pore.current) {
      pore.current.scale.set(0.3 + open * 0.9, 1, 0.3 + open * 0.9);
      (pore.current.material as THREE.MeshBasicMaterial).opacity = 0.25 + open * 0.55;
    }
  });
  return (
    <group>
      {KINDS.map((k, i) => (
        <group key={i} ref={(el) => void (subs.current[i] = el)}>
          <mesh geometry={geo} material={mats[k]} castShadow receiveShadow />
        </group>
      ))}
      {/* glow down the open channel */}
      <mesh ref={pore} position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 6, 24, 1, true]} />
        <meshBasicMaterial color={color.coloradoClaro} transparent opacity={0.3} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

/** Binding sites sit at two α4–β2 interfaces. Molecules are small atom clusters. */
const SITES = [0.5, 2.5].map((k) => {
  const a = ((k + 0.5) / 5) * Math.PI * 2;
  return new THREE.Vector3(Math.cos(a) * 2.1, 2.2, Math.sin(a) * 2.1);
});
function Molecule({ tint, atoms }: { tint: string; atoms: Array<[number, number, number, number]> }) {
  return (
    <group>
      {atoms.map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <sphereGeometry args={[r, 20, 16]} />
          <meshPhysicalMaterial color={tint} roughness={0.25} clearcoat={1} emissive={tint} emissiveIntensity={0.18} />
        </mesh>
      ))}
    </group>
  );
}
const NIC: Array<[number, number, number, number]> = [
  [0, 0, 0, 0.24],
  [0.32, 0.12, 0, 0.2],
  [-0.28, 0.16, 0.1, 0.2],
  [0.1, -0.3, 0.12, 0.18],
  [-0.12, -0.18, -0.26, 0.16],
];
const VAR: Array<[number, number, number, number]> = [
  [0, 0, 0, 0.26],
  [0.36, 0.1, 0, 0.22],
  [-0.34, 0.12, 0.06, 0.22],
  [0.06, 0.38, 0.1, 0.18],
  [0.12, -0.34, -0.1, 0.2],
  [-0.2, -0.28, 0.24, 0.16],
];
function Ligands({ frame }: { frame: React.RefObject<ReceptorFrame> }) {
  const nic = useRef<Array<THREE.Group | null>>([]);
  const vr = useRef<Array<THREE.Group | null>>([]);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock }) => {
    const b = frame.current?.beat ?? 0;
    const t = clock.elapsedTime;
    // nicotine: arrives in beat 0→1, leaves 1→2, comes back but is turned away in beat 3
    const nicIn = THREE.MathUtils.clamp(b <= 1 ? b : 2 - b, 0, 1);
    const nicReturn = THREE.MathUtils.clamp(b - 2.2, 0, 0.8) / 0.8;
    const varIn = THREE.MathUtils.clamp(b - 1.3, 0, 0.7) / 0.7;
    SITES.forEach((s, i) => {
      const n = nic.current[i];
      if (n) {
        const far = tmp.copy(s).multiplyScalar(3.2).setY(6 + i);
        if (nicIn > 0.01) {
          n.position.lerpVectors(far, s, THREE.MathUtils.smootherstep(nicIn, 0, 1));
        } else {
          // turned away: hovers outside the occupied site, jostled
          const hover = tmp.copy(s).multiplyScalar(2.5).setY(4.6 + i * 0.5);
          n.position.lerpVectors(far, hover, THREE.MathUtils.smootherstep(nicReturn, 0, 1));
          n.position.x += Math.sin(t * 3 + i) * 0.12 * nicReturn;
        }
        n.visible = nicIn > 0.01 || nicReturn > 0.01;
        n.rotation.set(t * 0.6 + i, t * 0.4, 0);
      }
      const v = vr.current[i];
      if (v) {
        const far = tmp.copy(s).multiplyScalar(3).setY(7 - i);
        v.position.lerpVectors(far, s, THREE.MathUtils.smootherstep(varIn, 0, 1));
        v.visible = varIn > 0.01;
        v.rotation.set(0, t * 0.5 + i, t * 0.3);
      }
    });
  });
  return (
    <group>
      {SITES.map((_, i) => (
        <group key={`n${i}`} ref={(el) => void (nic.current[i] = el)}>
          <Molecule tint={color.coloradoClaro} atoms={NIC} />
        </group>
      ))}
      {SITES.map((_, i) => (
        <group key={`v${i}`} ref={(el) => void (vr.current[i] = el)}>
          <Molecule tint={color.paper} atoms={VAR} />
        </group>
      ))}
    </group>
  );
}

/** Ions falling through the pore; how many depends on how far it is open. */
function Ions({ frame }: { frame: React.RefObject<ReceptorFrame> }) {
  const N = 90;
  const mesh = useRef<THREE.InstancedMesh>(null);
  const seeds = useMemo(() => Array.from({ length: N }, (_, i) => ({ phase: i / N, a: rand(i + 7) * Math.PI * 2, r: rand(i + 77) })), []);
  const m = useMemo(() => new THREE.Matrix4(), []);
  useFrame(({ clock }) => {
    const h = mesh.current;
    if (!h) return;
    const open = at(OPEN, frame.current?.beat ?? 0);
    const live = Math.round(N * Math.max(0, open - 0.05));
    const t = clock.elapsedTime;
    seeds.forEach((s, i) => {
      if (i >= live) {
        m.makeScale(0, 0, 0);
        h.setMatrixAt(i, m);
        return;
      }
      const y = 6 - (((t * (0.35 + open * 0.5) + s.phase) % 1) * 12);
      // funnel: wide above the membrane, narrow through the pore, spreading below
      const inPore = y < 3.6 && y > -2.6;
      const rr = inPore ? s.r * 0.3 * (0.4 + open) : s.r * (0.5 + Math.max(0, Math.abs(y - 0.5) - 3) * 0.5);
      m.makeTranslation(Math.cos(s.a + t * 0.3) * rr, y, Math.sin(s.a + t * 0.3) * rr);
      h.setMatrixAt(i, m);
    });
    h.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, N]}>
      <sphereGeometry args={[0.065, 10, 8]} />
      <meshBasicMaterial color={color.coloradoClaro} toneMapped={false} />
    </instancedMesh>
  );
}
