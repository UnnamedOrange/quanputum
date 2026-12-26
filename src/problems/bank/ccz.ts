import { transform, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Turn a doubly controlled flip into a three-way phase condition.",
    check: {
      question: "Does the result change if qubit 0 is the target?",
      answer:
        "No. Any pair can act as controls. With the basis change on the remaining target, only three ones produce a minus sign.",
    },
    title: "Three-qubit phase flip",
    tags: ["CCZ", "Conjugation"],
    task: String.raw`Negate only the $\ket{111}$ amplitude and preserve all others using H and CCX.`,
    concept: {
      question: "How can we mark only 111 among eight possible strings?",
      context:
        "CZ can test two bits but cannot distinguish the two values of a third. CCX already selects the branch with both controls set. We need a minus sign only if the target is also 1.",
      idea: "Turn the target flip into a sign change. Since HZH = X and H cancels itself, multiplying both sides on the left and right by H gives HXH = Z. Put CCX between two H gates on the target. The disabled branches still see the identity.",
      experiment:
        "Compare all eight amplitudes on |+++⟩. Only the last should be negative. Check |011⟩ too. Both controls are on but the target is 0, so the sign stays positive.",
    },
    hints: [
      "Change only the target basis.",
      "Surround CCX with H on its target.",
    ],
    explanation: [
      "When the controls are inactive the H gates cancel. Otherwise the target sees H X H = Z.",
      "Z changes the sign only when the target is 1. All three bits must therefore be 1.",
    ],
  },
  id: "ccz",
  explore: {
    inputs: ["|+++⟩", "|111⟩", "|110⟩"],
    options: [
      { label: ["直接 CCX", "CCX"], ops: [["ccx", 0, 1, 2]] },
      {
        label: ["加两次 H", "Surround with H"],
        ops: [
          ["h", 2],
          ["ccx", 0, 1, 2],
          ["h", 2],
        ],
      },
    ],
    focus: [
      "两个 H 都在目标位上。用等幅输入找出唯一变号的行，再看单独输入 111 时概率是否改变。",
      "Both H gates act on the target. Find the unique sign change on equal input, then check the probability for 111 alone.",
    ],
  },
  chapter: "three-wires",
  order: 50,
  goal: "把双重控制翻转变成三位联合相位。",
  check: {
    question: "如果把第 0 位作为目标位，结果会变吗？",
    answer: "不变。任意两位作为控制、另一位做换基，只有三位都为 1 时才会变号。",
  },
  review: "cx-basis",
  starter: "qc.ccx(0, 1, 2)",
  title: "三比特条件相位",
  level: "中等",
  tags: ["CCZ", "共轭变换"],
  allowed: ["h", "ccx"],
  budget: 3,
  task: String.raw`让 $\ket{111}$ 的振幅变号，其余七个基态保持不变。用 H 和 CCX 构造这一变换。`,
  concept: {
    question: "怎样只标记八种组合中的 111？",
    context:
      "CZ 能检查两位，却分不清第三位是 0 还是 1。CCX 能筛出两个控制位都为 1 的分支，接下来只需让目标位也是 1 时产生负号。",
    idea: "把目标上的翻转换成变号。由于 HZH = X 且两个 H 抵消，左右再各乘一个 H 就得到 HXH = Z。把 CCX 夹在目标位的两个 H 之间，未触发的分支仍做恒等变换。",
    experiment:
      "输入 |+++⟩ 后比较八行振幅。只有最后一行应为负。再看 |011⟩，两个控制位都已触发，但目标是 0，所以仍为正。",
  },
  hints: ["只对目标位做基变换。", "在 CCX 前后分别给同一个目标位施加 H。"],
  explanation: [
    "控制条件不成立时，两次 H 互相消去。条件成立时，目标位受到 H X H = Z。",
    "Z 只给目标为 1 的项加负号，因此完整条件恰好是三位全为 1。",
  ],
  equation: String.raw`U\ket{a\,b\,c}=(-1)^{abc}\ket{a\,b\,c}`,
  solution: "qc.h(2)\nqc.ccx(0, 1, 2)\nqc.h(2)",
  cases: transform(3, [
    ["h", 0],
    ["ccx", 2, 1, 0],
    ["h", 0],
  ]),
} satisfies Problem;
