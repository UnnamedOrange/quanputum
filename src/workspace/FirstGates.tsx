import { ArrowRight, FileCode2, Play } from "lucide-react";
import { useState } from "react";
import { SampleCounts } from "../components/Samples";
import { useLanguage } from "../language";
import { type Circuit, type Operation } from "../quantum/gates";
import { sample, simulate } from "../quantum/simulator";
import { Choices } from "./Choices";
import type { CircuitAction } from "./CircuitAction";
import "./first-gates.css";

const sequences = {
  x: [[], ["x"], ["x", "x"]],
  id: [[], ["x"], ["id"]],
  h: [[], ["x"], ["h"]],
  recover: [[], ["h"], ["h", "h"]],
} as const;
const defaults = { x: 1, id: 2, h: 2, recover: 1 };
type Sequence = keyof typeof sequences;

function Readings({
  circuit,
  initial,
  option,
}: {
  circuit: Circuit;
  initial: number;
  option: number;
}) {
  const { t } = useLanguage();
  const [trials, record] = useState<Record<string, number[]>>({});
  const trialKey = (start: number) => option + ":" + start;
  function run(shots: 1 | 100) {
    const counts = sample(simulate(circuit), shots);
    record({ ...trials, [trialKey(initial)]: counts });
  }
  return (
    <div className="first-results">
      <div className="row">
        <button type="button" className="primary" onClick={() => run(1)}>
          <Play />
          {t("运行一次", "Run once")}
        </button>
        <button type="button" className="secondary" onClick={() => run(100)}>
          {t("运行 100 次", "Run 100 times")}
        </button>
      </div>
      <div className="first-trials" role="status" aria-atomic="true">
        {[0, 1].map((start) => {
          const counts = trials[trialKey(start)];
          return (
            <div
              className="first-outcome"
              aria-current={start === initial}
              key={start}
            >
              <span>
                {t("起点", "Start")} {start}
                <ArrowRight /> {t("读数", "Reading")}
              </span>
              <div>
                {counts ? (
                  <strong>
                    <SampleCounts counts={counts} />
                  </strong>
                ) : (
                  t("未测量", "Not run")
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function FirstGates({
  lesson,
  action,
}: {
  lesson: Sequence;
  action?: CircuitAction;
}) {
  const { t } = useLanguage();
  const [initial, start] = useState<number>(0);
  const [index, select] = useState(defaults[lesson]);
  const sequence = sequences[lesson];
  const gates = sequence[index];
  const ops: Operation[] = gates.map((g) => [g, 0]);
  const circuit: Circuit = {
    width: 1,
    ops: initial ? [["x", 0], ...ops] : ops,
  };
  return (
    <div className="discovery first-gates">
      <div className="trial-heading">
        <Choices
          title={t("起点", "Start")}
          values={[0, 1]}
          value={initial}
          label={String}
          onChange={start}
        />
        <Choices
          title={t("操作", "Gate")}
          values={sequence.map((_, i) => i)}
          value={index}
          onChange={select}
          label={(i) => {
            const s = sequence[i];
            if (!s.length) return t("不加门", "None");
            const name = s[0].toUpperCase();
            return s.length === 1 ? name : name + " × " + s.length;
          }}
        />
      </div>
      <section className="first-code">
        <div className="row">
          <FileCode2 />
          <strong>{t("电路代码", "Circuit code")}</strong>
          <span className="mono">Python</span>
        </div>
        {gates.length ? (
          <pre>
            {gates.map((gate, i) => (
              <code key={i}>
                qc.<b>{gate}</b>(<span>0</span>)
              </code>
            ))}
          </pre>
        ) : (
          <div className="first-blank">
            {t("不添加任何操作", "No operation added")}
          </div>
        )}
      </section>
      <div className="first-wire">
        <div>
          <span>{t("制备", "Prepare")}</span>
          <b>{initial}</b>
        </div>
        <div>
          <span className="mono">q0</span>
          <div className="first-track">
            {gates.map((gate, i) => (
              <strong key={i}>{gate.toUpperCase()}</strong>
            ))}
          </div>
        </div>
        <div>
          <span>{t("测量", "Measure")}</span>
          <b>
            <ArrowRight />
            {t("读数", "Bit")}
          </b>
        </div>
      </div>
      <Readings initial={initial} option={index} circuit={circuit} />
      <small className="trial-note">
        {t(
          "起点由实验提供。qc 是电路，括号里的 0 指定第一个量子比特 q0。每次运行都重新制备，最后测量一次。",
          "The experiment provides the input. qc is the circuit. The 0 in parentheses selects the first qubit, q0. Each run prepares a fresh input and measures once at the end.",
        )}
      </small>
      {action?.(
        circuit,
        initial
          ? t(
              "副本用第一行 X 准备起点 1。",
              "The first X in the copy prepares input 1.",
            )
          : undefined,
      )}
    </div>
  );
}
