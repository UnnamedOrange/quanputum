import { transform, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Turn a phase flip into a bit flip.",
    check: {
      question: "Does the full H, Z, H sequence turn |+⟩ into |−⟩?",
      answer:
        "No. The first H gives |0⟩, Z preserves it and the final H restores |+⟩. X also preserves |+⟩.",
    },
    title: "Interference as a bit flip",
    tags: ["Change of basis", "Interference"],
    task: "Implement X on any input using only H and Z.",
    concept: {
      question: "How can a sign change and H flip any input?",
      context:
        "Z cannot move |0⟩ to |1⟩, but it does exchange |+⟩ and |−⟩. We can use that exchange by encoding 0 and 1 as plus and minus, then reading them back.",
      idea: "H moves between the two representations. The first H changes to the X basis of plus and minus, Z exchanges them, and a second H returns to the computational basis. Preserving the relative sign between the two paths makes the flip work on superpositions too.",
      experiment:
        "Trace how plus becomes minus starting from |0⟩. Then try |+⟩ and check that the final amplitudes are still equal with the same sign.",
    },
    hints: [
      String.raw`Z exchanges $\ket{+}$ and $\ket{-}$.`,
      "Change basis before and after Z. H is its own inverse.",
    ],
    explanation: [
      String.raw`Starting at $\ket{0}$, the sequence H, Z, H gives $\ket{+}$, $\ket{-}$, $\ket{1}$. Similarly $\ket{1}$ ends at $\ket{0}$.`,
      "Neither column acquires a phase. By linearity $HZH=X$ on every superposition.",
    ],
  },
  id: "interference",
  explore: {
    inputs: ["|0⟩", "|1⟩", "|+⟩"],
    options: [
      {
        label: "H → H",
        ops: [
          ["h", 0],
          ["h", 0],
        ],
      },
      {
        label: "H → Z",
        ops: [
          ["h", 0],
          ["z", 0],
        ],
      },
      {
        label: "H → Z → H",
        ops: [
          ["h", 0],
          ["z", 0],
          ["h", 0],
        ],
      },
    ],
    focus: [
      "先看赤道上的方向。夹在两个 H 中间的 Z 会改变最后到达的极点吗？",
      "Watch the direction on the equator. Does inserting Z between two H gates change the final pole?",
    ],
  },
  chapter: "interference",
  order: 50,
  goal: "把相位翻转转换成基态翻转。",
  check: {
    question: "输入 |+⟩ 时，整段 H、Z、H 会把它翻到 |−⟩ 吗？",
    answer:
      "不会。第一个 H 产生 |0⟩，Z 保持它，最后 H 恢复 |+⟩。X 对 |+⟩ 也没有影响。",
  },
  review: "read-minus",
  starter: "qc.h(0)\nqc.z(0)",
  title: "用干涉实现 X 门",
  level: "简单",
  tags: ["基变换", "干涉"],
  allowed: ["h", "z"],
  budget: 3,
  task: "仅用 H 与 Z 在任意单比特输入上实现 X 门。",
  concept: {
    question: "只有改符号的门和 H，怎样翻转任意输入？",
    context:
      "Z 不能把 |0⟩ 搬到 |1⟩，却能交换 |+⟩ 和 |−⟩。要借用这个交换，可以先把 0 和 1 分别写成加态和减态，最后再把它们读回来。",
    idea: "用 H 在两种表示间来回转换。第一次 H 换到加、减态组成的 X 基，Z 交换它们，第二次 H 换回计算基。只要两个方向都没有引入额外的相对符号，叠加态也能正确翻转。",
    experiment:
      "用 |0⟩ 追踪加态如何变成减态。再输入 |+⟩，检查最后两个振幅仍然相等且同号。",
  },
  hints: [
    String.raw`Z 在 X 基上交换 $\ket{+}$ 和 $\ket{-}$。`,
    "在 Z 前后各做一次基变换，注意 H 是自身的逆。",
  ],
  explanation: [
    String.raw`$\ket{0}$ 经 H、Z、H 依次变为 $\ket{+}$、$\ket{-}$、$\ket{1}$。同理 $\ket{1}$ 变为 $\ket{0}$。`,
    "两列均没有额外相位，线性性保证 HZH 对任意叠加也等于 X。",
  ],
  equation: String.raw`H Z H = X,\qquad H^2=I`,
  solution: "qc.h(0)\nqc.z(0)\nqc.h(0)",
  cases: transform(1, [["x", 0]]),
} satisfies Problem;
