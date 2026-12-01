"use client";
/* eslint-disable react-hooks/immutability -- three.js scene objects, materials and overlay DOM nodes are mutated imperatively inside the R3F render loop (useFrame), which is how R3F is meant to be driven; nothing here is React state. */
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { color, editions, type Edition } from "@/design/tokens";

/**
 * The three edition environments as real geometry: one terrain mesh that morphs between sandstone
 * mesas (CL), a red canyon (CM) and a volcanic field (OS), under a graded sky with fog, a low sun
 * and drifting dust. Switching edition crossfades everything; the camera and device stay put.
 */

// ---- deterministic value noise ----
function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function noise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x: number, y: number, oct = 5) {
  let f = 0, amp = 0.5, freq = 1;
  for (let i = 0; i < oct; i++) {
    f += amp * noise(x * freq, y * freq);
    freq *= 2.03;
    amp *= 0.5;
  }
  return f;
}
const sstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Ground level under the device. */
export const GROUND_Y = -3.2;

// Buttes and mesas: [x, z, radius x, radius z, height]
const MESAS: Array<[number, number, number, number, number]> = [
  [-46, -78, 13, 7, 24],
  [-20, -96, 6, 5, 30],
  [22, -84, 16, 8, 21],
  [58, -70, 7, 5, 27],
  [86, -104, 18, 9, 19],
  [-84, -100, 10, 6, 22],
];

type Landform = Edition["env"]["landform"];
function height(kind: Landform, x: number, z: number) {
  const n = fbm(x * 0.05, z * 0.05);
  switch (kind) {
    case "mesas": {
      let h = n * 1.6 + fbm(x * 0.25, z * 0.25, 3) * 0.35;
      for (const [cx, cz, rx, rz, H] of MESAS) {
        const d = Math.hypot((x - cx) / rx, (z - cz) / rz) + (fbm(x * 0.18, z * 0.18, 3) - 0.5) * 0.5;
        const cliff = 1 - sstep(0.9, 1.0, d); // sheer walls, flat top
        const talus = 1 - sstep(1.0, 1.9, d); // scree skirt
        h = Math.max(h, cliff * H + talus * H * 0.22 + fbm(x * 0.4, z * 0.4, 2) * cliff * 0.8);
      }
      return h;
    }
    case "canyon": {
      const mid = Math.sin(z * 0.035) * 14 + Math.sin(z * 0.011 + 1.3) * 10;
      const d = Math.abs(x - mid);
      const raw = sstep(9, 30, d + (n - 0.5) * 8) * 34;
      const step = 3.4;
      const terr = Math.floor(raw / step) * step + (raw % step) * 0.18; // sandstone strata
      return terr + n * 1.4 + Math.max(0, -z - 140) * 0.05;
    }
    case "volcanic": {
      const cone = (cx: number, cz: number, r: number, H: number) => {
        const d = Math.hypot(x - cx, z - cz) / r;
        return d < 1 ? H * (1 - d) ** 1.4 - (d < 0.18 ? (0.18 - d) * H * 1.2 : 0) : 0;
      };
      const ridges = 1 - Math.abs(fbm(x * 0.04, z * 0.04) * 2 - 1);
      return Math.max(cone(-34, -96, 46, 30), cone(48, -120, 54, 34)) + ridges * ridges * 6 + fbm(x * 0.35, z * 0.35, 3) * 1.1;
    }
  }
}

const SX = 300, SZ = 200, NX = 220, NZ = 150;

let cache: { geometry: THREE.PlaneGeometry; heights: Record<Landform, Float32Array> } | null = null;
function buildTerrain() {
  if (cache) return cache;
  const g = new THREE.PlaneGeometry(SX, SZ, NX, NZ);
  g.rotateX(-Math.PI / 2);
  g.translate(0, 0, -SZ / 2 + 24);
  const pos = g.attributes.position;
  const heights = {} as Record<Landform, Float32Array>;
  for (const e of editions) {
    const arr = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const dist = Math.hypot(x, z * 1.3);
      const keep = 0.04 + 0.96 * sstep(7, 34, dist); // a quiet clearing where the device stands
      arr[i] = GROUND_Y - 0.05 + height(e.env.landform, x, z) * keep;
    }
    heights[e.env.landform] = arr;
  }
  for (let i = 0; i < pos.count; i++) pos.setY(i, heights.mesas[i]);
  g.computeVertexNormals();
  cache = { geometry: g, heights };
  return cache;
}

const skyVert = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;
const skyFrag = /* glsl */ `
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSun; uniform vec3 uSunDir;
varying vec3 vDir;
void main() {
  float h = clamp(vDir.y, -0.2, 1.0);
  vec3 col = mix(uHorizon, uZenith, pow(smoothstep(0.0, 0.75, h), 0.7));
  float s = max(dot(normalize(vDir), normalize(uSunDir)), 0.0);
  col += uSun * (pow(s, 600.0) * 1.2 + pow(s, 12.0) * 0.18);
  // a faint warm band at the horizon, like a dusty lens
  col = mix(col, uHorizon * 1.04, smoothstep(0.08, 0.0, abs(h)) * 0.4);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

function dustSprite() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

export function Landscape({ edition, dust = true, shadowSize = 7 }: { edition: Edition; dust?: boolean; shadowSize?: number }) {
  const { scene } = useThree();
  const { geometry, heights } = useMemo(() => buildTerrain(), []);
  const terrain = useRef<THREE.Mesh>(null);
  const sun = useRef<THREE.DirectionalLight>(null);
  const amb = useRef<THREE.HemisphereLight>(null);
  const points = useRef<THREE.Points>(null);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: edition.env.ground, roughness: 0.97, metalness: 0, flatShading: true }), []);
  const sky = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: skyVert,
        fragmentShader: skyFrag,
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: {
          uZenith: { value: new THREE.Color(edition.env.zenith) },
          uHorizon: { value: new THREE.Color(edition.env.horizon) },
          uSun: { value: new THREE.Color(edition.env.sun) },
          uSunDir: { value: new THREE.Vector3(...edition.env.sunDir).normalize() },
        },
      }),
    // created once; uniforms are lerped every frame
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  const fog = useMemo(() => new THREE.Fog(edition.env.horizon, 30, 210), []); // eslint-disable-line react-hooks/exhaustive-deps
  const dustGeo = useMemo(() => {
    const n = 900;
    const p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      p[i * 3] = (hash(i, 1) - 0.5) * 60;
      p[i * 3 + 1] = GROUND_Y + hash(i, 2) * 9;
      p[i * 3 + 2] = (hash(i, 3) - 0.8) * 50;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    return g;
  }, []);
  const dustMat = useMemo(
    () => new THREE.PointsMaterial({ size: 0.09, map: dustSprite(), transparent: true, opacity: 0.45, depthWrite: false, color: edition.env.dust }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  const c = useRef({ k: 0 });

  useEffect(() => {
    scene.fog = fog;
    return () => {
      scene.fog = null;
    };
  }, [scene, fog]);

  useFrame((_, dt) => {
    const k = 1 - Math.exp(-2.4 * dt);
    const env = edition.env;
    const mesh = terrain.current;
    if (mesh) {
      const pos = mesh.geometry.attributes.position as THREE.BufferAttribute;
      const tgt = heights[env.landform];
      let moving = false;
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        const d = tgt[i] - y;
        if (Math.abs(d) > 0.01) {
          pos.setY(i, y + d * k);
          moving = true;
        }
      }
      if (moving) {
        pos.needsUpdate = true;
        c.current.k++;
        if (c.current.k % 3 === 0) mesh.geometry.computeVertexNormals();
      }
      (mesh.material as THREE.MeshStandardMaterial).color.lerp(new THREE.Color(env.ground), k);
    }
    const u = sky.uniforms;
    (u.uZenith.value as THREE.Color).lerp(new THREE.Color(env.zenith), k);
    (u.uHorizon.value as THREE.Color).lerp(new THREE.Color(env.horizon), k);
    (u.uSun.value as THREE.Color).lerp(new THREE.Color(env.sun), k);
    const sd = new THREE.Vector3(...env.sunDir).normalize();
    (u.uSunDir.value as THREE.Vector3).lerp(sd, k).normalize();
    fog.color.lerp(new THREE.Color(env.horizon), k);
    if (sun.current) {
      sun.current.color.lerp(new THREE.Color(env.sun), k);
      sun.current.intensity = THREE.MathUtils.lerp(sun.current.intensity, env.sunIntensity, k);
      sun.current.position.lerp(sd.clone().multiplyScalar(30), k);
    }
    if (amb.current) {
      amb.current.intensity = THREE.MathUtils.lerp(amb.current.intensity, env.ambient * 2.2, k);
      amb.current.color.lerp(new THREE.Color(env.zenith).lerp(new THREE.Color(color.paper), 0.5), k);
      amb.current.groundColor.lerp(new THREE.Color(env.ground), k);
    }
    dustMat.color.lerp(new THREE.Color(env.dust), k);
    const p = points.current;
    if (p) {
      const a = p.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < a.count; i++) {
        let x = a.getX(i) + dt * (0.6 + hash(i, 4) * 0.8);
        if (x > 30) x -= 60;
        a.setX(i, x);
        a.setY(i, a.getY(i) + Math.sin(x * 0.3 + i) * dt * 0.05);
      }
      a.needsUpdate = true;
    }
  });

  return (
    <>
      <mesh geometry={useMemo(() => new THREE.SphereGeometry(400, 32, 16), [])} material={sky} />
      <mesh ref={terrain} geometry={geometry} material={mat} receiveShadow />
      <hemisphereLight ref={amb} intensity={edition.env.ambient * 2.2} />
      <directionalLight
        ref={sun}
        position={new THREE.Vector3(...edition.env.sunDir).normalize().multiplyScalar(30)}
        intensity={edition.env.sunIntensity}
        color={edition.env.sun}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
        shadow-normalBias={0.02}
        shadow-camera-left={-shadowSize}
        shadow-camera-right={shadowSize}
        shadow-camera-top={shadowSize}
        shadow-camera-bottom={-shadowSize}
        shadow-camera-near={1}
        shadow-camera-far={80}
      />
      {dust && <points ref={points} geometry={dustGeo} material={dustMat} />}
    </>
  );
}
