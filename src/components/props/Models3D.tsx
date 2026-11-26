"use client";

// Real 3D props built from geometry (no model files to download).
// Units: roughly 1 unit ≈ 5 cm. Every model lies flat on the table (y = 0 is the cloth).

import { useMemo } from "react";
import * as THREE from "three";

const chrome = { color: "#d9dde2", metalness: 1, roughness: 0.18 };
const blackGloss = { color: "#121212", metalness: 0.3, roughness: 0.25 };

function useGrilleTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d")!;
    g.fillStyle = "#fff";
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = "#000";
    for (let y = 0; y < 256; y += 8) for (let x = (y / 8) % 2 ? 4 : 0; x < 256; x += 8) {
      g.beginPath();
      g.arc(x, y, 2.4, 0, Math.PI * 2);
      g.fill();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(6, 3);
    return t;
  }, []);
}

/** Handheld vocal mic lying on its side, head pointing +x */
export function Microphone() {
  const grille = useGrilleTexture();
  return (
    <group position={[0, 0.63, 0]}>
      <mesh castShadow position={[1.45, 0, 0]}>
        <sphereGeometry args={[0.62, 48, 32]} />
        <meshStandardMaterial {...chrome} roughness={0.35} roughnessMap={grille} bumpMap={grille} bumpScale={-0.6} color="#bfc4ca" />
      </mesh>
      <mesh castShadow position={[0.88, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.47, 0.47, 0.22, 48]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh castShadow position={[-0.35, -0.04, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.42, 0.24, 2.3, 48]} />
        <meshStandardMaterial {...blackGloss} />
      </mesh>
      <mesh castShadow position={[-1.52, -0.04, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.24, 0.22, 0.12, 32]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0.1, 0.32, 0]} rotation={[0, 0, Math.PI / 2 - 0.05]}>
        <boxGeometry args={[0.1, 0.34, 0.16]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.6} />
      </mesh>
    </group>
  );
}

function makeTexture(draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, w = 256, h = 256) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Iced latte to go: clear cup, coffee settling into milk, ice, dome lid, striped paper straw, kraft sleeve, cork coaster */
export function IcedCoffee() {
  const tex = useMemo(() => {
    // coffee poured over milk: dark at the bottom, marbled caramel, creamy top
    const drink = makeTexture((g, w, h) => {
      const grad = g.createLinearGradient(0, h, 0, 0);
      grad.addColorStop(0, "#3a2314");
      grad.addColorStop(0.38, "#6b4127");
      grad.addColorStop(0.62, "#b07a4f");
      grad.addColorStop(0.82, "#e6c9a6");
      grad.addColorStop(1, "#f4e6d2");
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      // milky swirls where they meet
      g.strokeStyle = "rgba(246,232,212,.55)";
      g.lineWidth = 5;
      for (let i = 0; i < 9; i++) {
        g.beginPath();
        const y = h * (0.3 + i * 0.05);
        g.moveTo(0, y);
        for (let x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin(x * 0.05 + i * 1.7) * 10);
        g.stroke();
      }
    });
    // paper straw: candy stripes
    const straw = makeTexture(
      (g, w, h) => {
        g.fillStyle = "#fff6ef";
        g.fillRect(0, 0, w, h);
        g.fillStyle = "#ef6f9c";
        for (let y = -w; y < h + w; y += 28) {
          g.beginPath();
          g.moveTo(0, y);
          g.lineTo(w, y + w * 0.6);
          g.lineTo(w, y + w * 0.6 + 12);
          g.lineTo(0, y + 12);
          g.fill();
        }
      },
      64,
      256,
    );
    straw.wrapS = straw.wrapT = THREE.RepeatWrapping;
    straw.repeat.set(1, 3);
    // kraft sleeve with a little stamped logo
    const sleeve = makeTexture(
      (g, w, h) => {
        g.fillStyle = "#c99a63";
        g.fillRect(0, 0, w, h);
        for (let i = 0; i < 900; i++) {
          g.fillStyle = `rgba(80,50,20,${Math.random() * 0.12})`;
          g.fillRect(Math.random() * w, Math.random() * h, 2, 1);
        }
        g.strokeStyle = "#3b2414";
        g.lineWidth = 3;
        for (const cx of [w * 0.25, w * 0.75]) {
          g.beginPath();
          g.arc(cx, h / 2, h * 0.32, 0, Math.PI * 2);
          g.stroke();
          g.fillStyle = "#3b2414";
          g.font = `italic bold ${h * 0.26}px cursive`;
          g.textAlign = "center";
          g.fillText("jas ☕", cx, h / 2 + h * 0.09);
        }
      },
      512,
      128,
    );
    const cork = makeTexture((g, w, h) => {
      g.fillStyle = "#b98a57";
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 2600; i++) {
        g.fillStyle = Math.random() < 0.5 ? "rgba(90,55,25,.35)" : "rgba(240,210,160,.3)";
        g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
      }
    });
    return { drink, straw, sleeve, cork };
  }, []);

  const ice = [
    [0.25, 2.05, 0.1, 0.3],
    [-0.3, 2.1, -0.15, 1.1],
    [0.05, 2.15, -0.35, 2.2],
    [-0.2, 1.85, 0.32, 0.7],
    [0.38, 1.8, -0.2, 1.7],
  ];
  return (
    <group>
      {/* cork coaster */}
      <mesh receiveShadow castShadow position={[0, 0.04, 0]}>
        <cylinderGeometry args={[1.35, 1.35, 0.08, 64]} />
        <meshStandardMaterial map={tex.cork} roughness={0.95} />
      </mesh>

      {/* the drink */}
      <mesh castShadow position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.86, 0.64, 2.1, 48]} />
        <meshStandardMaterial map={tex.drink} roughness={0.35} />
      </mesh>
      {/* ice cubes floating at the top */}
      {ice.map(([x, y, z, r], k) => (
        <mesh key={k} position={[x, y, z]} rotation={[r, r * 1.3, r * 0.7]}>
          <boxGeometry args={[0.42, 0.42, 0.42]} />
          <meshPhysicalMaterial color="#eef7ff" transparent opacity={0.55} roughness={0.08} clearcoat={1} />
        </mesh>
      ))}

      {/* clear plastic cup */}
      <mesh castShadow position={[0, 1.33, 0]}>
        <cylinderGeometry args={[0.95, 0.7, 2.5, 48, 1, true]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.18} roughness={0.04} clearcoat={1} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 2.58, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.96, 0.04, 12, 64]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.7} roughness={0.05} clearcoat={1} />
      </mesh>

      {/* kraft sleeve */}
      <mesh castShadow position={[0, 1.15, 0]}>
        <cylinderGeometry args={[0.85, 0.78, 0.8, 48, 1, true]} />
        <meshStandardMaterial map={tex.sleeve} roughness={0.9} side={THREE.DoubleSide} />
      </mesh>

      {/* dome lid with a straw hole */}
      <mesh castShadow position={[0, 2.6, 0]} scale={[1, 0.42, 1]}>
        <sphereGeometry args={[0.97, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.28} roughness={0.03} clearcoat={1} side={THREE.DoubleSide} />
      </mesh>

      {/* striped paper straw, leaning out of the lid */}
      <mesh castShadow position={[0.18, 2.75, 0.08]} rotation={[0.12, 0, -0.22]}>
        <cylinderGeometry args={[0.075, 0.075, 3.4, 16]} />
        <meshStandardMaterial map={tex.straw} roughness={0.7} />
      </mesh>
    </group>
  );
}

/** Pink over-ear headphones lying flat */
export function Headphones() {
  const pink = { color: "#ef8fae", roughness: 0.35, metalness: 0.05 };
  return (
    <group position={[0, 0.73, 0]}>
      <mesh castShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, -0.2]}>
        <torusGeometry args={[1.45, 0.16, 20, 64, Math.PI]} />
        <meshStandardMaterial {...pink} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.42, -0.2]}>
        <torusGeometry args={[1.45, 0.1, 16, 64, Math.PI]} />
        <meshStandardMaterial color="#3a2a30" roughness={0.9} />
      </mesh>
      {[-1.45, 1.45].map((x) => (
        <group key={x} position={[x, 0, 0.35]}>
          <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.72, 0.72, 0.42, 48]} />
            <meshStandardMaterial {...pink} />
          </mesh>
          <mesh castShadow position={[x > 0 ? -0.25 : 0.25, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.52, 0.18, 16, 48]} />
            <meshStandardMaterial color="#2b2024" roughness={0.85} />
          </mesh>
          <mesh position={[x > 0 ? 0.22 : -0.22, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.4, 0.4, 0.02, 32]} />
            <meshStandardMaterial color="#f6c3d2" metalness={0.6} roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Four coloured pencils, slightly fanned */
export function Pencils() {
  const cols = ["#e94b3c", "#f2c230", "#2f7de1", "#3fa35a"];
  return (
    <group>
      {cols.map((c, i) => (
        <group key={c} position={[i * 0.42 - 0.6, 0.17, i * 0.25]} rotation={[0, (i - 1.5) * 0.06, 0]}>
          <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.17, 0.17, 4, 6]} />
            <meshStandardMaterial color={c} roughness={0.4} />
          </mesh>
          <mesh castShadow position={[2.25, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
            <coneGeometry args={[0.17, 0.5, 6]} />
            <meshStandardMaterial color="#f1d3a1" roughness={0.8} />
          </mesh>
          <mesh position={[2.44, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
            <coneGeometry args={[0.06, 0.13, 12]} />
            <meshStandardMaterial color={c} roughness={0.5} />
          </mesh>
          <mesh castShadow position={[-2.08, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.18, 0.18, 0.18, 16]} />
            <meshStandardMaterial color="#c8c8c8" metalness={0.9} roughness={0.3} />
          </mesh>
          <mesh castShadow position={[-2.25, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.17, 0.17, 0.2, 16]} />
            <meshStandardMaterial color="#f28fa8" roughness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Gold round sunglasses, folded, lenses up */
export function Sunglasses() {
  const gold = { color: "#e2b13c", metalness: 1, roughness: 0.22 };
  return (
    <group position={[0, 0.12, 0]}>
      {[-0.95, 0.95].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh castShadow rotation={[-Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.78, 0.07, 16, 64]} />
            <meshStandardMaterial {...gold} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
            <circleGeometry args={[0.76, 48]} />
            <meshPhysicalMaterial color="#2a1408" roughness={0.05} clearcoat={1} transparent opacity={0.88} metalness={0.2} />
          </mesh>
        </group>
      ))}
      <mesh castShadow position={[0, 0.08, -0.3]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.04, 0.5, 8]} />
        <meshStandardMaterial {...gold} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} castShadow position={[s * 0.55, 0.12, -0.55]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.04, 0.04, 2.1, 8]} />
          <meshStandardMaterial {...gold} />
        </mesh>
      ))}
    </group>
  );
}

/** Daisy head lying on the cloth */
export function Daisy({ petal = "#ffffff" }: { petal?: string }) {
  const petals = Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2);
  return (
    <group position={[0, 0.08, 0]}>
      {petals.map((a, i) => (
        <mesh
          key={a}
          castShadow
          position={[Math.cos(a) * 0.62, 0.02 + (i % 2) * 0.03, Math.sin(a) * 0.62]}
          rotation={[0, -a, 0.12]}
          scale={[0.55, 0.05, 0.17]}
        >
          <sphereGeometry args={[1, 16, 8]} />
          <meshStandardMaterial color={petal} roughness={0.6} />
        </mesh>
      ))}
      <mesh castShadow position={[0, 0.08, 0]} scale={[1, 0.55, 1]}>
        <sphereGeometry args={[0.3, 24, 16]} />
        <meshStandardMaterial color="#f2b51f" roughness={0.9} />
      </mesh>
    </group>
  );
}

/** Flat leaf with a slight curl */
export function Leaf({ color = "#4f8f3a" }: { color?: string }) {
  const geo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-1.2, 0);
    s.bezierCurveTo(-0.6, 0.7, 0.6, 0.7, 1.2, 0);
    s.bezierCurveTo(0.6, -0.7, -0.6, -0.7, -1.2, 0);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false, curveSegments: 24 });
    // curl the leaf along its length
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      p.setZ(i, p.getZ(i) + 0.08 * x * x);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <group position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh castShadow geometry={geo}>
        <meshStandardMaterial color={color} roughness={0.55} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0, 0.04]} rotation={[0, 0, 0]}>
        <boxGeometry args={[2.3, 0.025, 0.02]} />
        <meshStandardMaterial color="#d9e8b0" roughness={0.8} />
      </mesh>
    </group>
  );
}

function useCanvasTexture(draw: (g: CanvasRenderingContext2D, s: number) => void, size = 512) {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    draw(c.getContext("2d")!, size);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** Vinyl record with grooves and a red label */
export function VinylRecord() {
  const tex = useCanvasTexture((g, s) => {
    const c = s / 2;
    g.fillStyle = "#0c0c0c";
    g.fillRect(0, 0, s, s);
    for (let r = c; r > c * 0.36; r -= 2.2) {
      g.strokeStyle = `rgba(255,255,255,${0.025 + ((r * 7) % 5) * 0.006})`;
      g.lineWidth = 1;
      g.beginPath();
      g.arc(c, c, r, 0, Math.PI * 2);
      g.stroke();
    }
    g.fillStyle = "#d8352a";
    g.beginPath();
    g.arc(c, c, c * 0.34, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#f2c230";
    g.font = `bold ${s * 0.05}px monospace`;
    g.textAlign = "center";
    g.fillText("JASMINE", c, c - s * 0.06);
    g.font = `${s * 0.032}px monospace`;
    g.fillText("LIVE AT THE CAFÉ", c, c + s * 0.09);
    g.fillStyle = "#f4efe6";
    g.beginPath();
    g.arc(c, c, s * 0.012, 0, Math.PI * 2);
    g.fill();
  });
  return (
    <group position={[0, 0.05, 0]}>
      <mesh castShadow rotation={[0, 0, 0]}>
        <cylinderGeometry args={[2, 2, 0.06, 96]} />
        <meshStandardMaterial attach="material-0" color="#0c0c0c" roughness={0.3} />
        <meshStandardMaterial attach="material-1" map={tex} roughness={0.22} metalness={0.15} />
        <meshStandardMaterial attach="material-2" map={tex} roughness={0.22} metalness={0.15} />
      </mesh>
    </group>
  );
}

/** Cassette tape with a handwritten label */
export function Cassette() {
  const label = useCanvasTexture((g, s) => {
    g.fillStyle = "#f6efdc";
    g.fillRect(0, 0, s, s);
    g.fillStyle = "#ef8fae";
    g.fillRect(0, 0, s, s * 0.14);
    g.fillStyle = "#2347c9";
    g.font = `italic ${s * 0.1}px cursive`;
    g.fillText("café sets ♡", s * 0.08, s * 0.33);
    g.fillStyle = "#1c1a17";
    g.fillRect(s * 0.2, s * 0.48, s * 0.6, s * 0.26);
  }, 256);
  return (
    <group position={[0, 0.2, 0]}>
      <mesh castShadow>
        <boxGeometry args={[3.2, 0.36, 2]} />
        <meshStandardMaterial color="#2a2a2e" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.185, -0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.7, 1.45]} />
        <meshStandardMaterial map={label} roughness={0.8} />
      </mesh>
      {[-0.55, 0.55].map((x) => (
        <group key={x} position={[x, 0.2, 0.02]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.12, 0.2, 6]} />
            <meshStandardMaterial color="#f4efe6" />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.19, 0.78]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.8, 0.3]} />
        <meshStandardMaterial color="#5a4a3a" roughness={0.6} />
      </mesh>
    </group>
  );
}

/** Spiral sketchbook, closed, with a pencil on top */
export function Sketchbook() {
  const cover = useCanvasTexture((g, s) => {
    g.fillStyle = "#2f6b3f";
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < 2000; i++) {
      g.fillStyle = `rgba(255,255,255,${Math.random() * 0.05})`;
      g.fillRect(Math.random() * s, Math.random() * s, 2, 2);
    }
    g.fillStyle = "#f4efe6";
    g.fillRect(s * 0.18, s * 0.32, s * 0.64, s * 0.22);
    g.fillStyle = "#1c1a17";
    g.font = `italic ${s * 0.075}px cursive`;
    g.textAlign = "center";
    g.fillText("sketches", s / 2, s * 0.42);
    g.font = `${s * 0.045}px monospace`;
    g.fillText("J.K. — vol. 3", s / 2, s * 0.5);
  });
  return (
    <group>
      <mesh castShadow receiveShadow position={[0, 0.14, 0]}>
        <boxGeometry args={[3.4, 0.26, 4.4]} />
        <meshStandardMaterial attach="material-0" color="#f2ecde" roughness={0.9} />
        <meshStandardMaterial attach="material-1" color="#f2ecde" roughness={0.9} />
        <meshStandardMaterial attach="material-2" map={cover} roughness={0.75} />
        <meshStandardMaterial attach="material-3" color="#2f6b3f" roughness={0.8} />
        <meshStandardMaterial attach="material-4" color="#f2ecde" roughness={0.9} />
        <meshStandardMaterial attach="material-5" color="#f2ecde" roughness={0.9} />
      </mesh>
      {Array.from({ length: 13 }, (_, i) => (
        <mesh key={i} castShadow position={[-1.72, 0.16, -2 + i * 0.333]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.16, 0.03, 8, 20]} />
          <meshStandardMaterial color="#c8ccd2" metalness={1} roughness={0.25} />
        </mesh>
      ))}
      <group position={[0.6, 0.42, 0.4]} rotation={[0, 0.5, 0]} scale={0.8}>
        <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.15, 0.15, 3.4, 6]} />
          <meshStandardMaterial color="#1c1a17" roughness={0.4} />
        </mesh>
        <mesh castShadow position={[1.9, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.15, 0.42, 6]} />
          <meshStandardMaterial color="#f1d3a1" roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
}
