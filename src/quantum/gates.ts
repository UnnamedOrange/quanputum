export const limits = { qubits: 10, gates: 512, characters: 20000 } as const;

// Angles precede qubits. The last qubit is the target (except for exchanges).
export const gates = {
  id: [0, 1, "恒等"],
  x: [0, 1, "比特翻转"],
  y: [0, 1, "泡利 Y"],
  z: [0, 1, "相位翻转"],
  h: [0, 1, "Hadamard"],
  s: [0, 1, "相位 π/2"],
  sdg: [0, 1, "相位 −π/2"],
  t: [0, 1, "相位 π/4"],
  tdg: [0, 1, "相位 −π/4"],
  sx: [0, 1, "√X"],
  sxdg: [0, 1, "√X 的逆"],
  p: [1, 1, "相位"],
  rx: [1, 1, "绕 X 轴旋转"],
  ry: [1, 1, "绕 Y 轴旋转"],
  rz: [1, 1, "绕 Z 轴旋转"],
  u: [3, 1, "通用单比特门"],
  cx: [0, 2, "受控 X"],
  cy: [0, 2, "受控 Y"],
  cz: [0, 2, "受控 Z"],
  ch: [0, 2, "受控 H"],
  cp: [1, 2, "受控相位"],
  crx: [1, 2, "受控 RX"],
  cry: [1, 2, "受控 RY"],
  crz: [1, 2, "受控 RZ"],
  swap: [0, 2, "交换"],
  ccx: [0, 3, "Toffoli"],
  cswap: [0, 3, "受控交换"],
} as const;
export type Gate = keyof typeof gates;
export type Operation = readonly [Gate, ...number[]];
export interface Circuit {
  width: number;
  ops: readonly Operation[];
}

export function validate(
  { width, ops }: Circuit,
  gateLimit: number = limits.gates,
) {
  if (!Number.isInteger(width) || width < 1 || width > limits.qubits)
    throw Error(`量子比特数须为 1 至 ${limits.qubits}。`);
  if (!Array.isArray(ops) || ops.length > gateLimit)
    throw Error(`电路最多包含 ${gateLimit} 个门。`);
  for (const op of ops as readonly Operation[]) {
    if (
      !Array.isArray(op) ||
      typeof op[0] !== "string" ||
      !Object.hasOwn(gates, op[0])
    )
      throw Error("未知量子门。");
    const [name, ...args] = op;
    const [angles, count] = gates[name];
    if (args.length !== angles + count || !args.every(Number.isFinite))
      throw Error(`${name} 参数数量或数值有误。`);
    const wires = args.slice(angles);
    if (
      !wires.every((q) => Number.isInteger(q) && q >= 0 && q < width) ||
      new Set(wires).size !== count
    )
      throw Error(`${name} 需要 ${count} 个不同的有效量子比特索引。`);
  }
}

export function wiresOf(op: Operation) {
  return op.slice(1 + gates[op[0]][0]) as number[];
}
export function ket(index: number, width: number) {
  return "|" + index.toString(2).padStart(width, "0") + "⟩";
}
