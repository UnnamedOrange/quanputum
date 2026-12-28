import { decimal } from "../components/amplitude";
import { measurement, type Source } from "./sampling";

export type MapStep = "row" | "column" | "point";

const sources: Source[] = [
  { start: 0, hadamard: false },
  { start: 1, hadamard: false },
  { start: 0, hadamard: true },
  { start: 1, hadamard: true },
];

// The table sorts these four preparations by their ideal measurement
// probabilities. Their only coordinates are −1, 0 and 1 up to roundoff.
export const placements = sources.map((source) => {
  const x = measurement(source, "x");
  const z = measurement(source, "z");
  return {
    id: source.start + (source.hadamard ? "h" : ""),
    source,
    x,
    z,
    column: Math.round(x.coordinate),
    row: Math.round(z.coordinate),
  };
});

export type PlotEntry = (typeof placements)[number];

export function signed(value: number) {
  const n = decimal(value, 3);
  if (n === "0") return n;
  return value < 0 ? n.replace("-", "−") : "+" + n;
}
