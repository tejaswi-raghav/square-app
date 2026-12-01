"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { PresentationControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { color } from "@/design/tokens";
import { Studio } from "./Studio";

export type Ligand = "rest" | "nicotine" | "partial";

/**
 * Simplified α4β2 nicotinic receptor, not to scale: five subunits around a central pore,
 * in the high-sensitivity (α4)2(β2)3 arrangement. Agonists bind at the two α4/β2 interfaces.
 * Opening lets ions flow into the neuron. A full agonist (nicotine) opens it fully;
 * a partial agonist opens it part-way and occupies the sites.
 */
const SUBUNITS: Array<"a4" | "b2"> = ["a4", "b2", "a4", "b2", "b2"];
const OPEN: Record<Ligand, number> = { rest: 0, nicotine: 1, partial: 0.4 };

function Ions({ open }: { open: React.RefObject<number> }) {
  const count = 60;
  const mesh = useRef<THREE.InstancedMesh>(null);
  const seeds = useMemo(() => Array.from({ length: count }, (_, i) => ({ phase: i / count, a: (i * 2.399) % (Math.PI * 2), r: 0.12 + ((i * 37) % 10) / 40 })), []);
  const m = useMemo(() => new THREE.Object3D(), []);
  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const o = open.current ?? 0;
    const visible = Math.round(count * o);
    seeds.forEach((s, i) => {
      const t = (s.phase + clock.elapsedTime * 0.35) % 1;
      const y = 3.2 - t * 6.4;
      const show = i < visible;
      m.position.set(Math.cos(s.a) * s.r * (0.6 + o), y, Math.sin(s.a) * s.r * (0.6 + o));
      m.scale.setScalar(show ? 1 : 0.0001);
      m.rotation.set(t * 4, t * 3, 0);
      m.updateMatrix();
      mesh.current!.setMatrixAt(i, m.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <boxGeometry args={[0.14, 0.14, 0.14]} />
      <meshStandardMaterial color={color.paper} roughness={0.6} />
    </instancedMesh>
  );
}

function Receptor({ ligand }: { ligand: Ligand }) {
  const open = useRef(0);
  const subs = useRef<Array<THREE.Group | null>>([]);
  const ligands = useRef<Array<THREE.Mesh | null>>([]);
  const target = OPEN[ligand];
  useFrame((_, dt) => {
    open.current = THREE.MathUtils.damp(open.current, target, 3, dt);
    const o = open.current;
    subs.current.forEach((g, i) => {
      if (!g) return;
      const a = (i / 5) * Math.PI * 2;
      const r = 1.15 + o * 0.38;
      g.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      g.rotation.set(0, -a, o * 0.12);
    });
    ligands.current.forEach((l) => {
      if (!l) return;
      const s = THREE.MathUtils.damp(l.scale.x, ligand === "rest" ? 0.0001 : 1, 6, dt);
      l.scale.setScalar(s);
    });
  });
  // Binding sites sit at the interfaces between subunit 0|1 and 2|3 (α4 then β2).
  const sites = [0.5, 2.5].map((k) => (k / 5) * Math.PI * 2);
  return (
    <group rotation={[0.35, 0.4, 0]}>
      {SUBUNITS.map((s, i) => (
        <group key={i} ref={(g) => void (subs.current[i] = g)}>
          <RoundedBox args={[1.05, 4.6, 1.05]} radius={0.12} smoothness={3} castShadow>
            <meshStandardMaterial color={s === "a4" ? color.coloradoClaro : color.claro} roughness={0.55} />
          </RoundedBox>
        </group>
      ))}
      {sites.map((a, i) => (
        <mesh key={i} ref={(m) => void (ligands.current[i] = m)} position={[Math.cos(a) * 2.25, 1.2, Math.sin(a) * 2.25]} scale={0.0001}>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial color={ligand === "partial" ? color.coloradoMaduro : color.paper} roughness={0.4} />
        </mesh>
      ))}
      {/* cell membrane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]}>
        <ringGeometry args={[2.1, 6.5, 64]} />
        <meshStandardMaterial color={color.maduro} roughness={1} transparent opacity={0.55} side={THREE.DoubleSide} />
      </mesh>
      <Ions open={open} />
    </group>
  );
}

export function ReceptorScene({ ligand, onReady }: { ligand: Ligand; onReady?: () => void }) {
  return (
    <Studio mood="night" camera={[0, 4, 15]} fov={32} onCreated={onReady} shadowY={-3}>
      <PresentationControls global={false} cursor speed={1.5} polar={[-0.4, 0.4]} azimuth={[-Infinity, Infinity]}>
        <Receptor ligand={ligand} />
      </PresentationControls>
    </Studio>
  );
}
