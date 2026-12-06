"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { inkFragment, inkVertex } from "./ink-shader";

export type InkState = { progress: number; mouse: { x: number; y: number }; force: number };

function InkPlane({ state, lowPower }: { state: RefObject<InkState>; lowPower: boolean }) {
  const { size } = useThree();
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uMouseForce: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uInk: { value: new THREE.Color("#0b0b0a") },
      uOctaves: { value: lowPower ? 4 : 6 },
    }),
    [lowPower],
  );
  const material = useRef<THREE.ShaderMaterial>(null);

  useFrame((_, delta) => {
    const s = state.current;
    const m = material.current;
    if (!s || !m) return;
    const u = m.uniforms;
    const k = 1 - Math.pow(0.0015, delta); // interpolação independente de fps
    const mouse = u.uMouse.value as THREE.Vector2;
    mouse.x += (s.mouse.x - mouse.x) * k * 0.6;
    mouse.y += (s.mouse.y - mouse.y) * k * 0.6;
    u.uMouseForce.value += (s.force - u.uMouseForce.value) * k * 0.4;
    u.uProgress.value += (s.progress - u.uProgress.value) * k;
    u.uTime.value += delta;
    (u.uRes.value as THREE.Vector2).set(size.width, size.height);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={material} vertexShader={inkVertex} fragmentShader={inkFragment} uniforms={uniforms} transparent depthWrite={false} />
    </mesh>
  );
}

export default function InkCanvas({ state, lowPower }: { state: RefObject<InkState>; lowPower: boolean }) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={lowPower ? [1, 1.25] : [1, 1.75]}
      gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      orthographic
      camera={{ position: [0, 0, 1] }}
    >
      <InkPlane state={state} lowPower={lowPower} />
    </Canvas>
  );
}
