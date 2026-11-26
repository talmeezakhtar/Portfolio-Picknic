"use client";

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import * as THREE from "three";
import type { SceneId } from "../StampNav";
import { cam } from "../camera";
import { Nature } from "./Nature";
import { restOn, terrainAt } from "./clothSurface";
import {
  Cassette,
  IcedCoffee,
  Daisy,
  Headphones,
  Leaf,
  Microphone,
  Pencils,
  Sketchbook,
  Sunglasses,
  VinylRecord,
} from "./Models3D";

/* ------------------------------------------------------------------ *
 * Layout: props are pinned to sections of the page, so they scroll with
 * the content as if they were lying on the same tablecloth.
 * ------------------------------------------------------------------ */

type PropDef = {
  id: string;
  model: ReactNode;
  section: SceneId;
  fx: number; // 0..1 across the screen
  fy: number; // 0..1 down the section
  rot: number; // degrees around the vertical axis
  size: number;
  phone?: { fx: number; fy: number; size?: number }; // omit = hidden on phones
};

const PROPS: PropDef[] = [
  { id: "mic", model: <Microphone />, section: "hello", fx: 0.075, fy: 0.5, rot: -140, size: 1.05, phone: { fx: 0.16, fy: 0.17, size: 0.9 } },
  { id: "chai", model: <IcedCoffee />, section: "hello", fx: 0.865, fy: 0.36, rot: 0, size: 1.05, phone: { fx: 0.86, fy: 0.15, size: 0.8 } },
  { id: "daisy1", model: <Daisy />, section: "hello", fx: 0.12, fy: 0.2, rot: 10, size: 0.8 },
  { id: "leaf1", model: <Leaf color="#6aa84f" />, section: "hello", fx: 0.62, fy: 0.05, rot: 140, size: 0.8 },
  { id: "shades", model: <Sunglasses />, section: "hello", fx: 0.9, fy: 0.85, rot: -12, size: 1, phone: { fx: 0.8, fy: 0.92, size: 0.8 } },

  { id: "phones", model: <Headphones />, section: "work", fx: 0.9, fy: 0.22, rot: 25, size: 1.1, phone: { fx: 0.84, fy: 0.1, size: 0.85 } },
  { id: "pencils", model: <Pencils />, section: "work", fx: 0.08, fy: 0.42, rot: 62, size: 0.95, phone: { fx: 0.14, fy: 0.88, size: 0.8 } },
  { id: "cassette", model: <Cassette />, section: "work", fx: 0.92, fy: 0.75, rot: -18, size: 0.95 },
  { id: "daisy2", model: <Daisy petal="#ffd5e0" />, section: "work", fx: 0.07, fy: 0.85, rot: 30, size: 0.8 },

  { id: "vinyl", model: <VinylRecord />, section: "stage", fx: 0.07, fy: 0.3, rot: 0, size: 1, phone: { fx: 0.15, fy: 0.1, size: 0.75 } },
  { id: "leaf2", model: <Leaf />, section: "stage", fx: 0.92, fy: 0.18, rot: -30, size: 0.9 },
  { id: "daisy3", model: <Daisy />, section: "stage", fx: 0.94, fy: 0.7, rot: 0, size: 0.75, phone: { fx: 0.88, fy: 0.9, size: 0.8 } },

  { id: "sketchbook", model: <Sketchbook />, section: "sketches", fx: 0.92, fy: 0.3, rot: -14, size: 0.95, phone: { fx: 0.85, fy: 0.1, size: 0.7 } },
  { id: "leaf3", model: <Leaf color="#3f7a2f" />, section: "sketches", fx: 0.06, fy: 0.65, rot: 70, size: 0.8 },
  { id: "daisy4", model: <Daisy />, section: "sketches", fx: 0.1, fy: 0.2, rot: 20, size: 0.7 },

  { id: "phones2", model: <Headphones />, section: "kind", fx: 0.08, fy: 0.45, rot: -30, size: 0.95, phone: { fx: 0.15, fy: 0.9, size: 0.8 } },
  { id: "daisy5", model: <Daisy petal="#ffd5e0" />, section: "kind", fx: 0.93, fy: 0.7, rot: 0, size: 0.8, phone: { fx: 0.86, fy: 0.14, size: 0.85 } },

  { id: "chai2", model: <IcedCoffee />, section: "hi", fx: 0.92, fy: 0.25, rot: 0, size: 0.95, phone: { fx: 0.85, fy: 0.12, size: 0.75 } },
  { id: "leaf4", model: <Leaf color="#6aa84f" />, section: "hi", fx: 0.07, fy: 0.75, rot: 20, size: 0.9 },

  { id: "pencils2", model: <Pencils />, section: "colour", fx: 0.93, fy: 0.55, rot: -70, size: 0.95, phone: { fx: 0.15, fy: 0.1, size: 0.8 } },
  { id: "leaf5", model: <Leaf />, section: "colour", fx: 0.06, fy: 0.3, rot: 110, size: 0.8 },
];

/* camera: fixed tilt; "units per CSS pixel" comes straight from it */
const FOV = 30;
const CAM_UP = 26;
const CAM_BACK = 7;
const DIST = Math.hypot(CAM_UP, CAM_BACK);
const VIEW_H = 2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * DIST;

type Layout = { upp: number };

function useLayout(): RefObject<Layout> {
  const ref = useRef<Layout>({ upp: VIEW_H / 800 });
  useEffect(() => {
    const update = () => (ref.current.upp = VIEW_H / window.innerHeight);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return ref;
}

/** camera centre on the cloth, in world units */
function camCentre(upp: number) {
  return { x: cam.x * upp, z: cam.y * upp };
}

/* ------------------------------------------------------------------ *
 * Ripples: shared between the cloth shader and the props (so props hop)
 * ------------------------------------------------------------------ */

const MAX_RIPPLES = 8;
const MAX_OBJ = 28;
// objs: one slot per prop / fallen leaf: (x, z, footprint radius, resting height). radius 0 = not touching the cloth
type Ripples = { data: THREE.Vector4[]; next: number; ptr: THREE.Vector4; objs: THREE.Vector4[] };

// A press on fabric: the cloth dips under the fingertip, creases fan out towards it,
// then it slowly relaxes. No travelling waves, so it reads as cloth, not water.
function pressAt(age: number) {
  if (age < 0 || age > 2.6) return 0;
  const push = Math.min(1, age / 0.09);
  return push * push * (3 - 2 * push) * Math.exp(-age * 1.7);
}
function smooth(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
function waveAt(r: Ripples, x: number, z: number, t: number, u: number) {
  let h = 0;
  for (const v of r.data) {
    const pr = pressAt(t - v.z);
    if (pr <= 0) continue;
    const dx = x - v.x;
    const dz = z - v.y;
    const d = Math.hypot(dx, dz);
    const seed = (v.z * 13.7) % 6.283;
    const dent = -0.42 * u * Math.exp(-(d * d) / (0.8 * u * u));
    const creases = 0.16 * u * Math.sin(Math.atan2(dz, dx) * 7 + seed + d * 0.5 / u) * Math.exp(-d / (2.4 * u)) * smooth(0.35 * u, 1.3 * u, d);
    const bunch = 0.12 * u * Math.exp(-((d - 1.4 * u) ** 2) / (0.5 * u * u)); // fabric gathers in a soft ring
    h += v.w * pr * (dent + creases + bunch);
  }
  return h;
}

/* ------------------------------------------------------------------ *
 * The cloth: one big plane that follows the camera; the gingham pattern
 * is drawn in world space so it scrolls with the page.
 * ------------------------------------------------------------------ */

const NOISE_GLSL = /* glsl */ `
  float h11(float n) { return fract(sin(n * 127.1) * 43758.5453); }
  float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn1(float x) { float i = floor(x); float t = fract(x); t = t * t * (3.0 - 2.0 * t); return mix(h11(i), h11(i + 1.0), t); }
  float vn2(vec2 p) {
    vec2 i = floor(p); vec2 t = fract(p); t = t * t * (3.0 - 2.0 * t);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), t.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), t.x), t.y);
  }
`;

function Cloth({ ripples, unit, phone, layout }: { ripples: Ripples; unit: number; phone: boolean; layout: RefObject<Layout> }) {
  const mesh = useRef<THREE.Mesh>(null);
  const { size } = useThree();
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uU: { value: 1 },
      uCell: { value: 1 },
      uRip: { value: ripples.data },
      uPtr: { value: ripples.ptr },
      uObj: { value: ripples.objs },
    }),
    [ripples],
  );

  const material = useMemo(() => {
    const m = new THREE.MeshStandardMaterial({ roughness: 0.92, metalness: 0 });
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      const common = /* glsl */ `
        uniform float uTime; uniform float uU; uniform float uCell;
        uniform vec4 uRip[${MAX_RIPPLES}];
        uniform vec4 uPtr;
        uniform vec4 uObj[${MAX_OBJ}];
        varying vec2 vW;
        varying float vShade;
        float clothH(vec2 p){
          float h = 0.0;
          for (int i = 0; i < ${MAX_RIPPLES}; i++) {
            vec4 r = uRip[i];
            float age = uTime - r.z;
            if (age < 0.0 || age > 2.6) continue;
            float push = clamp(age / 0.09, 0.0, 1.0);
            float pr = push * push * (3.0 - 2.0 * push) * exp(-age * 1.7);
            vec2 dv = p - r.xy;
            float d = length(dv);
            float seed = mod(r.z * 13.7, 6.283);
            float dent = -0.42 * uU * exp(-(d * d) / (0.8 * uU * uU));
            float creases = 0.16 * uU * sin(atan(dv.y, dv.x) * 7.0 + seed + d * 0.5 / uU) * exp(-d / (2.4 * uU)) * smoothstep(0.35 * uU, 1.3 * uU, d);
            float bunch = 0.12 * uU * exp(-pow(d - 1.4 * uU, 2.0) / (0.5 * uU * uU));
            h += r.w * pr * (dent + creases + bunch);
          }
          // a soft dent under the cursor, like a fingertip on fabric
          float dp = distance(p, uPtr.xy);
          h -= uPtr.z * 0.2 * uU * exp(-dp * dp / (0.6 * uU * uU));
          // the cloth lies on grass: soft lumps of different sizes underneath
          vec2 g = p / uU;
          h += 0.045 * uU * sin(g.x * 1.7 + 0.6) * sin(g.y * 1.9 + 1.1);
          h += 0.025 * uU * sin(g.x * 3.3 + g.y * 2.1) * sin(g.y * 3.7 - g.x * 1.3);
          h += 0.012 * uU * sin(g.x * 7.1 + 1.7) * sin(g.y * 6.3 + 0.4);
          // creases from being folded in a drawer: thin ridges that fade in and out
          float c1 = pow(abs(sin(dot(g, vec2(0.83, 0.55)) * 0.32 + sin(g.y * 0.21) * 0.9)), 14.0);
          float c2 = pow(abs(sin(dot(g, vec2(-0.42, 0.91)) * 0.27 + sin(g.x * 0.17) * 1.1 + 1.7)), 16.0);
          h += 0.05 * uU * c1 * (0.5 + 0.5 * sin(g.x * 0.13 + 0.4));
          h += 0.045 * uU * c2 * (0.5 + 0.5 * sin(g.y * 0.11 + 2.1));
          // and a couple of long, lazy folds from being spread out
          h += 0.04 * uU * sin(p.x * 0.35 / uU + p.y * 0.12 / uU) * sin(p.y * 0.21 / uU + 1.3);
          // things lying on the cloth press it down under their weight, so nothing pokes through them
          for (int i = 0; i < ${MAX_OBJ}; i++) {
            vec4 o = uObj[i];
            if (o.z <= 0.0) continue;
            float d = distance(p, o.xy);
            float w = 1.0 - smoothstep(o.z * 0.75, o.z * 1.12, d);
            h = mix(h, min(h, o.w - 0.012 * uU), w);
          }
          return h;
        }
      `;
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\n" + common)
        .replace(
          "#include <beginnormal_vertex>",
          /* glsl */ `
          vec4 wp0 = modelMatrix * vec4(position, 1.0);
          vec2 pw = wp0.xz;
          float e = 0.08 * uU;
          float h0 = clothH(pw);
          float hx = clothH(pw + vec2(e, 0.0));
          float hz = clothH(pw + vec2(0.0, e));
          vec3 nW = normalize(vec3(-(hx - h0) / e, 1.0, -(hz - h0) / e));
          vec3 objectNormal = vec3(nW.x, -nW.z, nW.y);
          vW = pw;
          // extra light/shade on folds so ripples read clearly from above
          vShade = dot(nW, normalize(vec3(-0.55, 0.75, -0.4))) - dot(vec3(0.0, 1.0, 0.0), normalize(vec3(-0.55, 0.75, -0.4)));
          #ifdef USE_TANGENT
            vec3 objectTangent = vec3(tangent.xyz);
          #endif
          `,
        )
        .replace("#include <begin_vertex>", "vec3 transformed = vec3(position.xy, position.z + h0);");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nuniform float uCell; uniform float uU; varying vec2 vW; varying float vShade;\n" + NOISE_GLSL)
        .replace(
          "#include <color_fragment>",
          /* glsl */ `
          // ---- woven gingham: individual warp & weft yarns in a plain weave ----
          const float TPC = 14.0;                 // threads per check
          vec2 q = vW / uCell * TPC;              // thread space
          vec2 id = floor(q);
          vec2 f = fract(q);
          float warpRed = step(0.25, fract(floor(id.x / TPC) * 0.5));
          float weftRed = step(0.25, fract(floor(id.y / TPC) * 0.5));
          vec3 white = vec3(0.955, 0.935, 0.905);
          vec3 red = vec3(0.72, 0.065, 0.10);
          // every yarn is dyed a touch differently
          vec3 warpC = mix(white, red, warpRed) * (0.92 + 0.12 * h11(id.x));
          vec3 weftC = mix(white, red, weftRed) * (0.92 + 0.12 * h11(id.y + 31.0));
          // plain weave: warp and weft take turns on top
          bool warpTop = mod(id.x + id.y, 2.0) < 0.5;
          float px = sin(f.x * PI);
          float py = sin(f.y * PI);
          float across = warpTop ? px : py;       // round yarn cross-section
          float along = warpTop ? py : px;        // yarn dips where it goes under
          vec3 topC = warpTop ? warpC : weftC;
          vec3 underC = warpTop ? weftC : warpC;
          float shade = 0.6 + 0.4 * pow(across, 0.55) * (0.72 + 0.28 * pow(along, 0.6));
          // slubs: thicker / thinner bits along each yarn
          float s1 = vn1(warpTop ? q.y * 0.6 + id.x * 7.3 : q.x * 0.6 + id.y * 7.3);
          shade *= 0.93 + 0.12 * s1;
          vec3 woven = mix(underC * 0.5, topC * shade, smoothstep(0.02, 0.22, across));
          // cotton fuzz
          woven *= 0.95 + 0.09 * h21(floor(q * 5.0));
          // far away (threads smaller than a pixel) fade to the blended colour, no shimmer
          vec3 avg = (warpC + weftC) * 0.5 * 0.84;
          float tiny = smoothstep(0.28, 0.75, max(fwidth(q).x, fwidth(q).y));
          vec3 col = mix(woven, avg, tiny);
          // washed, uneven dye across the sheet
          col *= 0.95 + 0.07 * vn2(vW / (uCell * 3.0));
          // folds catch the light
          col *= 1.0 + clamp(vShade * 2.4, -0.45, 0.35);
          diffuseColor.rgb = pow(col, vec3(2.2));
          `,
        );
    };
    return m;
  }, [uniforms]);

  useFrame((state) => {
    const L = layout.current;
    if (!L || !mesh.current) return;
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uU.value = unit;
    uniforms.uCell.value = (phone ? 46 : 64) * L.upp;
    const c = camCentre(L.upp);
    mesh.current.position.set(c.x, 0, c.z);
    // fade the cursor dent in/out
    ripples.ptr.z += ((ripples.ptr.w > 0 ? 1 : 0) - ripples.ptr.z) * 0.12;
  });

  const w = (VIEW_H * size.width) / size.height;
  const seg = phone ? [70, 110] : [150, 120];
  return (
    <mesh ref={mesh} rotation={[-Math.PI / 2, 0, 0]} receiveShadow castShadow material={material}>
      <planeGeometry args={[w * 1.7, VIEW_H * 2.2, seg[0], seg[1]]} />
    </mesh>
  );
}

/** Taps on the bare cloth start a ripple; the mouse makes a soft dent */
function isOnCloth(el: EventTarget | null) {
  if (!(el instanceof Element)) return false;
  return !el.closest(
    ".paper, .paper-bg, .perf, a, button, input, textarea, select, video, audio, img, canvas, h1, h2, h3, h4, p, li, figure, nav, label, [data-solid]",
  );
}

function ClothInput({ ripples, source }: { ripples: Ripples; source: RefObject<HTMLElement | null> }) {
  const { camera, clock } = useThree();
  useEffect(() => {
    const el: HTMLElement | Window = source.current ?? window;
    const ray = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const hitP = new THREE.Vector3();
    const toWorld = (x: number, y: number) => {
      ray.setFromCamera(new THREE.Vector2((x / window.innerWidth) * 2 - 1, -(y / window.innerHeight) * 2 + 1), camera);
      return ray.ray.intersectPlane(plane, hitP);
    };
    const onClick = (e: Event) => {
      const ev = e as MouseEvent;
      if (!isOnCloth(ev.target)) return;
      const p = toWorld(ev.clientX, ev.clientY);
      if (!p) return;
      ripples.data[ripples.next].set(p.x, p.z, clock.elapsedTime, 1);
      ripples.next = (ripples.next + 1) % MAX_RIPPLES;
    };
    const onMove = (e: Event) => {
      const ev = e as PointerEvent;
      if (ev.pointerType !== "mouse") return;
      const on = isOnCloth(ev.target);
      ripples.ptr.w = on ? 1 : 0;
      if (!on) return;
      const p = toWorld(ev.clientX, ev.clientY);
      if (p) ripples.ptr.set(p.x, p.z, ripples.ptr.z, 1);
    };
    const onLeave = () => (ripples.ptr.w = 0);
    el.addEventListener("click", onClick);
    el.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("click", onClick);
      el.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [camera, clock, ripples, source]);
  return null;
}

/* ------------------------------------------------------------------ */

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => setR(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  return r;
}

const FLOOR = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

const FOOT: [string, number][] = [
  ["mic", 1.3],
  ["chai", 1.35],
  ["phones", 1.9],
  ["pencils", 1.5],
  ["shades", 1.6],
  ["daisy", 0.85],
  ["leaf", 1.1],
  ["vinyl", 2.0],
  ["cassette", 1.7],
  ["sketchbook", 2.5],
];
const footOf = (id: string) => FOOT.find(([k]) => id.startsWith(k))?.[1] ?? 1.2;
const hit = new THREE.Vector3();

function Prop({
  def,
  slot,
  phone,
  unit,
  still,
  layout,
  ripples,
  setCursor,
}: {
  def: PropDef;
  slot: number;
  phone: boolean;
  unit: number;
  still: boolean;
  layout: RefObject<Layout>;
  ripples: Ripples;
  setCursor: (c: string) => void;
}) {
  const place = phone && def.phone ? def.phone : def;
  const scale = unit * (("size" in place && place.size) || def.size);
  const foot = footOf(def.id) * scale;

  const outer = useRef<THREE.Group>(null); // position + tilt to the cloth
  const home = useRef(new THREE.Vector3());
  const offset = useRef(new THREE.Vector3()); // where the visitor dragged it, relative to home
  const dragging = useRef(false);
  const hovered = useRef(false);
  const wiggle = useRef(0);
  const born = useRef<number | null>(null);
  const known = useRef(false);
  const vy = useRef(0);
  const jitter = useMemo(() => ((def.id.length * 37) % 10) / 30, [def.id]);

  useFrame((state, dt) => {
    const g = outer.current;
    const L = layout.current;
    const o = ripples.objs[slot];
    if (!g || !L) return;
    const panel = cam.panels.get(def.section);
    if (!panel) {
      g.visible = false;
      o.z = 0;
      return;
    }
    dt = Math.min(dt, 1 / 20); // keep the physics stable on slow frames
    const W = cam.vw;
    const H = cam.vh;
    // on phones a section can be several screens tall; keep the prop near the part on screen
    const py = phone ? panel.top + Math.min(place.fy * panel.h, place.fy * H) : panel.top + place.fy * panel.h;
    home.current.set((panel.left + place.fx * W - W / 2) * L.upp, 0, (py - H / 2) * L.upp);
    const c = camCentre(L.upp);
    const t = state.clock.elapsedTime;

    // drop onto the cloth the first time the prop comes into view
    if (born.current === null) {
      const vw = (VIEW_H * W) / H;
      if (Math.abs(home.current.z - c.z) < VIEW_H * 0.6 && Math.abs(home.current.x - c.x) < vw * 0.6) born.current = t + 0.1 + jitter;
      else {
        g.visible = false;
        o.z = 0;
        return;
      }
    }
    const since = t - born.current;
    g.visible = still || since >= 0;
    if (!g.visible) return;

    const tx = home.current.x + offset.current.x;
    const tz = home.current.z + offset.current.z;
    const k = 1 - Math.exp(-dt * 14);
    // follow scroll exactly; only drags are smoothed
    g.position.x += (tx - g.position.x) * (dragging.current ? k : 1);
    g.position.z += (tz - g.position.z) * (dragging.current ? k : 1);

    // where the cloth is under this object (its shape plus any presses), and its slope there
    const clothAt = (x: number, z: number) => terrainAt(x, z, unit) + waveAt(ripples, x, z, t, unit);
    const rest = restOn(clothAt, g.position.x, g.position.z, foot);
    const base = rest.y + 0.008 * unit;

    if (!known.current) {
      g.position.set(tx, still ? base : base + 10 * unit, tz);
      vy.current = 0;
      known.current = true;
    }

    const held = dragging.current || hovered.current;
    if (held) {
      // lifted in the hand
      const target = base + (dragging.current ? 1.3 : 0.55) * unit;
      g.position.y += (target - g.position.y) * k;
      vy.current = 0;
    } else {
      // gravity, and a small bounce if it hits hard
      vy.current -= 32 * unit * dt;
      g.position.y += vy.current * dt;
      if (g.position.y <= base) {
        const impact = -vy.current;
        g.position.y = base;
        if (impact > 3 * unit) {
          vy.current = impact * 0.26;
          wiggle.current = Math.max(wiggle.current, Math.min(0.22, impact / (60 * unit)));
          // the cloth gives a little under the landing
          ripples.data[ripples.next].set(g.position.x, g.position.z, t, Math.min(0.55, impact / (22 * unit)));
          ripples.next = (ripples.next + 1) % MAX_RIPPLES;
        } else vy.current = 0;
      }
    }

    // resting on the cloth: tell the shader to press the cloth flat under the footprint
    const touching = !held && g.position.y - base < 0.06 * unit;
    o.set(g.position.x, g.position.z, touching ? foot : 0, base);

    // settle into the slope of the cloth underneath
    wiggle.current *= Math.exp(-dt * 4);
    const lean = held ? 0 : 1;
    const tiltX = -Math.atan(rest.sz) * lean + (dragging.current ? 0.12 : 0);
    const tiltZ = Math.atan(rest.sx) * lean;
    g.rotation.x += (tiltX - g.rotation.x) * k;
    g.rotation.z += (tiltZ + Math.sin(t * 22) * wiggle.current - g.rotation.z) * Math.min(1, k * 2);
  });

  const downAt = useRef({ x: 0, y: 0 });
  const onDown = (e: ThreeEvent<PointerEvent>) => {
    if (!isOnCloth(e.nativeEvent.target)) return;
    e.stopPropagation();
    downAt.current = { x: e.nativeEvent.clientX, y: e.nativeEvent.clientY };
    dragging.current = true;
    cam.dragging = true;
    document.body.style.userSelect = "none"; // dragging across text shouldn't select it
    window.getSelection()?.removeAllRanges();
    (e.target as unknown as Element).setPointerCapture?.(e.pointerId);
    setCursor("grabbing");
  };
  const onMove = (e: ThreeEvent<PointerEvent>) => {
    if (!dragging.current) return;
    e.stopPropagation();
    if (e.ray.intersectPlane(FLOOR, hit)) offset.current.set(hit.x - home.current.x, 0, hit.z - home.current.z);
  };
  const onUp = (e: ThreeEvent<PointerEvent>) => {
    if (!dragging.current) return;
    dragging.current = false;
    cam.dragging = false;
    document.body.style.userSelect = "";
    hovered.current = false; // let it fall
    const moved = Math.hypot(e.nativeEvent.clientX - downAt.current.x, e.nativeEvent.clientY - downAt.current.y);
    if (moved < 6) wiggle.current = 0.35; // a tap gives it a little shake
    (e.target as unknown as Element).releasePointerCapture?.(e.pointerId);
    setCursor("");
  };

  if (phone && !def.phone) return null;

  return (
    <group ref={outer} visible={false}>
      <group
        rotation={[0, THREE.MathUtils.degToRad(def.rot), 0]}
        scale={scale}
        onPointerOver={(e) => {
          if (!isOnCloth(e.nativeEvent.target)) return;
          e.stopPropagation();
          hovered.current = true;
          if (!phone) setCursor(dragging.current ? "grabbing" : "grab");
        }}
        onPointerOut={() => {
          hovered.current = false;
          if (!dragging.current) setCursor("");
        }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
      >
        {def.model}
      </group>
    </group>
  );
}

function Rig({ still, layout }: { still: boolean; layout: RefObject<Layout> }) {
  const { camera, pointer } = useThree();
  const par = useRef({ x: 0, z: 0 });
  useFrame((_, dt) => {
    const L = layout.current;
    if (!L) return;
    const k = 1 - Math.exp(-dt * 2.5);
    par.current.x += ((still ? 0 : pointer.x * 0.5) - par.current.x) * k;
    par.current.z += ((still ? 0 : -pointer.y * 0.35) - par.current.z) * k;
    const c = camCentre(L.upp);
    camera.position.set(c.x + par.current.x, CAM_UP, c.z + CAM_BACK + par.current.z);
    camera.lookAt(c.x, 0, c.z);
  });
  return null;
}

function Sun({ phone, layout }: { phone: boolean; layout: RefObject<Layout> }) {
  const light = useRef<THREE.DirectionalLight>(null);
  const { size } = useThree();
  useEffect(() => {
    const l = light.current;
    if (!l) return;
    const cam = l.shadow.camera;
    const half = Math.max((VIEW_H * size.width) / size.height, VIEW_H) / 2 + 4;
    cam.left = -half;
    cam.right = half;
    cam.top = half;
    cam.bottom = -half;
    cam.updateProjectionMatrix();
  }, [size.width, size.height]);
  useFrame(() => {
    const l = light.current;
    const L = layout.current;
    if (!l || !L) return;
    const c = camCentre(L.upp);
    l.position.set(c.x - 9, 16, c.z - 7);
    l.target.position.set(c.x, 0, c.z);
    l.target.updateMatrixWorld();
  });
  return (
    <directionalLight
      ref={light}
      castShadow
      intensity={2.1}
      color="#fff3e0"
      shadow-mapSize={phone ? [1024, 1024] : [2048, 2048]}
      shadow-radius={9}
      shadow-blurSamples={16}
      shadow-bias={-0.0004}
    />
  );
}

function Scene({ phone, setCursor, source }: { phone: boolean; setCursor: (c: string) => void; source: RefObject<HTMLElement | null> }) {
  const still = useReducedMotion();
  const layout = useLayout();
  const { size, clock } = useThree();
  const ripples = useMemo<Ripples>(
    () => ({
      data: Array.from({ length: MAX_RIPPLES }, () => new THREE.Vector4(0, 0, -99, 0)),
      next: 0,
      ptr: new THREE.Vector4(0, 0, 0, 0),
      objs: Array.from({ length: MAX_OBJ }, () => new THREE.Vector4(0, 0, 0, 0)),
    }),
    [],
  );
  const vw = (VIEW_H * size.width) / size.height;
  const unit = phone ? vw / 10.5 : Math.min(vw / 24, VIEW_H / 14);

  return (
    <>
      <Rig still={still} layout={layout} />
      <ambientLight intensity={0.3} color="#fff0e6" />
      <hemisphereLight args={["#fff6ea", "#b3202a", 0.3]} />
      <Sun phone={phone} layout={layout} />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={1.6} position={[0, 6, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[12, 12, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#ffd6c8" position={[-6, 2, 3]} rotation={[0, Math.PI / 2, 0]} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#d84a4a" position={[0, -3, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[20, 20, 1]} />
        <Lightformer form="ring" intensity={2} position={[5, 4, -4]} scale={2} />
      </Environment>

      <Cloth ripples={ripples} unit={unit} phone={phone} layout={layout} />
      <ClothInput ripples={ripples} source={source} />
      <Nature
        unit={unit}
        still={still}
        phone={phone}
        firstSlot={PROPS.length}
        ground={{
          heightAt: (x, z) => terrainAt(x, z, unit) + waveAt(ripples, x, z, clock.elapsedTime, unit),
          setObj: (slot, x, z, r, base) => ripples.objs[slot]?.set(x, z, r, base),
        }}
        onLand={(x, z) => {
          // a landing leaf gives the cloth a tiny press
          ripples.data[ripples.next].set(x, z, clock.elapsedTime, 0.25);
          ripples.next = (ripples.next + 1) % MAX_RIPPLES;
        }}
      />

      {PROPS.map((p, i) => (
        <Prop key={p.id} def={p} slot={i} phone={phone} unit={unit} still={still} layout={layout} ripples={ripples} setCursor={setCursor} />
      ))}
    </>
  );
}

/** Tells the page once the first frames are on screen, so the loading screen can lift */
function ReadySignal({ onReady }: { onReady?: () => void }) {
  const frames = useRef(0);
  useFrame(() => {
    if (++frames.current === 3) onReady?.();
  });
  return null;
}

export default function Props3D({
  phone,
  eventSource,
  onReady,
}: {
  phone: boolean;
  eventSource: RefObject<HTMLElement | null>;
  onReady?: () => void;
}) {
  const setCursor = useMemo(
    () => (c: string) => {
      if (eventSource.current) eventSource.current.style.cursor = c;
    },
    [eventSource],
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-10" aria-hidden>
      <Canvas
        eventSource={eventSource as RefObject<HTMLElement>}
        eventPrefix="client"
        shadows="variance"
        dpr={phone ? [1, 1.5] : [1, 1.75]}
        camera={{ position: [0, CAM_UP, CAM_BACK], fov: FOV, near: 1, far: 120 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 0.95;
        }}
      >
        <Scene phone={phone} setCursor={setCursor} source={eventSource} />
        <ReadySignal onReady={onReady} />
      </Canvas>
    </div>
  );
}
