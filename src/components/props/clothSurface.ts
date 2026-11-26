// The resting shape of the tablecloth (grass lumps, drawer creases, long folds).
// Must match the GLSL in Props3D's cloth shader, so objects can sit on it.

export function terrainAt(x: number, z: number, u: number) {
  const gx = x / u;
  const gz = z / u;
  let h = 0;
  // the cloth lies on grass: soft lumps of different sizes underneath
  h += 0.045 * u * Math.sin(gx * 1.7 + 0.6) * Math.sin(gz * 1.9 + 1.1);
  h += 0.025 * u * Math.sin(gx * 3.3 + gz * 2.1) * Math.sin(gz * 3.7 - gx * 1.3);
  h += 0.012 * u * Math.sin(gx * 7.1 + 1.7) * Math.sin(gz * 6.3 + 0.4);
  // creases from being folded in a drawer
  const c1 = Math.pow(Math.abs(Math.sin((gx * 0.83 + gz * 0.55) * 0.32 + Math.sin(gz * 0.21) * 0.9)), 14);
  const c2 = Math.pow(Math.abs(Math.sin((gx * -0.42 + gz * 0.91) * 0.27 + Math.sin(gx * 0.17) * 1.1 + 1.7)), 16);
  h += 0.05 * u * c1 * (0.5 + 0.5 * Math.sin(gx * 0.13 + 0.4));
  h += 0.045 * u * c2 * (0.5 + 0.5 * Math.sin(gz * 0.11 + 2.1));
  // long, lazy folds from being spread out
  h += 0.04 * u * Math.sin((x * 0.35) / u + (z * 0.12) / u) * Math.sin((z * 0.21) / u + 1.3);
  return h;
}

/**
 * Where an object of footprint radius r should rest, and how it should tilt.
 * Averages the cloth under the footprint (the object's weight flattens the peaks;
 * the shader presses the cloth down to this height under it).
 */
export function restOn(height: (x: number, z: number) => number, x: number, z: number, r: number) {
  let sum = height(x, z);
  let n = 1;
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    sum += height(x + Math.cos(a) * r * 0.7, z + Math.sin(a) * r * 0.7);
    n++;
  }
  const e = r * 0.6;
  const sx = (height(x + e, z) - height(x - e, z)) / (2 * e);
  const sz = (height(x, z + e) - height(x, z - e)) / (2 * e);
  return { y: sum / n, sx, sz };
}
