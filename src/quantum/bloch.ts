import { gates, type Operation } from "./gates.ts";
import { dot, probability, type Complex, type State } from "./simulator.ts";

export type Vector = readonly [number, number, number];
export interface Rotation {
  axis: Vector;
  angle: number;
  phase?: number;
}

const X: Vector = [1, 0, 0],
  Y: Vector = [0, 1, 0],
  Z: Vector = [0, 0, 1];
const { PI, SQRT1_2 } = Math;

// Trace out every other wire by pairing amplitudes with the same environment.
// The off-diagonal entry is sum(a * conjugate(b)), including for entangled inputs.
export function bloch(state: State, wire = 0): Vector {
  if (!Number.isInteger(wire) || wire < 0 || wire >= Math.log2(state.length))
    throw RangeError("Invalid qubit");
  let x = 0,
    y = 0,
    z = 0;
  const mask = 2 ** wire;
  for (let i = 0; i < state.length; i++) {
    if (i & mask) continue;
    const a = state[i],
      b = state[i | mask];
    x += 2 * (a[0] * b[0] + a[1] * b[1]);
    y += 2 * (a[0] * b[1] - a[1] * b[0]);
    z += probability(a) - probability(b);
  }
  return [x, y, z];
}

export function density([x, y, z]: Vector): readonly [
  Complex,
  Complex,
  Complex,
  Complex,
] {
  return [
    [(1 + z) / 2, 0],
    [x / 2, -y / 2],
    [x / 2, y / 2],
    [(1 - z) / 2, 0],
  ];
}

// exp(i angle / 2) makes the rotation match the gate's matrix exactly.
// Without it an X half-turn, for example, would end at -iX.
function phased(axis: Vector, angle: number): Rotation {
  return { axis, angle, phase: angle / 2 };
}
export function rotations(
  [name, a, b, c]: Operation,
  repetitions = 1,
): Rotation[] {
  if (gates[name][1] !== 1)
    throw Error("Use the full state for a multi-qubit gate.");
  const turn = PI * repetitions;
  switch (name) {
    case "id":
      return [];
    case "x":
      return [phased(X, turn)];
    case "y":
      return [phased(Y, turn)];
    case "z":
      return [phased(Z, turn)];
    case "h":
      return [phased([SQRT1_2, 0, SQRT1_2], turn)];
    case "s":
    case "sdg":
      return [phased(Z, name === "s" ? turn / 2 : -turn / 2)];
    case "t":
    case "tdg":
      return [phased(Z, name === "t" ? turn / 4 : -turn / 4)];
    case "sx":
    case "sxdg":
      return [phased(X, name === "sx" ? turn / 2 : -turn / 2)];
    case "p":
      return [phased(Z, a * repetitions)];
    case "rz":
      return [{ axis: Z, angle: a * repetitions }];
    case "rx":
      return [{ axis: X, angle: a * repetitions }];
    case "ry":
      return [{ axis: Y, angle: a * repetitions }];
    // U(theta,phi,lambda) = P(phi) RY(theta) P(lambda).
    case "u":
      return Array.from({ length: repetitions }, () => [
        phased(Z, c),
        { axis: Y, angle: a },
        phased(Z, b),
      ]).flat();
    default:
      throw Error("No rotation for " + name);
  }
}

// Continuous interpolation of a gate on the spinor. The global phase
// matters for the displayed entries, even though it disappears from r.
export function rotateState(
  state: State,
  { axis: [x, y, z], angle, phase = 0 }: Rotation,
  fraction = 1,
): State {
  if (state.length !== 2) throw RangeError("One qubit required.");
  const c = Math.cos((angle * fraction) / 2),
    s = Math.sin((angle * fraction) / 2);
  const re = Math.cos(phase * fraction),
    im = Math.sin(phase * fraction);
  const [a, b] = state;
  return [
    dot([c, -z * s], [-y * s, -x * s], a, b),
    dot([y * s, -x * s], [c, z * s], a, b),
  ].map(([u, v]) => [u * re - v * im, u * im + v * re] as const);
}

// Rodrigues' formula preserves the distance from the origin, including zero.
export function rotate(
  [x, y, z]: Vector,
  { axis: [a, b, c], angle }: Rotation,
  fraction = 1,
): Vector {
  const co = Math.cos(angle * fraction),
    si = Math.sin(angle * fraction);
  const k = (x * a + y * b + z * c) * (1 - co);
  return [
    x * co + (b * z - c * y) * si + a * k,
    y * co + (c * x - a * z) * si + b * k,
    z * co + (a * y - b * x) * si + c * k,
  ];
}
