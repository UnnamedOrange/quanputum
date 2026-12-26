import { transform, type Problem } from "../model.ts";

export default {
  id: "t-pair",
  explore: {
    inputs: ["|+⟩", "|0⟩", "|1⟩"],
    options: [
      { label: "T", ops: [["t", 0]] },
      {
        label: "T → T†",
        ops: [
          ["t", 0],
          ["tdg", 0],
        ],
      },
      {
        label: "T → T",
        ops: [
          ["t", 0],
          ["t", 0],
        ],
      },
    ],
    focus: [
      "从加态出发，比较两次转动相消和相加时的终点。",
      "Start from plus. Compare canceling the first turn with adding a second turn in the same direction.",
    ],
  },
  chapter: "roots",
  order: 30,
  review: "undo-t",
  level: "简单",
  allowed: ["t", "tdg"],
  budget: 2,
  title: "让两个小角度相加",
  tags: ["相位合成"],
  goal: "用较小的角度合成 S 门。",
  task: "仅用 T 和 T† 在任意单比特态上实现 S。初始电路的 |+⟩ 用例没有发生变化。",
  concept: {
    question: "用了两个相位门，为什么原来的方向没变？",
    context:
      "初始电路先转 π/4，再退回 π/4，两次变化相加为零。要合成 S，|1⟩ 的振幅的总转角需要是正的 π/2。",
    idea: "把门换算成带方向的角度。T 记作 +π/4，T† 记作 −π/4。在两个位置上选择能凑出目标总和的角度，|0⟩ 的振幅会自动保持原样。",
    experiment:
      "以 |+⟩ 为输入。做一次 T 后，|1⟩ 的相位为 45°。再做一次 T，相位应为 90°，对应的振幅为 i/√2。",
  },
  check: {
    question: "连续两次 T† 能合成哪个学过的门？",
    answer: "S†。总角度为 −π/2，|1⟩ 项的乘数为 −i。",
  },
  hints: [
    "在输入 |+⟩ 上，|1⟩ 的振幅需要从正实轴到达正虚轴。",
    "让两个门都贡献正的 π/4。",
  ],
  explanation: [
    "每个 T 为 |1⟩ 项引入 π/4 相位，两个 T 合起来得到 π/2。",
    "|0⟩ 项始终不动。所以这个乘积对所有输入都与 S 一致，T 是 S 的一个平方根。",
  ],
  en: {
    title: "Add two small angles",
    tags: ["Phase synthesis"],
    goal: "Synthesize S from smaller phase increments.",
    task: "Implement S on any one-qubit state using T and T†. The starter leaves the |+⟩ case unchanged.",
    concept: {
      question: "Why can two phase gates leave the direction unchanged?",
      context:
        "The starter circuit advances by π/4 and retreats by π/4. The changes sum to zero. To reproduce S, the amplitude for |1⟩ needs a net turn of +π/2.",
      idea: "Translate each gate into a signed angle. Count T as +π/4 and T† as −π/4. Choose two angles that add to the desired turn. Both gates automatically preserve the amplitude for |0⟩.",
      experiment:
        "Start from |+⟩. One T gives the amplitude for |1⟩ a phase of 45°. A second T should give it phase 90° and amplitude i/√2.",
    },
    check: {
      question: "Which familiar gate is equivalent to two T† gates?",
      answer: "S†. The total angle is −π/2 and the |1⟩ multiplier is −i.",
    },
    hints: [
      "For |+⟩ the amplitude for |1⟩ needs to travel from the positive real axis to the positive imaginary axis.",
      "Have both gates contribute positive π/4.",
    ],
    explanation: [
      "Each T adds π/4 on the |1⟩ term, giving π/2 in total.",
      "The |0⟩ term stays fixed. The product agrees with S for every input, so T is a square root of S.",
    ],
  },
  equation: String.raw`\frac{\pi}{4}+\frac{\pi}{4}=\frac{\pi}{2}`,
  starter: "qc.t(0)\nqc.tdg(0)",
  solution: "qc.t(0)\nqc.t(0)",
  cases: transform(1, [["s", 0]]),
} satisfies Problem;
