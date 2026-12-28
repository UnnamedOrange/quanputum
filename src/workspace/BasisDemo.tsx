import { useState } from "react";
import { BlochPanel } from "../components/BlochPanel";
import { Formula } from "../components/Formula";
import { useLanguage } from "../language";
import { bloch } from "../quantum/bloch";
import { pure } from "../quantum/ensemble";
import type { Operation } from "../quantum/gates";
import { simulate } from "../quantum/simulator";
import { Choices } from "./Choices";

const states = [0, 1] as const;
const gates = ["none", "x", "id", "h"] as const;
type Gate = (typeof gates)[number];
export function BasisDemo() {
  const { t } = useLanguage();
  const [input, setInput] = useState<number>(0);
  const [selected, select] = useState<Gate>("none");
  const op: Operation | undefined =
    selected === "none" ? undefined : [selected, 0];

  const state = simulate({ width: 1, ops: op ? [op] : [] }, input);
  const note =
    selected === "none"
      ? t(
          "从 |0⟩ 或 |1⟩ 出发，X 只能把一个确定的读数换成另一个。怎样让两种读数都有机会出现？",
          "Starting with |0⟩ or |1⟩, X exchanges two definite readings. How could both outcomes become possible?",
        )
      : selected === "x"
        ? t(
            "X 交换两个振幅。它对布洛赫向量的作用相当于绕 X 轴旋转半圈，因此两个极点互换。",
            "X exchanges the two amplitudes. Its action on the Bloch vector is a half-turn about the X axis, exchanging the poles.",
          )
        : selected === "id"
          ? t(
              "ID 保留两个振幅。无论初态是什么，布洛赫向量都保持不变。",
              "ID preserves both amplitudes. The Bloch vector stays the same for every initial state.",
            )
          : t(
              "H 把 |0⟩ 和 |1⟩ 分别变成 |+⟩ 和 |−⟩。两种状态位于赤道上互相相对的两点，读数各占一半。1 对应的振幅在两种状态下符号相反。",
              "H maps |0⟩ to |+⟩ and |1⟩ to |−⟩. These states lie at opposite points on the equator and give equal direct probabilities. Their amplitudes for 1 have opposite signs.",
            );
  return (
    <div className="discovery basis-demo">
      <div className="trial-heading">
        <Choices
          title={t("起点", "Start")}
          values={states}
          value={input}
          onChange={setInput}
          label={String}
        />
        <Choices
          title={t("操作", "Gate")}
          values={gates}
          value={selected}
          onChange={select}
          label={(g) => (g === "none" ? t("不加门", "None") : g.toUpperCase())}
        />
      </div>
      <BlochPanel
        vector={bloch(state)}
        note={<Formula>{note}</Formula>}
        op={op}
        state={state}
        samples={pure(state)}
      />
    </div>
  );
}
