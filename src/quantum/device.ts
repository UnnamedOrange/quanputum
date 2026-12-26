import { gates, limits, validate, type Circuit, type Gate } from "./gates.ts";
import { probability, sample, simulate, type State } from "./simulator.ts";

export interface Capabilities {
  readonly name: string;
  readonly maxQubits: number;
  readonly maxGates: number;
  readonly gates: readonly Gate[];
  readonly statevector: boolean;
  readonly maxShots: number;
}
export type Readout =
  | { kind: "statevector" }
  | { kind: "counts"; shots: number };
export interface Experiment {
  readonly id: string;
  readonly circuit: Circuit;
  readonly readout: Readout;
}
export type Measurement =
  | { kind: "statevector"; state: State }
  | { kind: "counts"; counts: number[] };

// Each request starts in |0...0>. A provider must reset between shots.
// The caller owns scheduling, while cancellation is forwarded to the device.
export interface QuantumDevice {
  readonly capabilities: Capabilities;
  execute(request: Experiment, signal: AbortSignal): Promise<Measurement>;
}

// Initialization may add one X per qubit and a separate preparation circuit.
// The learner's circuit and the preparation are each validated independently.
const compiledGateLimit = 2 * limits.gates + limits.qubits;
export function simulateCompiled(circuit: Circuit, basis = 0) {
  return simulate(circuit, basis, compiledGateLimit);
}

export const simulator: QuantumDevice = {
  capabilities: {
    name: "Statevector",
    maxQubits: limits.qubits,
    maxGates: compiledGateLimit,
    gates: Object.keys(gates) as Gate[],
    statevector: true,
    maxShots: 8192,
  },
  async execute({ circuit, readout }, signal) {
    signal.throwIfAborted();
    const state = simulateCompiled(circuit);
    return readout.kind === "counts"
      ? { kind: "counts", counts: sample(state, readout.shots) }
      : { kind: "statevector", state };
  },
};

export async function execute(
  device: QuantumDevice,
  request: Experiment,
  signal: AbortSignal,
) {
  signal.throwIfAborted();
  const { circuit, readout } = request;
  const caps = device.capabilities;
  validate(circuit, caps.maxGates);
  if (
    circuit.width > caps.maxQubits ||
    circuit.ops.length > caps.maxGates ||
    circuit.ops.some(([g]) => !caps.gates.includes(g))
  )
    throw Error("The device does not support this circuit.");
  if (readout.kind === "statevector" && !caps.statevector)
    throw Error("This task requires exact statevectors.");
  if (
    readout.kind === "counts" &&
    (!Number.isInteger(readout.shots) ||
      readout.shots < 1 ||
      readout.shots > caps.maxShots)
  )
    throw Error("Invalid shot count.");
  const result = await device.execute(request, signal);
  signal.throwIfAborted();
  const size = 2 ** circuit.width;
  if (result.kind !== readout.kind) throw Error("Unexpected device readout.");
  if (result.kind === "statevector") {
    let norm = 0;
    for (const v of result.state) {
      if (v?.length !== 2 || !Number.isFinite(v[0]) || !Number.isFinite(v[1]))
        throw Error("Invalid amplitude.");
      norm += probability(v);
    }
    if (
      result.state.length !== size ||
      !Number.isFinite(norm) ||
      Math.abs(norm - 1) > 1e-8
    )
      throw Error("Invalid statevector.");
  } else if (
    readout.kind !== "counts" ||
    result.counts.length !== size ||
    Array.from(result.counts).some((v) => !Number.isSafeInteger(v) || v < 0) ||
    result.counts.reduce((a, b) => a + b, 0) !== readout.shots
  )
    throw Error("Invalid shot distribution.");
  return result;
}
