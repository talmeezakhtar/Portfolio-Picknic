"use client";

// Butterflies that drift across the picnic and leaves that fall onto the cloth.
// Everything is spawned around the camera, so there is always a little life on screen.

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { cam } from "../camera";
import { Leaf } from "./Models3D";
import { restOn } from "./clothSurface";

const WINGS = [
  { base: "#f28c28", tip: "#c4470f", edge: "#1c1a17", spot: "#fff6e0" }, // monarch orange
  { base: "#7fb7ff", tip: "#2347c9", edge: "#16224f", spot: "#e8f1ff" }, // blue
  { base: "#fff07a", tip: "#f2c230", edge: "#3b2a10", spot: "#ffffff" }, // brimstone yellow
  { base: "#ffd1e0", tip: "#ef8fae", edge: "#5a1f33", spot: "#ffffff" }, // pink
];

function wingTexture(c: (typeof WINGS)[number]) {
  const s = 256;
  const cv = document.createElement("canvas");
  cv.width = cv.height = s;
  const g = cv.getContext("2d")!;
  const shape = () => {
    g.beginPath();
    // upper wing (forewing)
    g.moveTo(8, 128);
    g.bezierCurveTo(30, 20, 180, -10, 240, 40);
    g.bezierCurveTo(250, 90, 200, 120, 120, 128);
    // lower wing (hindwing)
    g.bezierCurveTo(190, 150, 210, 230, 150, 246);
    g.bezierCurveTo(90, 250, 30, 200, 8, 128);
    g.closePath();
  };
  const grad = g.createRadialGradient(20, 128, 10, 120, 100, 240);
  grad.addColorStop(0, c.base);
  grad.addColorStop(1, c.tip);
  shape();
  g.fillStyle = grad;
  g.fill();
  // veins
  g.strokeStyle = c.edge;
  g.globalAlpha = 0.55;
  g.lineWidth = 3;
  for (const [x, y] of [
    [200, 40],
    [215, 85],
    [160, 115],
    [170, 200],
    [120, 230],
  ]) {
    g.beginPath();
    g.moveTo(12, 128);
    g.quadraticCurveTo((12 + x) / 2, (128 + y) / 2 + 8, x, y);
    g.stroke();
  }
  g.globalAlpha = 1;
  // dark border with white spots
  shape();
  g.lineWidth = 16;
  g.strokeStyle = c.edge;
  g.stroke();
  g.fillStyle = c.spot;
  for (let i = 0; i < 9; i++) {
    const a = -1.1 + i * 0.3;
    g.beginPath();
    g.arc(128 + Math.cos(a) * 110, 120 + Math.sin(a) * 95, 4, 0, Math.PI * 2);
    g.fill();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

type Fly = { active: boolean; next: number; x: number; z: number; a: number; speed: number; seed: number; born: number };

function Butterfly({ unit, idx, still }: { unit: number; idx: number; still: boolean }) {
  const colors = WINGS[idx % WINGS.length];
  const tex = useMemo(() => wingTexture(colors), [colors]);
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(1, 1);
    g.rotateX(-Math.PI / 2);
    g.translate(0.5, 0, 0); // hinge at the body
    return g;
  }, []);
  const group = useRef<THREE.Group>(null);
  const left = useRef<THREE.Mesh>(null);
  const right = useRef<THREE.Mesh>(null);
  const st = useRef<Fly>({ active: false, next: 2 + idx * 6, x: 0, z: 0, a: 0, speed: 0, seed: Math.random() * 10, born: 0 });

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const f = st.current;
    const upp = 1 / (cam.vh / 14.42);
    const cx = cam.x * upp;
    const cz = cam.y * upp;
    const halfW = ((cam.vw / cam.vh) * 14.42) / 2;
    const halfH = 14.42 / 2;
    if (still) {
      g.visible = false;
      return;
    }
    if (!f.active) {
      g.visible = false;
      if (t < f.next) return;
      // enter from a random side, heading roughly across the screen
      const side = Math.floor(Math.random() * 4);
      f.x = cx + (side === 0 ? -halfW - 1 : side === 1 ? halfW + 1 : (Math.random() - 0.5) * halfW * 1.6);
      f.z = cz + (side === 2 ? -halfH - 1 : side === 3 ? halfH + 1 : (Math.random() - 0.5) * halfH * 1.6);
      f.a = Math.atan2(cx - f.x + (Math.random() - 0.5) * 4, cz - f.z + (Math.random() - 0.5) * 4);
      f.speed = (1.4 + Math.random() * 0.8) * unit;
      f.active = true;
      f.born = t;
    }
    // wander
    f.a += Math.sin(t * 0.8 + f.seed) * dt * 1.1;
    f.x += Math.sin(f.a) * f.speed * dt;
    f.z += Math.cos(f.a) * f.speed * dt;
    const flap = Math.abs(Math.sin(t * 13 + f.seed));
    const y = (3.2 + Math.sin(t * 1.2 + f.seed) * 0.9) * unit + flap * 0.15 * unit;
    g.position.set(f.x, y, f.z);
    g.rotation.set(Math.sin(t * 2 + f.seed) * 0.15, f.a, 0);
    g.visible = true;
    const open = 0.25 + flap * 1.15;
    if (left.current) left.current.rotation.z = Math.PI - open;
    if (right.current) right.current.rotation.z = open;
    // gone off screen? rest a while, then come back
    if (Math.abs(f.x - cx) > halfW + 3 || Math.abs(f.z - cz) > halfH + 3) {
      if (t - f.born > 2) {
        f.active = false;
        f.next = t + 5 + Math.random() * 9;
      }
    }
  });

  const s = unit * 0.95;
  return (
    <group ref={group} visible={false} scale={s}>
      <mesh castShadow position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <capsuleGeometry args={[0.06, 0.55, 4, 8]} />
        <meshStandardMaterial color="#1c1a17" roughness={0.6} />
      </mesh>
      {/* the textures are drawn as one right wing; the left is the mirror */}
      <mesh ref={right} geometry={geo} castShadow>
        <meshStandardMaterial map={tex} transparent alphaTest={0.4} side={THREE.DoubleSide} roughness={0.7} />
      </mesh>
      <mesh ref={left} geometry={geo} castShadow>
        <meshStandardMaterial map={tex} transparent alphaTest={0.4} side={THREE.DoubleSide} roughness={0.7} />
      </mesh>
    </group>
  );
}

type Fall = { state: "idle" | "fall" | "rest" | "gone"; next: number; x: number; y: number; z: number; seed: number; landed: number; spin: number };

const LEAF_COLORS = ["#4f8f3a", "#6aa84f", "#3f7a2f", "#c8862b", "#8fb24a", "#b55a2a"];

type Ground = {
  heightAt: (x: number, z: number) => number; // cloth height, presses included
  setObj: (slot: number, x: number, z: number, r: number, base: number) => void; // press the cloth flat under it
};

function FallingLeaf({ unit, idx, still, onLand, ground, slot }: { unit: number; idx: number; still: boolean; onLand: (x: number, z: number) => void; ground: Ground; slot: number }) {
  const group = useRef<THREE.Group>(null);
  const st = useRef<Fall>({ state: "idle", next: 1.5 + idx * 2.7, x: 0, y: 0, z: 0, seed: Math.random() * 10, landed: 0, spin: 0 });

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const f = st.current;
    if (still) {
      g.visible = false;
      return;
    }
    const upp = 1 / (cam.vh / 14.42);
    const cx = cam.x * upp;
    const cz = cam.y * upp;
    const halfW = ((cam.vw / cam.vh) * 14.42) / 2;
    const halfH = 14.42 / 2;

    if (f.state === "idle") {
      g.visible = false;
      if (t < f.next) return;
      f.x = cx + (Math.random() - 0.5) * halfW * 1.7;
      f.z = cz + (Math.random() - 0.5) * halfH * 1.5;
      f.y = 12 * unit;
      f.spin = (Math.random() - 0.5) * 3;
      f.state = "fall";
      g.scale.setScalar(unit * (0.45 + Math.random() * 0.25));
    }
    g.visible = true;
    if (f.state === "fall") {
      f.y -= (1.3 + Math.sin(t * 3 + f.seed) * 0.5) * unit * dt;
      f.x += Math.sin(t * 1.9 + f.seed) * 1.3 * unit * dt;
      f.z += Math.cos(t * 1.4 + f.seed) * 0.6 * unit * dt;
      g.rotation.set(Math.sin(t * 2.3 + f.seed) * 1.1, g.rotation.y + f.spin * dt, Math.cos(t * 1.7 + f.seed) * 0.9);
      const floor = restOn(ground.heightAt, f.x, f.z, g.scale.x * 1.0).y + 0.01 * unit;
      if (f.y <= floor) {
        f.y = floor;
        f.state = "rest";
        f.landed = t;
        onLand(f.x, f.z);
      }
    } else if (f.state === "rest") {
      const k = 1 - Math.exp(-dt * 6);
      // keep lying on the cloth as it moves under it
      const rest = restOn(ground.heightAt, f.x, f.z, g.scale.x * 1.0);
      f.y = rest.y + 0.01 * unit;
      ground.setObj(slot, f.x, f.z, g.scale.x * 1.0, rest.y);
      g.rotation.x += (0 - g.rotation.x) * k;
      g.rotation.z += (0 - g.rotation.z) * k;
      // lie on the cloth for a while, then shrink away
      const age = t - f.landed;
      if (age > 14) {
        g.scale.multiplyScalar(Math.exp(-dt * 4));
        if (g.scale.x < 0.02) {
          ground.setObj(slot, 0, 0, 0, 0);
          f.state = "idle";
          f.next = t + 3 + Math.random() * 6;
        }
      }
    }
    g.position.set(f.x, f.y, f.z);
  });

  return (
    <group ref={group} visible={false}>
      <Leaf color={LEAF_COLORS[idx % LEAF_COLORS.length]} />
    </group>
  );
}

export function Nature({
  unit,
  still,
  phone,
  onLand,
  ground,
  firstSlot,
}: {
  unit: number;
  still: boolean;
  phone: boolean;
  onLand: (x: number, z: number) => void;
  ground: Ground;
  firstSlot: number;
}) {
  const flies = phone ? 1 : 2;
  const leaves = phone ? 4 : 6;
  return (
    <>
      {Array.from({ length: flies }, (_, i) => (
        <Butterfly key={`b${i}`} idx={i} unit={unit} still={still} />
      ))}
      {Array.from({ length: leaves }, (_, i) => (
        <FallingLeaf key={`l${i}`} idx={i} unit={unit} still={still} onLand={onLand} ground={ground} slot={firstSlot + i} />
      ))}
    </>
  );
}
