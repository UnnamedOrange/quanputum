import { useState } from "react";
import { BlochPanel } from "../components/BlochPanel";
import { Samples } from "../components/Samples";
import { amplitude, decimal } from "../components/amplitude";
import { useLanguage } from "../language";
import { compileInput } from "../problems/judge";
import type { Example } from "../problems/model";
import { bloch } from "../quantum/bloch";
import { simulateCompiled } from "../quantum/device";
import { pure } from "../quantum/ensemble";
import { gates, ket, wiresOf, type Operation } from "../quantum/gates";
import {
  fidelity,
  probability,
  type Complex,
  type State,
} from "../quantum/simulator";
import { GateInput } from "./GateInput";
import "./gate-demo.css";

interface Props {
  operation: Operation;
  cases: Example[];
}

function compare(example: Example, op: Operation) {
  return {
    before: simulateCompiled(compileInput(example, [])),
    after: simulateCompiled(compileInput(example, [op])),
  };
}

function firstChange({ operation, cases }: Props) {
  // A basis input can hide a phase gate or leave a control inactive.
  const index = cases.findIndex((example) => {
    const { before, after } = compare(example, operation);
    return fidelity(before, after) < 1 - 1e-10;
  });
  return Math.max(0, index);
}

function ComponentValue({ value }: { value: Complex }) {
  const [real, imag] = value;
  const x = 18 + real * 14,
    y = 18 - imag * 14;
  const weight = probability(value);
  return (
    <td>
      <div className="gate-value">
        <svg viewBox="0 0 36 36" aria-hidden="true">
          <g fill="none" stroke="var(--line)">
            <circle cx="18" cy="18" r="14" />
            <path d="M2 18H34 M18 2V34" />
          </g>
          <path stroke="currentColor" strokeWidth="2" d={`M18 18L${x} ${y}`} />
          <circle
            cx={x}
            cy={y}
            r="2.5"
            fill={weight < 1e-12 ? "var(--muted)" : "currentColor"}
          />
        </svg>
        <div>
          <span>{amplitude(value, 3)}</span>
          <small>{decimal(weight * 100, 2)}%</small>
        </div>
      </div>
    </td>
  );
}

export function Comparison({
  before,
  after,
  width,
}: {
  before: State;
  after: State;
  width: number;
}) {
  const { t } = useLanguage();
  return (
    <table className="gate-comparison">
      <caption className="gate-caption">
        {t(
          "圆内的线段表示振幅，长度是大小，方向是相位。百分比表示测量概率。",
          "Each line represents an amplitude. Its length gives the magnitude and its direction gives the phase. Percentages show measurement probabilities.",
        )}
      </caption>
      <thead>
        <tr>
          <th>{t("基态", "Basis")}</th>
          <th>{t("操作前", "Before")}</th>
          <th>{t("操作后", "After")}</th>
        </tr>
      </thead>
      <tbody>
        {before.map(
          (v, i) =>
            probability(v) + probability(after[i]) > 1e-12 && (
              <tr key={i}>
                <th className="mono" scope="row">
                  {ket(i, width)}
                </th>
                <ComponentValue value={v} />
                <ComponentValue value={after[i]} />
              </tr>
            ),
        )}
      </tbody>
    </table>
  );
}
const symbols = ["θ", "φ", "λ"];
function angleLabel(angle: number) {
  if (angle === 0) return "0";
  const factor = Math.abs(angle) / Math.PI;
  const sign = angle < 0 ? "−" : "";
  for (const divisor of [1, 2, 3, 4, 6, 8, 12]) {
    const n = Math.round(divisor * factor);
    if (Math.abs(n - divisor * factor) < 1e-8) {
      return (
        sign + (n === 1 ? "" : n) + "π" + (divisor === 1 ? "" : "/" + divisor)
      );
    }
  }
  return decimal(angle, 3);
}

function Experiment({ operation, cases }: Props) {
  const { t } = useLanguage();
  const [name] = operation;
  const count = gates[name][0];
  const wires = wiresOf(operation);
  const original = operation.slice(1, count + 1) as number[];
  const [angles, setAngles] = useState(original);
  const [index, setIndex] = useState(() => firstChange({ operation, cases }));
  const example = cases[index];
  const op: Operation = [name, ...angles, ...wires];
  const { before, after } = compare(example, op);
  return (
    <>
      <div className="row between gate-input">
        <GateInput cases={cases} index={index} onChange={setIndex} />
        <span className="mono">
          {name.toUpperCase()} ({wires.map((q) => "q" + q).join(", ")})
        </span>
      </div>
      {angles.map((angle, i) => (
        <label key={i} className="gate-angle">
          <span>{symbols[i]}</span>
          <input
            type="range"
            min="-360"
            max="360"
            step="15"
            value={(angle * 180) / Math.PI}
            aria-valuetext={angleLabel(angle)}
            onChange={(e) => {
              const value = (e.target.valueAsNumber * Math.PI) / 180;
              setAngles(angles.map((a, j) => (j === i ? value : a)));
            }}
          />
          <output>{angleLabel(angle)}</output>
        </label>
      ))}
      {count > 0 && (
        <button
          className="link restore-angles"
          type="button"
          disabled={angles.every((v, i) => Math.abs(v - original[i]) < 1e-10)}
          onClick={() => setAngles(original)}
        >
          {t("恢复题目角度", "Restore angles")}
        </button>
      )}

      {example.width === 1 && (
        <BlochPanel
          vector={bloch(after)}
          op={op}
          state={after}
          samples={pure(after)}
        />
      )}
      <Comparison before={before} after={after} width={example.width} />
      {example.width > 1 && (
        <Samples key={JSON.stringify([op, index])} source={pure(after)} />
      )}
    </>
  );
}

export function GateDemo(props: Props) {
  const { t } = useLanguage();
  return (
    <details className="gate-demo" open>
      <summary>{t("观察门的作用", "Explore the gate")}</summary>
      <Experiment {...props} />
    </details>
  );
}
