import {
  gates,
  limits,
  validate,
  wiresOf,
  type Circuit,
  type Gate,
  type Operation,
} from "./gates.ts";
export type Complex = readonly [number, number];
export type State = readonly Complex[];
type Matrix = readonly [Complex, Complex, Complex, Complex];
const zero: Complex = [0, 0],
  one: Complex = [1, 0],
  neg: Complex = [-1, 0];
const { sin, cos, PI, SQRT1_2: r } = Math;
function polar(a: number, k = 1): Complex {
  return [k * cos(a), k * sin(a)];
}
function phase(a: number): Matrix {
  return [one, zero, zero, polar(a)];
}

function matrix(name: Gate, [a, b, c]: number[]): Matrix {
  switch (name) {
    case "id":
      return [one, zero, zero, one];
    case "h":
    case "ch":
      return [
        [r, 0],
        [r, 0],
        [r, 0],
        [-r, 0],
      ];
    case "x":
    case "cx":
    case "ccx":
      return [zero, one, one, zero];
    case "y":
    case "cy":
      return [zero, [0, -1], [0, 1], zero];
    case "z":
    case "cz":
      return [one, zero, zero, neg];
    case "sx":
    case "sxdg": {
      const i = name === "sx" ? 0.5 : -0.5;
      return [
        [0.5, i],
        [0.5, -i],
        [0.5, -i],
        [0.5, i],
      ];
    }
    case "s":
      return phase(PI / 2);
    case "sdg":
      return phase(-PI / 2);
    case "t":
      return phase(PI / 4);
    case "tdg":
      return phase(-PI / 4);
    case "p":
    case "cp":
      return phase(a);
    case "rx":
    case "crx":
      return [
        [cos(a / 2), 0],
        [0, -sin(a / 2)],
        [0, -sin(a / 2)],
        [cos(a / 2), 0],
      ];
    case "ry":
    case "cry":
      return [
        [cos(a / 2), 0],
        [-sin(a / 2), 0],
        [sin(a / 2), 0],
        [cos(a / 2), 0],
      ];
    case "rz":
    case "crz":
      return [polar(-a / 2), zero, zero, polar(a / 2)];
    case "u":
      return [
        [cos(a / 2), 0],
        polar(c, -sin(a / 2)),
        polar(b, sin(a / 2)),
        polar(b + c, cos(a / 2)),
      ];
    default:
      throw Error("交换门不使用单比特矩阵。");
  }
}

export function dot(
  [a, b]: Complex,
  [c, d]: Complex,
  [x, y]: Complex,
  [z, w]: Complex,
): Complex {
  return [a * x - b * y + c * z - d * w, a * y + b * x + c * w + d * z];
}

// Qiskit labels states |q[n-1] ... q[0]⟩. Pair indices that differ at the target.
function apply(state: Complex[], op: Operation) {
  const [name, ...params] = op;
  const wires = wiresOf(op);
  const target = 1 << wires.pop()!;
  const swap = name === "swap" || name === "cswap";
  const other = swap ? 1 << wires.pop()! : 0;
  const mask = wires.reduce((m, q) => m | (1 << q), 0);
  const m = swap ? null : matrix(name, params.slice(0, gates[name][0]));
  for (let i = 0; i < state.length; i++) {
    if ((i & target) !== 0 || (i & mask) !== mask || (i & other) !== other)
      continue;
    const j = i ^ target ^ other;
    const x = state[i],
      y = state[j];
    state[i] = m ? dot(m[0], m[1], x, y) : y;
    state[j] = m ? dot(m[2], m[3], x, y) : x;
  }
}

export function simulate(
  circuit: Circuit,
  basis = 0,
  gateLimit: number = limits.gates,
): State {
  validate(circuit, gateLimit);
  const size = 2 ** circuit.width;
  if (!Number.isInteger(basis) || basis < 0 || basis >= size)
    throw Error("初态超出范围。");
  const state = Array<Complex>(size).fill(zero);
  state[basis] = one;
  for (const op of circuit.ops) apply(state, op);
  return state;
}

export function probability([a, b]: Complex) {
  return a * a + b * b;
}
export function fidelity(x: State, y: State) {
  if (x.length !== y.length) throw Error("量子态维度不同。");
  let re = 0,
    im = 0;
  for (let i = 0; i < x.length; i++) {
    const [a, b] = x[i],
      [c, d] = y[i];
    re += a * c + b * d;
    im += a * d - b * c;
  }
  return Math.min(1, re * re + im * im);
}

export function sample(state: State, shots: number, random = Math.random) {
  const counts = Array<number>(state.length).fill(0);
  const cumulative: number[] = [];
  let total = 0;
  for (const value of state) cumulative.push((total += probability(value)));
  for (let i = 0; i < shots; i++) {
    const p = random() * total;
    let lo = 0,
      hi = counts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (p < cumulative[mid]) hi = mid;
      else lo = mid + 1;
    }
    counts[lo]++;
  }
  return counts;
}
