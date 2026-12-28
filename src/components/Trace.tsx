import { ChevronLeft, ChevronRight, Dices } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "../language";
import { compileInput } from "../problems/judge";
import { bloch } from "../quantum/bloch";
import { execute, simulateCompiled, simulator } from "../quantum/device";
import {
  gates,
  ket,
  wiresOf,
  type Circuit,
  type Operation,
} from "../quantum/gates";
import { probability, type State } from "../quantum/simulator";
import { amplitude, decimal } from "./amplitude";
import { BlochPanel } from "./BlochPanel";
import "./trace.css";

function GateSymbol({ op }: { op: Operation }) {
  const [name] = op,
    wires = wiresOf(op);
  const swap = name.endsWith("swap");
  const controls = wires.length - (swap ? 2 : 1);
  const y = (q: number) => 22 + 40 * q;
  const angle = op
    .slice(1, 1 + gates[name][0])
    .map((n) => decimal(Number(n)))
    .join(", ");
  return (
    <svg width="62" height="100%">
      <title>
        {name}({op.slice(1).join(", ")})
      </title>
      <line
        x1="31"
        y1={y(Math.min(...wires))}
        x2="31"
        y2={y(Math.max(...wires))}
        stroke="currentColor"
        strokeWidth="1.6"
      />
      {wires.map((q, i) => (
        <g key={q} transform={"translate(31 " + y(q) + ")"}>
          {i < controls ? (
            <circle r="5" fill="currentColor" />
          ) : swap ? (
            <path
              d="M-7 -7L7 7M-7 7L7 -7"
              stroke="currentColor"
              strokeWidth="2.5"
            />
          ) : name === "cx" || name === "ccx" ? (
            <>
              <circle
                r="12"
                stroke="currentColor"
                strokeWidth="1.7"
                fill="var(--panel)"
              />
              <path
                d="M0 -12V12M-12 0H12"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </>
          ) : (
            <>
              <rect
                width="40"
                height="28"
                x="-20"
                y="-14"
                rx="5"
                fill="var(--soft)"
                stroke="currentColor"
              />
              <text textAnchor="middle" y="4" fontSize="12" fill="currentColor">
                {name.slice(controls).toUpperCase()}
              </text>
            </>
          )}
        </g>
      ))}
      {angle && (
        <text
          textAnchor="middle"
          x="31"
          y="98%"
          fontSize="10"
          fill="currentColor"
        >
          {angle.length > 9 ? "θ, φ, λ" : angle}
        </text>
      )}
    </svg>
  );
}

function QubitView({ state, width }: { state: State; width: number }) {
  const { t } = useLanguage();
  const [wire, setWire] = useState(0);
  const vector = bloch(state, wire);
  return (
    <details className="trace-qubit">
      <summary>{t("布洛赫球", "Bloch sphere")}</summary>
      {width > 1 && (
        <label className="row">
          {t("查看量子比特", "Inspect qubit")}
          <select
            className="mono"
            value={wire}
            onChange={(e) => setWire(Number(e.target.value))}
          >
            {Array.from({ length: width }, (_, q) => (
              <option key={q} value={q}>
                q{q}
              </option>
            ))}
          </select>
        </label>
      )}
      <BlochPanel vector={vector} state={width === 1 ? state : undefined} />
      {width > 1 && (
        <small>
          {t(
            "单个量子比特的状态不足以确定它和其他量子比特的关联。联合态的振幅保留了这些信息。",
            "A single qubit’s state does not determine its correlations with other qubits. The joint state amplitudes retain that information.",
          )}
        </small>
      )}
    </details>
  );
}
interface Props {
  circuit: Circuit;
  basis?: number;
  prepare?: readonly Operation[];
  expected?: State;
  finalState?: State;
}
const empty: Operation[] = [];
export function Trace({
  circuit,
  basis = 0,
  prepare = empty,
  expected,
  finalState,
}: Props) {
  const { t } = useLanguage();
  const { width, ops } = circuit;
  const [step, setStep] = useState(ops.length);
  const [samples, setSamples] = useState<number[]>();
  const [shots, setShots] = useState(1024);
  const controller = useRef<AbortController | null>(null);
  const [measuring, setMeasuring] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => () => controller.current?.abort(), []);
  function clearSamples() {
    controller.current?.abort();
    setSamples(undefined);
    setMeasuring(false);
    setUnavailable(false);
  }
  async function measure() {
    const current = new AbortController();
    controller.current = current;
    setMeasuring(true);
    setUnavailable(false);
    try {
      const result = await execute(
        simulator,
        {
          id: crypto.randomUUID(),
          circuit: compileInput({ basis, prepare, width }, ops.slice(0, step)),
          readout: { kind: "counts", shots },
        },
        current.signal,
      );
      if (!current.signal.aborted && result.kind === "counts")
        setSamples(result.counts);
    } catch {
      if (!current.signal.aborted) setUnavailable(true);
    } finally {
      if (!current.signal.aborted) setMeasuring(false);
    }
  }
  const [zeros, setZeros] = useState(false);
  const state = useMemo(
    () =>
      step === ops.length && finalState
        ? finalState
        : simulateCompiled(
            { width, ops: [...prepare, ...ops.slice(0, step)] },
            basis,
          ),
    [basis, prepare, ops, step, width, finalState],
  );
  function move(to: number) {
    setStep(to);
    clearSamples();
  }
  const wires = Array.from({ length: width }, (_, i) => i);
  const active = ops[step - 1];
  return (
    <div className="trace">
      <div className="row between step">
        <div className="mono">
          {step === 0
            ? t("输入态", "Input")
            : active &&
              active[0] +
                "(" +
                active
                  .slice(1)
                  .map((n) => decimal(Number(n)))
                  .join(", ") +
                ")"}
        </div>
        <div className="row">
          <button
            className="icon"
            aria-label={t("上一步", "Previous step")}
            disabled={!step}
            onClick={() => move(step - 1)}
          >
            <ChevronLeft />
          </button>
          <span>
            {step} / {ops.length}
          </span>
          <button
            className="icon"
            aria-label={t("下一步", "Next step")}
            disabled={step === ops.length}
            onClick={() => move(step + 1)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="wire-scroll">
        <div className="wires" style={{ height: width * 40 + 21 }}>
          {wires.map((q) => (
            <div className="wire mono" style={{ top: q * 40 + 22 }} key={q}>
              <span>q{q}</span>
            </div>
          ))}
          {ops.map((op, i) => (
            <button
              key={i}
              aria-label={i + 1 + " · " + op.join(" ")}
              aria-pressed={i + 1 === step}
              className={"gate" + (i >= step ? " future" : "")}
              onClick={() => move(i + 1)}
            >
              <GateSymbol op={op} />
            </button>
          ))}
        </div>
      </div>
      {ops.length > 0 && (
        <input
          type="range"
          min={0}
          max={ops.length}
          value={step}
          onChange={(e) => move(+e.target.value)}
          aria-label={t("电路步数", "Circuit step")}
        />
      )}
      <div className="row between state-tools">
        <label className="row">
          <input
            type="checkbox"
            checked={zeros}
            onChange={(e) => setZeros(e.target.checked)}
          />
          {t("显示零振幅", "Show zeros")}
        </label>
        <div className="row">
          <select
            value={shots}
            onChange={(e) => {
              setShots(+e.target.value);
              clearSamples();
            }}
            aria-label={t("采样次数", "Shots")}
          >
            {[128, 1024, 4096, 8192].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          <button className="secondary" disabled={measuring} onClick={measure}>
            <Dices />
            {t("采样", "Sample")}
          </button>
        </div>
      </div>
      {unavailable && (
        <p role="alert" className="danger">
          {t("无法完成采样，请重试。", "Sampling failed. Try again.")}
        </p>
      )}
      <div className="state-grid">
        <table>
          <thead>
            <tr>
              <th>{t("基态", "Basis")}</th>
              <th>{t("振幅", "Amplitude")}</th>
              {expected && <th>{t("目标振幅", "Target")}</th>}
              <th>{t("概率", "Probability")}</th>
              {samples && <th>{t("计数", "Count")}</th>}
            </tr>
          </thead>
          <tbody>
            {state.map((v, i) => {
              const p = probability(v);
              if (
                !zeros &&
                p < 1e-14 &&
                (!expected || probability(expected[i]) < 1e-14)
              )
                return null;
              return (
                <tr className="mono" key={i}>
                  <td>{ket(i, width)}</td>
                  <td>{amplitude(v)}</td>
                  {expected && <td>{amplitude(expected[i])}</td>}
                  <td>
                    <div className="row">
                      <span className="track">
                        <span style={{ width: p * 100 + "%" }} />
                      </span>
                      {decimal(p * 100)}%
                    </div>
                  </td>
                  {samples && <td>{samples[i]}</td>}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <QubitView width={width} state={state} />
    </div>
  );
}
