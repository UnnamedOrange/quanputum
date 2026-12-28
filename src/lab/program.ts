import { program } from "../problems/model.ts";
import { gates, validate, type Circuit } from "../quantum/gates.ts";

function angle(value: number) {
  if (value === 0) return "0";
  const sign = value < 0 ? "-" : "";
  for (let d = 1; d <= 24; d++) {
    const n = Math.round((d * Math.abs(value)) / Math.PI);
    if (
      n > 0 &&
      n <= 48 &&
      Math.abs((n * Math.PI) / d - Math.abs(value)) < 1e-14
    )
      return (
        sign + (n === 1 ? "" : n + " * ") + "pi" + (d === 1 ? "" : " / " + d)
      );
  }
  return String(value);
}

// Export the complete preparation from |0…0⟩ followed by the selected operations.
export function circuitProgram(circuit: Circuit) {
  validate(circuit);
  return program(
    circuit.ops
      .map(([gate, ...args]) => {
        const [angles] = gates[gate];
        const params = args.map((v, i) => (i < angles ? angle(v) : String(v)));
        return "qc." + gate + "(" + params.join(", ") + ")";
      })
      .join("\n"),
  );
}
