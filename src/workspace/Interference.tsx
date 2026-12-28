import { useState } from "react";
import { BlochPanel } from "../components/BlochPanel";
import { Formula } from "../components/Formula";
import { decimal } from "../components/amplitude";
import { useLanguage, type Text } from "../language";
import { compileInput } from "../problems/judge";
import type { Problem } from "../problems/model";
import { average, interfere, type Analyzer } from "../quantum/ensemble";
import { Choices } from "./Choices";
import type { CircuitAction } from "./CircuitAction";
import { GateInput } from "./GateInput";

const gates = ["x", "z", "h"] as const;
const frequency = [0, 0.5, 1] as const;

function observation(gate: Analyzer, basis: number, measured: number, t: Text) {
  if (measured === 1)
    return t(
      "中途读到 0 或 1 的概率各半。丢弃读数后，两支相反的箭头平均为零，得到最大混合态。任何量子门都只能把球心转到球心。",
      "Each midway reading has probability ½. Discard it and the two opposite arrows average to zero. This is the maximally mixed state. Every rotation leaves the center fixed.",
    );
  if (measured > 0)
    return gate === "h"
      ? t(
          "一半实验保留了原来的方向，能回到起点。另一半丢失方向，只有一半机会碰巧读对。合起来回到起点的概率是 75%。",
          "Half the runs keep their direction and recover the input. The rest match it only half the time. Together that gives a 75% chance of the original reading.",
        )
      : t(
          "一半的实验在中途测量并丢弃读数。平均布洛赫向量的长度减半。再做一次 H，有多大机会找回起点？",
          "Half the trials include an intermediate measurement with its reading discarded. The average Bloch vector is half as long. How likely is another H to recover the input?",
        );
  if (gate === "h")
    return basis === 0
      ? t(
          "两个振幅同号。H 取和与差，通向 1 的两项抵消。球上，第二个半圈把箭头从赤道转回北极。",
          "The amplitudes agree. H takes the sum and difference, so the contributions to 1 cancel. The second half-turn takes the arrow back north.",
        )
      : t(
          "两个振幅异号。通向 0 的两项抵消，第二个半圈把箭头从赤道转回南极。",
          "The amplitudes have opposite signs. Contributions to 0 cancel. The second half-turn takes the arrow back south.",
        );
  if (gate === "x")
    return t(
      "箭头沿着 X 轴，绕这根轴转动，指向不变。比较 X 和 H 的旋转轴。",
      "The arrow already lies on the X axis. Turning around that axis leaves its direction unchanged. Compare the X and H axes.",
    );
  if (gate === "z")
    return t(
      "Z 让箭头转到赤道另一端。方向变了，高度不变，两个读数仍各占一半。",
      "Z turns the arrow to the other side of the equator. The direction changes but the height and the odds stay the same.",
    );
  return t(
    "第一次 H 把状态带到赤道上。直接测量时，0 和 1 各有一半机会。若不在中途测量，第二次 H 能否恢复两种起点？",
    "The first H takes the state to the equator, where direct measurement gives equal odds. Without a measurement in between, can a second H restore either starting state?",
  );
}

function Contributions({ paths }: { paths: number[][] }) {
  const { t } = useLanguage();
  return (
    <div className="contributions">
      <span>{t("振幅先相加", "Add amplitudes first")}</span>
      {paths.map(([a, b], i) => (
        <span key={i} className="mono">
          |{i}⟩　{a < 0 ? "−" : ""}½ {b < 0 ? "−" : "+"} ½ = {decimal(a + b)}
        </span>
      ))}
    </div>
  );
}

export function Interference({
  problem,
  action,
}: {
  problem?: Problem;
  action?: CircuitAction;
}) {
  const { t } = useLanguage();
  const [index, setIndex] = useState<number>(0);
  const [gate, setGate] = useState<Analyzer>("none");
  const [measured, setMeasured] = useState<number>(0);
  const single = !problem || problem.cases.length === 1;
  const basis = single ? index : problem.cases[index].basis;
  const options: Analyzer[] = [
    "none",
    ...gates.filter((g) => (problem ? problem.allowed.includes(g) : g === "h")),
  ];
  const { branches, paths, ops } = interfere(basis, gate, measured);
  const fromPole =
    single && measured === 0 && (gate === "none" || gate === "h");
  return (
    <div className="discovery interference">
      <div className="trial-heading">
        {single ? (
          <>
            <Choices
              title={t("起点", "Start")}
              values={[0, 1]}
              value={index}
              onChange={setIndex}
              label={String}
            />
            <strong>
              {t("第一次 H 后", "After the first H")} {basis ? "|−⟩" : "|+⟩"}
            </strong>
          </>
        ) : (
          <GateInput cases={problem.cases} index={index} onChange={setIndex} />
        )}
      </div>
      <div className="trial-tools">
        {problem && (
          <Choices
            title={t("中途测量并丢弃读数", "Measure and discard")}
            values={frequency}
            value={measured}
            onChange={setMeasured}
            label={(v) =>
              v === 0
                ? t("不测", "Never")
                : v === 1
                  ? t("每次", "Always")
                  : t("一半次数", "Half the runs")
            }
          />
        )}
        <Choices
          title={t("下一步", "Next")}
          values={options}
          value={gate}
          onChange={setGate}
          label={(g) =>
            g === "none" ? t("不加门", "No gate") : g.toUpperCase()
          }
        />
      </div>
      <BlochPanel
        note={<Formula>{observation(gate, basis, measured, t)}</Formula>}
        vector={average(branches)}
        state={measured === 0 ? branches[0].state : undefined}
        op={fromPole ? ["h", 0] : ops[0]}
        repetitions={fromPole && gate === "h" ? 2 : 1}
        samples={branches}
      >
        {gate === "h" && !measured && <Contributions paths={paths} />}
      </BlochPanel>
      {action?.(compileInput({ width: 1, basis, prepare: [["h", 0]] }, ops))}
    </div>
  );
}
