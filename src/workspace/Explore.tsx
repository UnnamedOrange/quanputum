import { useState } from "react";
import { BlochPanel } from "../components/BlochPanel";
import { Samples } from "../components/Samples";
import { useLanguage } from "../language";
import { compileInput } from "../problems/judge";
import {
  explorationInputs,
  type Example,
  type Exploration,
} from "../problems/model";
import { bloch } from "../quantum/bloch";
import { simulateCompiled } from "../quantum/device";
import { pure } from "../quantum/ensemble";
import { probability, type State } from "../quantum/simulator";
import { Choices } from "./Choices";
import type { CircuitAction } from "./CircuitAction";
import { Comparison } from "./GateDemo";
import { GateInput } from "./GateInput";
import { LessonText } from "./Lesson";

function bits(state: State, width: number) {
  const index = state.findIndex((v) => probability(v) > 1 - 1e-10);
  if (index >= 0) return index.toString(2).padStart(width, "0");
}

function Register({ input, output }: { input: string; output: string }) {
  const { t } = useLanguage();
  return (
    <table className="register">
      <thead>
        <tr>
          <th>{t("位序", "Wire")}</th>
          {[...input].map((_, i) => (
            <th key={i} className="mono">
              q{input.length - i - 1}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {[input, output].map((value, row) => (
          <tr key={row}>
            <th scope="row">{row ? t("输出", "Out") : t("输入", "In")}</th>
            {[...value].map((digit, i) => (
              <td key={i}>
                <span
                  className={row && input[i] !== digit ? "changed" : undefined}
                >
                  {digit}
                </span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Explore({
  config,
  cases,
}: {
  config: Exploration;
  cases: Example[];
}) {
  return (
    <CircuitComparison
      inputs={explorationInputs(config, cases)}
      config={config}
    />
  );
}
export function CircuitComparison({
  action,
  inputs,
  config,
}: {
  action?: CircuitAction;
  inputs: readonly Omit<Example, "target">[];
  config: Pick<Exploration, "options" | "focus" | "display">;
}) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [step, select] = useState(0);
  const example = inputs[index];
  const option = config.options[step - 1];
  const ops = option?.ops ?? [];
  const input = simulateCompiled(compileInput(example, []));
  const circuit = compileInput(example, ops);
  const state = simulateCompiled(circuit);
  const source = pure(state);
  const width = example.width;
  const from = bits(input, width),
    to = bits(state, width);
  const last = ops.at(-1);
  const repeated = ops.every(
    (op) => op.length === last?.length && op.every((v, i) => v === last[i]),
  );
  return (
    <div className="discovery explore">
      <div className="trial-heading gate-input">
        <GateInput cases={inputs} index={index} onChange={setIndex} />
        <span className="mono">n = {width}</span>
      </div>
      <div className="trial-tools">
        <Choices
          title={t("比较", "Compare")}
          value={step}
          onChange={select}
          values={[0, ...config.options.map((_, i) => i + 1)]}
          label={(v) => {
            if (!v) return t("原态", "Input");
            const label = config.options[v - 1].label;
            return typeof label === "string" ? label : t(...label);
          }}
        />
      </div>
      {width === 1 && config.display !== "register" ? (
        <BlochPanel
          vector={bloch(state)}
          state={state}
          samples={source}
          op={last}
          repetitions={repeated ? Math.max(ops.length, 1) : 1}
        />
      ) : (
        <>
          {from && to ? (
            <Register input={from} output={to} />
          ) : (
            <Comparison before={input} after={state} width={width} />
          )}
          <Samples key={index + "-" + step} source={source} />
        </>
      )}
      <small className="trial-note">
        <LessonText>{t(...config.focus)}</LessonText>
      </small>
      {action?.(circuit)}
    </div>
  );
}
