"use client";

import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { pointer } from "@/lib/pointerStore";
import { lerp } from "@/lib/utils";

/* ----------------------------------------------------------------------------
 * GridScene
 *
 * A layered lattice of nodes + connecting lines that reads as an abstract
 * power grid / data network. The whole structure recedes into Z so scrolling
 * flies the camera "through the grid"; the pointer adds a restrained parallax
 * tilt. Node brightness ripples in a slow travelling wave to suggest energy
 * flow. Rendering cost is bounded (≈ 600 points, ≈ 1k line segments) and the
 * point material does its own depth fade so the far layers dissolve cleanly.
 * -------------------------------------------------------------------------- */

const COLS = 14;
const ROWS = 8;
const LAYERS = 5;
const SPACING_X = 1.55;
const SPACING_Y = 1.45;
const LAYER_GAP = 3.2;
const ACCENT_RATIO = 0.09; // share of nodes tinted magenta

const nodeVertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPointerX;
  attribute float aPhase;
  attribute float aAccent;
  varying float vAlpha;
  varying float vAccent;
  varying float vBright;

  void main() {
    vAccent = aAccent;

    // Per-node pulse + a travelling brightness wave across the lattice.
    float pulse = 0.55 + 0.45 * sin(uTime * 1.4 + aPhase);
    float wave = sin(position.z * 0.5 + position.x * 0.16 + uTime * 0.9);
    // Subtle "light follows the cursor": nodes near the pointer's x lift.
    float follow = smoothstep(2.6, 0.0, abs(position.x * 0.18 - uPointerX * 1.6));
    vBright = clamp(0.32 + 0.3 * wave + 0.22 * follow, 0.1, 0.95) * pulse;

    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;

    float depth = -mv.z;
    vAlpha = smoothstep(34.0, 4.0, depth);
    // Clamp the sprite size so near nodes can never balloon and saturate the
    // frame — keeps the scene a calm backdrop at every scroll position.
    float size = uSize * (0.55 + pulse * 0.5) * (170.0 / depth);
    gl_PointSize = clamp(size, 1.0, 26.0);
  }
`;

const nodeFragment = /* glsl */ `
  uniform vec3 uColorA; // cyan
  uniform vec3 uColorB; // magenta
  varying float vAlpha;
  varying float vAccent;
  varying float vBright;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.0, d);
    float glow = smoothstep(0.5, 0.16, d);
    vec3 col = mix(uColorA, uColorB, vAccent) * (0.35 + core * 0.75) * vBright;
    float alpha = (glow * 0.4 + core * 0.8) * vAlpha;
    gl_FragColor = vec4(col, alpha);
  }
`;

interface BuiltScene {
  group: THREE.Group;
  material: THREE.ShaderMaterial;
}

function buildScene(): BuiltScene {
  const group = new THREE.Group();

  const count = COLS * ROWS * LAYERS;
  const positions = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  const accents = new Float32Array(count);

  // index helper for line construction
  const idx = (i: number, j: number, k: number) =>
    k * COLS * ROWS + j * COLS + i;

  let p = 0;
  for (let k = 0; k < LAYERS; k++) {
    for (let j = 0; j < ROWS; j++) {
      for (let i = 0; i < COLS; i++) {
        const jitter = 0.35;
        const x =
          (i - (COLS - 1) / 2) * SPACING_X + (Math.random() - 0.5) * jitter;
        const y =
          (j - (ROWS - 1) / 2) * SPACING_Y + (Math.random() - 0.5) * jitter;
        const z = -k * LAYER_GAP + (Math.random() - 0.5) * jitter;
        positions[p * 3] = x;
        positions[p * 3 + 1] = y;
        positions[p * 3 + 2] = z;
        phases[p] = Math.random() * Math.PI * 2;
        accents[p] = Math.random() < ACCENT_RATIO ? 1 : 0;
        p++;
      }
    }
  }

  // --- Points ---------------------------------------------------------------
  const pointGeo = new THREE.BufferGeometry();
  pointGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  pointGeo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  pointGeo.setAttribute("aAccent", new THREE.BufferAttribute(accents, 1));

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSize: { value: 8.0 },
      uPointerX: { value: 0 },
      uColorA: { value: new THREE.Color("#1fd6ff") },
      uColorB: { value: new THREE.Color("#c0497f") },
    },
    vertexShader: nodeVertex,
    fragmentShader: nodeFragment,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(pointGeo, material);
  points.frustumCulled = false;
  group.add(points);

  // --- Connecting lines (horizontal + vertical neighbours per layer) --------
  const linePositions: number[] = [];
  const pair = (a: number, b: number) => {
    linePositions.push(
      positions[a * 3],
      positions[a * 3 + 1],
      positions[a * 3 + 2],
      positions[b * 3],
      positions[b * 3 + 1],
      positions[b * 3 + 2],
    );
  };
  for (let k = 0; k < LAYERS; k++) {
    for (let j = 0; j < ROWS; j++) {
      for (let i = 0; i < COLS; i++) {
        if (i < COLS - 1) pair(idx(i, j, k), idx(i + 1, j, k));
        if (j < ROWS - 1) pair(idx(i, j, k), idx(i, j + 1, k));
      }
    }
  }
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(linePositions, 3),
  );
  const lineMat = new THREE.LineBasicMaterial({
    color: new THREE.Color("#1fd6ff"),
    transparent: true,
    // Normal (non-additive) blending so overlapping lines near the camera
    // stay faint instead of accumulating into a bright wash.
    opacity: 0.1,
    blending: THREE.NormalBlending,
    depthWrite: false,
  });
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  lines.frustumCulled = false;
  group.add(lines);

  return { group, material };
}

export default function GridScene({ paused = false }: { paused?: boolean }) {
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const spinRef = useRef(0);

  const { group, material } = useMemo(() => buildScene(), []);

  // Dispose GPU resources on unmount.
  useMemo(() => {
    return () => {
      group.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = (mesh as unknown as { material?: THREE.Material }).material;
        if (mat) mat.dispose();
      });
    };
  }, [group]);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;

    // Always render at least a lit static frame; only animate when allowed.
    if (paused) {
      material.uniforms.uTime.value = 1.2;
      return;
    }

    const d = Math.min(delta, 0.05); // clamp on tab refocus

    material.uniforms.uTime.value += d;
    material.uniforms.uPointerX.value = lerp(
      material.uniforms.uPointerX.value,
      pointer.smoothX,
      0.06,
    );

    // Smooth the raw pointer for buttery parallax.
    pointer.smoothX += (pointer.x - pointer.smoothX) * 0.05;
    pointer.smoothY += (pointer.y - pointer.smoothY) * 0.05;

    // Slow continuous drift + pointer-driven parallax tilt.
    spinRef.current += d * 0.02;
    g.rotation.y = lerp(g.rotation.y, pointer.smoothX * 0.16 + Math.sin(spinRef.current) * 0.05, 0.06);
    g.rotation.x = lerp(g.rotation.x, pointer.smoothY * -0.1, 0.06);

    // Scroll dollies the camera toward the lattice and pans down, but it stays
    // in FRONT of the nearest layer (z=0) so it never flies into the additive
    // node cloud (which would saturate and wash out foreground content).
    const targetZ = lerp(8.6, 5.2, pointer.scroll);
    const targetY = lerp(0.3, -2.6, pointer.scroll);
    camera.position.z = lerp(camera.position.z, targetZ, 0.05);
    camera.position.y = lerp(camera.position.y, targetY, 0.05);
    camera.lookAt(0, 0, -4);
  });

  return <primitive ref={groupRef} object={group} />;
}
