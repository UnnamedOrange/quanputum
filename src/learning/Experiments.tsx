import { useState } from "react";
import { BlochPanel, Odds, StateNumbers } from "../components/BlochPanel";
import { BlochSphere } from "../components/BlochSphere";
import { Samples } from "../components/Samples";
import { decimal } from "../components/amplitude";
import { useLanguage, type Text } from "../language";
import { bloch } from "../quantum/bloch";
import {
  average,
  chances,
  interfere,
  pure,
  repeat,
  type Ensemble,
} from "../quantum/ensemble";
import { ket } from "../quantum/gates";
import { Choices } from "../workspace/Choices";
import type { CircuitAction } from "../workspace/CircuitAction";
import { VectorPlot, type VectorView } from "./VectorPlot";
import {
  equator,
  equatorCircuit,
  meridian,
  meridianCircuit,
  mixtureCircuit,
  pairCircuit,
  pairState,
  rotated,
  type Pair,
  type Readout,
} from "./preparations";

function Dial({
  label,
  max = 100,
  value,
  unit = "%",
  onChange,
}: {
  label: string;
  max?: number;
  value: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="concept-slider">
      <span>{label}</span>
      <output>
        {value}
        {unit}
      </output>
      <input
        type="range"
        min="0"
        max={max}
        step={1}
        value={value}
        aria-label={label}
        aria-valuetext={value + unit}
        onChange={(e) => onChange(e.target.valueAsNumber)}
      />
    </label>
  );
}

function amplitudeNote(value: number, sign: 1 | -1, axis: "x" | "z", t: Text) {
  if (value === 0)
    return t(
      "读数 1 对应的振幅为 0。给 0 加上负号，数值仍然是 0。",
      "The amplitude for outcome 1 is zero. Its negative is still zero.",
    );
  if (value === 100)
    return t(
      "读数 0 对应的振幅为 0。此时改变读数 1 对应的振幅符号，相当于把整个态向量乘以 −1。沿任何方向测量，概率都不变。",
      "The amplitude for 0 is zero. Flipping the sign of the amplitude for 1 multiplies the whole state vector by −1. All measurement probabilities stay the same.",
    );
  if (value === 50)
    return sign === 1
      ? t(
          "两个振幅都是 1/√2。这是从 0 做一次 H 得到的加态 |+⟩。直接测量时，两个读数各占一半。再做一次 H 就一定读到 0。",
          "Both amplitudes are 1/√2. This is the plus state |+⟩ made by applying H to 0. Direct measurement gives equal odds. One extra H makes 0 certain.",
        )
      : t(
          "0 对应的振幅是 1/√2，1 对应的是 −1/√2。这是从 1 做一次 H 得到的减态 |−⟩。直接测量时，两个读数各占一半。再做一次 H 就一定读到 1。",
          "The amplitude for 0 is 1/√2 and the amplitude for 1 is −1/√2. This is the minus state |−⟩ made by applying H to 1. Direct measurement gives equal odds. One extra H makes 1 certain.",
        );
  return axis === "z"
    ? t(
        "大小相等、符号相反的两个实数，平方相同。因此只改变 1 对应振幅的正负号，直接测量的概率保持不变。",
        "Opposite real amplitudes have the same square. Reversing the sign of the amplitude for 1 leaves the direct probabilities unchanged.",
      )
    : t(
        "沿 X 测量等价于先做 H 再直接测量。两个振幅同号时，读到 0 的机会更大。异号时，读到 1 的机会更大。",
        "Measuring along X is equivalent to applying H before direct measurement. Amplitudes with the same sign favor 0. Opposite signs favor 1.",
      );
}

export function VectorExperiment({ action }: { action: CircuitAction }) {
  const { t } = useLanguage();
  const [value, setValue] = useState(25);
  const [sign, setSign] = useState<1 | -1>(-1);
  const [axis, setAxis] = useState<"x" | "z">("z");
  const [view, setView] = useState<VectorView>("one");
  const state = meridian(value / 100, sign);
  const vector = bloch(state);
  const bias = axis === "z" ? vector[2] : vector[0];
  return (
    <div className="discovery">
      <Dial
        label={t("沿 Z 读到 1 的概率", "Chance of 1 along Z")}
        value={value}
        onChange={setValue}
      />
      <div className="trial-heading">
        <Choices
          title={t("读数 1 对应的振幅符号", "Sign of the amplitude for 1")}
          values={[1, -1]}
          label={(v) => (v === 1 ? "+" : "−")}
          value={sign}
          onChange={setSign}
        />
        <Choices
          title={t("测量方向", "Measure along")}
          values={["z", "x"]}
          value={axis}
          onChange={setAxis}
          label={(v) => v.toUpperCase()}
        />
        <Choices
          title={t("图示", "View")}
          values={["one", "all", "sphere"] as const}
          value={view}
          onChange={setView}
          label={(v) =>
            v === "one"
              ? t("当前点", "One point")
              : v === "all"
                ? t("全部位置", "All settings")
                : t("布洛赫球", "Bloch sphere")
          }
        />
      </div>
      <p className="vector-purpose">
        {view === "one"
          ? t(
              "直接测量的概率差给出高度 z，先做 H 再测的概率差给出横坐标 x。两次计算都用读到 0 的概率减去读到 1 的概率。",
              "The probability difference gives z for direct measurement and x after H. In each case subtract the probability of 1 from the probability of 0.",
            )
          : view === "all"
            ? t(
                "实数振幅满足归一化条件，两个振幅的平方和为 1。所有这样的纯态都落在 x² + z² = 1 的圆上。",
                "For real amplitudes the two squares add to 1. All such pure states lie on the circle x² + z² = 1.",
              )
            : t(
                "Y 轴垂直于 X 和 Z 所在的平面。两个振幅都是实数时，y = 0，状态位于布洛赫球与这个平面相交的圆上。",
                "The Y axis is perpendicular to the XZ plane. Real amplitudes give y = 0, so the state lies on the circle where this plane intersects the Bloch sphere.",
              )}
      </p>
      <BlochPanel
        vector={vector}
        state={state}
        samples={pure(state)}
        measureAlong={axis}
        diagram={<VectorPlot vector={vector} view={view} axis={axis} />}
      />
      <small className="trial-note">
        <span className="mono">
          {axis === "z" ? (
            "z = P(0) − P(1)"
          ) : (
            <>
              x = P<sub>H</sub>(0) − P<sub>H</sub>(1)
            </>
          )}{" "}
          = {decimal(bias, 3).replace("-", "−")}
        </span>
        <br />
        {amplitudeNote(value, sign, axis, t)}
      </small>
      {action(
        meridianCircuit(value / 100, sign, axis),
        axis === "x"
          ? t(
              "最后一个 H 用于沿 X 测量。",
              "The final H selects the X measurement.",
            )
          : undefined,
      )}
    </div>
  );
}

export function RotationExperiment({ action }: { action: CircuitAction }) {
  const { t } = useLanguage();
  const [angle, setAngle] = useState(0);
  const { state, op } = rotated(angle);
  return (
    <div className="discovery">
      <Dial
        label={t("绕 Y 轴旋转", "Rotation about Y")}
        value={angle}
        max={360}
        unit="°"
        onChange={setAngle}
      />
      <div className="trial-tools">
        <Choices
          title={t("角度", "Angle")}
          values={[0, 60, 90, 120, 180, 360]}
          value={angle}
          onChange={setAngle}
          label={(v) => v + "°"}
        />
      </div>
      <BlochPanel
        vector={bloch(state)}
        state={state}
        samples={pure(state)}
        op={op}
      />
      <small className="trial-note">
        {t(
          "电路使用弧度。半圈 180° 对应 π 弧度。",
          "Circuit angles are in radians. A 180° half-turn is π radians.",
        )}
        <br />
        <span className="mono">
          θ = {angle === 0 ? "0" : decimal(angle / 180, 4) + " × π"}
        </span>
      </small>
      {action({ width: 1, ops: [op] })}
    </div>
  );
}

export function PhaseExperiment({ action }: { action: CircuitAction }) {
  const { t } = useLanguage();
  const [degrees, setDegrees] = useState(90);
  const [axis, setAxis] = useState<Readout>("z");
  const angle = (degrees * Math.PI) / 180;
  const state = equator(angle, axis);
  const names = { z: t("直接读", "Direct"), x: "H", y: "S† → H" };
  return (
    <div className="discovery">
      <Dial
        label={t("相对相位", "Relative phase")}
        value={degrees}
        onChange={setDegrees}
        unit="°"
        max={360}
      />
      <div className="trial-tools">
        <Choices
          title={t("读出前", "Before readout")}
          values={["z", "x", "y"]}
          label={(a) => names[a]}
          value={axis}
          onChange={setAxis}
        />
      </div>
      <BlochPanel vector={bloch(state)} state={state} samples={pure(state)} />
      <small className="trial-note">
        {t(
          "两种读数的概率之差等于原布洛赫向量的 " +
            axis.toUpperCase() +
            " 分量。S† 把相位转回 90°。",
          "The difference in probabilities equals the original Bloch vector’s " +
            axis.toUpperCase() +
            " component. S† shifts phase back 90°.",
        )}
      </small>
      {action(equatorCircuit(angle, axis))}
    </div>
  );
}

function ReadoutChoice({
  after,
  onChange,
}: {
  after: number;
  onChange: (n: number) => void;
}) {
  const { t } = useLanguage();
  return (
    <Choices
      title={t("读出前", "Before readout")}
      values={[0, 1]}
      value={after}
      onChange={onChange}
      label={(v) => (v ? t("加 H", "Apply H") : t("直接读", "Direct"))}
    />
  );
}

function CompareShots({ preparations }: { preparations: Ensemble[] }) {
  const { t } = useLanguage();
  const [counts, setCounts] = useState<number[][]>([]);
  return (
    <div className="samples">
      <button
        className="shot"
        type="button"
        onClick={() =>
          setCounts(preparations.map((source) => repeat(source, 100)))
        }
      >
        {t("各测 100 次", "Run 100 each")}
      </button>
      <div className="sample-counts" role="status">
        {counts.length
          ? counts.map(([zeros, ones], i) => (
              <span key={i}>
                {i === 0 ? t("对照组", "Control") : t("实验组", "Test")}　
                <span className="mono">
                  0 × {zeros}　1 × {ones}
                </span>
              </span>
            ))
          : t(
              "每次都重新制备两组量子比特。",
              "Each trial starts with two fresh preparations.",
            )}
      </div>
    </div>
  );
}

export function MixtureExperiment({ action }: { action: CircuitAction }) {
  const { t } = useLanguage();
  const [rate, setRate] = useState(100);
  const [after, setAfter] = useState(0);
  const preparations = [0, rate].map(
    (pct) => interfere(0, after ? "h" : "none", pct / 100).branches,
  );
  return (
    <div className="discovery compare-mixture">
      <div className="trial-heading">
        <ReadoutChoice after={after} onChange={setAfter} />
      </div>
      <Dial
        label={t("中途测量的比例", "Intermediate measurement rate")}
        value={rate}
        onChange={setRate}
      />
      <div className="sphere-duo">
        {preparations.map((branches, i) => {
          const vector = average(branches);
          const probabilities = chances(branches);
          return (
            <div key={i}>
              <strong>
                {i
                  ? t("中途测量 ", "Measured ") + rate + "%"
                  : t("纯态", "Pure")}
              </strong>
              <BlochSphere vector={vector} />
              <StateNumbers vector={vector} />
              <div className="spin-odds">
                {probabilities.map((p, k) => (
                  <Odds key={k} index={k} chance={p} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <CompareShots preparations={preparations} key={rate + "-" + after} />
      <small className="trial-note">
        {after
          ? t(
              "按给定比例在中途测量，再做 H，读到 0 的概率为 ",
              "With this rate of intermediate measurement, H gives a probability of 0 equal to ",
            ) +
            decimal(100 * chances(preparations[1])[0], 1) +
            t("%。", "%.")
          : t(
              "直接测量时，两组读数都各占一半。中途测量的比例越高，布洛赫向量越短，密度矩阵的非对角元素也越接近 0。",
              "Direct measurement gives equal odds in both groups. More frequent intermediate measurement shortens the Bloch vector and reduces the off-diagonal entries of the density matrix.",
            )}
      </small>
      {action(
        mixtureCircuit(rate / 100, Boolean(after)),
        rate
          ? t(
              "用辅助量子比特 q1 模拟中途测量，只保留 q0 的状态。",
              "An auxiliary qubit q1 models the intermediate measurement. Only the state of q0 is retained.",
            )
          : t(
              "无中途测量的制备电路",
              "Preparation without intermediate measurement",
            ),
      )}
    </div>
  );
}

export function PairExperiment({ action }: { action: CircuitAction }) {
  const { t } = useLanguage();
  const [pair, setPair] = useState<Pair>("bell");
  const [after, setAfter] = useState(0);
  const source = pairState(pair, Boolean(after));
  const names = {
    independent: t("独立", "Independent"),
    bell: t("Bell 态", "Bell"),
    discarded: t("测一位后丢弃读数", "Measure one and forget"),
  };
  return (
    <div className="discovery">
      <div className="trial-heading">
        <Choices
          title={t("制备", "Prepare")}
          values={["independent", "bell", "discarded"]}
          value={pair}
          onChange={setPair}
          label={(p) => names[p]}
        />
        <ReadoutChoice after={after} onChange={setAfter} />
      </div>
      <div className="sphere-duo">
        {[1, 0].map((wire) => {
          const vector = average(source, wire);
          return (
            <div key={wire}>
              <strong>q{wire}</strong>
              <BlochSphere vector={vector} />
              <span>
                {t("箭头长度 ", "Length ")}
                {decimal(Math.hypot(...vector), 2)}
              </span>
            </div>
          );
        })}
      </div>
      <div className="joint-odds">
        {chances(source).map((p, i) => (
          <div key={i}>
            <span className="mono">{ket(i, 2)}</span>
            <span className="track">
              <div style={{ width: decimal(100 * p) + "%" }} />
            </span>
            <strong>{decimal(100 * p)}%</strong>
          </div>
        ))}
      </div>
      <Samples key={pair + after} source={source} />
      <small className="trial-note">
        {t(
          "单个量子比特的状态决定它自己的测量概率。要判断两位读数是否相关，还需要比较 00、01、10 和 11 的联合概率。",
          "Each qubit’s state determines its own measurement probabilities. To test for correlations, compare the joint probabilities of 00, 01, 10 and 11.",
        )}
      </small>
      {action(
        pairCircuit(pair, Boolean(after)),
        pair === "discarded"
          ? t(
              "q2 记录中途读数。忽略 q2，比较 q1 和 q0。",
              "q2 records the intermediate outcome. Ignore it when comparing q1 and q0.",
            )
          : undefined,
      )}
    </div>
  );
}
