export type Shot = {
  px: number;
  py: number;
  pz: number;
  lx: number;
  ly: number;
  lz: number;
};

export const desktopShots: Shot[] = [
  { px: 0.42, py: 0.12, pz: 6.05, lx: 0, ly: 0, lz: 0 },
  { px: 0.18, py: 0.16, pz: 5.25, lx: -1.85, ly: 0.02, lz: 0 },
  { px: -0.22, py: 0.1, pz: 5.2, lx: 1.9, ly: 0.04, lz: 0 },
  { px: 0.55, py: 0.2, pz: 8.7, lx: 0.05, ly: -1.25, lz: 0 },
  { px: 0.12, py: -0.18, pz: 3.65, lx: 0, ly: 0.08, lz: 0 },
];

export const mobileShots: Shot[] = [
  { px: 0.15, py: 0.08, pz: 7.4, lx: 0, ly: 0, lz: 0 },
  { px: 0.1, py: 0.06, pz: 7.5, lx: -0.4, ly: 0, lz: 0 },
  { px: -0.08, py: 0.06, pz: 7.5, lx: 0.4, ly: 0, lz: 0 },
  { px: 0.12, py: 0.25, pz: 8.8, lx: 0, ly: -0.45, lz: 0 },
  { px: 0, py: 0.02, pz: 6.6, lx: 0, ly: 0, lz: 0 },
];

function smoothstep(t: number) {
  return t * t * (3 - 2 * t);
}

function mix(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function heldT(progress: number, start: number, end: number) {
  const span = Math.max(1e-4, end - start);
  const local = (progress - start) / span;
  const hold = 0.58;
  if (local <= hold) return 0;
  return smoothstep(Math.min(1, (local - hold) / (1 - hold)));
}

export function shotAt(progress: number, marks: number[], mobile: boolean): Shot {
  const shots = mobile ? mobileShots : desktopShots;
  const p = Math.min(1, Math.max(0, progress));
  const last = Math.min(marks.length, shots.length) - 1;
  if (last < 1) return shots[0];

  let index = 0;
  while (index < last - 1 && p >= marks[index + 1]) index += 1;

  const t = heldT(p, marks[index], marks[index + 1]);
  const from = shots[index];
  const to = shots[Math.min(index + 1, last)];

  return {
    px: mix(from.px, to.px, t),
    py: mix(from.py, to.py, t),
    pz: mix(from.pz, to.pz, t),
    lx: mix(from.lx, to.lx, t),
    ly: mix(from.ly, to.ly, t),
    lz: mix(from.lz, to.lz, t),
  };
}
