import { transform, type Problem } from "../model.ts";

export default {
  id: "fanout",
  explore: {
    inputs: ["|001⟩", "|000⟩", "|011⟩", "|111⟩"],
    options: [
      { label: ["只翻 q₁", "Target q₁"], ops: [["cx", 0, 1]] },
      {
        label: ["同一控制位", "Same control"],
        ops: [
          ["cx", 0, 1],
          ["cx", 0, 2],
        ],
      },
      {
        label: ["改用 q₁ 控制", "Chain via q₁"],
        ops: [
          ["cx", 0, 1],
          ["cx", 1, 2],
        ],
      },
    ],
    focus: [
      "在 001 上两种连接碰巧相同。换成 011，第二个门到底读取了哪一位？",
      "The two connections agree on 001. Try 011. Which bit does the second gate actually read?",
    ],
  },
  chapter: "control",
  order: 50,
  review: "xor",
  level: "简单",
  allowed: ["cx"],
  budget: 2,
  title: "一个控制，两个目标",
  tags: ["共享控制"],
  goal: "让两个量子门使用同一条控制线。",
  task: "第 0 位为 1 时同时翻转第 1、2 位，为 0 时保留原态。所有输入都要保留第 0 位。",
  concept: {
    question: "一次判断能同时影响两个目标吗？",
    context:
      "一个 CX 只能翻转一条目标线，但触发它的控制位没有改变。第二条目标线可以继续使用同一个条件，无须测量控制位。",
    idea: "用同一条控制线分别连接两个目标。若控制为 1，两位都取反。原先是 0 的目标会变为 1，原先是 1 的反而会变为 0，因此必须考虑各自的初值。",
    experiment:
      "比较 |001⟩ 和 |101⟩。前者变成 |111⟩，后者变成 |011⟩。两者最右位始终是 1。",
  },
  check: {
    question:
      "如果让同一个控制位连续两次控制同一条目标线，会完成两个目标的翻转吗？",
    answer:
      "不会。控制为 0 时都不触发，控制为 1 时同一目标翻转两次回到原值。另一条线没有参与。",
  },
  hints: [
    "和上题对照。这次两个门共用的是控制位。",
    "保留 `qc.cx(0, 1)`，再用第 0 位控制第 2 位。",
  ],
  explanation: [
    "右边是 0 时两个 CX 都不改变目标。右边是 1 时，两个目标各翻转一次。",
    "从 |001⟩ 得到 |111⟩，从 |111⟩ 得到 |001⟩。对于叠加输入，两个分支仍需作为一个整体来跟踪。",
  ],
  en: {
    title: "One control, two targets",
    tags: ["Shared control"],
    goal: "Use the same control wire in two gates.",
    task: "Flip both qubits 1 and 2 when qubit 0 is 1. Otherwise leave the state alone. Always preserve qubit 0.",
    concept: {
      question: "Can one condition affect two targets?",
      context:
        "One CX can flip only one target, but it leaves its control intact. A second target can use the same condition without a measurement.",
      idea: "Connect the same control to each target in turn. When the control is 1, both targets invert. A target starting at 0 becomes 1 and one starting at 1 becomes 0, so their original values still matter.",
      experiment:
        "Compare |001⟩ and |101⟩. The first becomes |111⟩ and the second |011⟩. The right digit stays 1 in both.",
    },
    check: {
      question:
        "What happens if both controlled flips use the same target wire?",
      answer:
        "A control of 0 enables neither flip. A control of 1 flips the same target twice and restores it. The other target is untouched.",
    },
    hints: [
      "Compare the previous exercise. This time the two operations share a control.",
      "Keep `qc.cx(0, 1)` and let qubit 0 control qubit 2 as well.",
    ],
    explanation: [
      "With a 0 on the right neither target changes. With a 1 on the right each target flips once.",
      "The circuit sends |001⟩ to |111⟩ and |111⟩ back to |001⟩. For a superposition we must still track the branches as one joint state.",
    ],
  },
  equation: String.raw`\ket{b\,a\,c}\longmapsto\ket{(b\oplus c)\,(a\oplus c)\,c}`,
  starter: "qc.cx(0, 1)",
  solution: "qc.cx(0, 1)\nqc.cx(0, 2)",
  cases: transform(3, [
    ["cx", 0, 1],
    ["cx", 0, 2],
  ]),
} satisfies Problem;
