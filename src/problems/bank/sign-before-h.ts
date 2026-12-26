import { state, type Problem } from "../model.ts";

export default {
  id: "sign-before-h",
  explore: {
    inputs: ["|0⟩"],
    options: [
      {
        label: "H → X",
        ops: [
          ["h", 0],
          ["x", 0],
        ],
      },
      {
        label: "X → H",
        ops: [
          ["x", 0],
          ["h", 0],
        ],
      },
    ],
    focus: [
      "X 绕水平轴转半圈。它对北极上的箭头和沿 X 轴的箭头作用一样吗？",
      "X turns about the horizontal axis. Compare its effect on an arrow at the pole and one already along X.",
    ],
  },
  chapter: "interference",
  order: 40,
  review: "minus",
  level: "简单",
  allowed: ["x", "h"],
  budget: 2,
  title: "在叠加前选择符号",
  tags: ["等价电路"],
  goal: "只用 X 和 H 制备负号叠加态。",
  task: "这次没有 Z 门。仍从 |0⟩ 出发，用 X 和 H 得到 |−⟩。",
  concept: {
    question: "没有 Z，怎样让叠加态中 |1⟩ 的振幅带负号？",
    context:
      "在加态上用 X 只能交换两个相等的振幅。要改变 |1⟩ 的振幅符号，可以回头看 H 的两种输入。它对 |0⟩ 产生加态，对 |1⟩ 产生减态。",
    idea: "把选择符号的时机提前。先准备能让 H 输出减态的基态，再让 H 生成叠加。读公式时从离状态最近的门开始，HX|0⟩ 表示先做 X，再做 H。",
    experiment:
      "求最后一次 H 的输入态。若它是 |1⟩，H 后的两个振幅就会等大反号。交换两个门的顺序，结果会怎样？",
  },
  check: {
    question:
      "如果输入一开始就是 |1⟩，再按这道题的门序先做 X 后做 H，会得到什么？",
    answer:
      "X 把 |1⟩ 翻到 |0⟩，H 再把它变成 |+⟩。起点不同，最后 |1⟩ 的振幅符号也不同。",
  },
  hints: [
    "回顾 H 门的第二个用例。从哪一个基态出发能得到 |−⟩？",
    "用 X 先制备 |1⟩，再施加 H。",
  ],
  explanation: [
    "X 将 |0⟩ 翻到 |1⟩，再由 H 把它映射到 |−⟩。",
    "公式中的门从右向左作用。在代码中先调用 X 再调用 H，对应乘积 HX。",
  ],
  en: {
    title: "Choose the sign before H",
    tags: ["Equivalent circuits"],
    goal: "Prepare the negative superposition using only X and H.",
    task: "Z is unavailable. Starting at |0⟩, prepare |−⟩ using X and H.",
    concept: {
      question: "How can we give the amplitude for |1⟩ a minus sign without Z?",
      context:
        "X on the plus state only swaps two equal amplitudes. Look instead at the two inputs to H. It makes plus from |0⟩ and minus from |1⟩.",
      idea: "Choose the sign earlier by preparing the basis state that produces minus. Then let H make the superposition. In a formula, the gate nearest the state acts first. HX|0⟩ means X followed by H.",
      experiment:
        "Determine the state entering the final H. If it is |1⟩, H produces equal and opposite amplitudes. What changes if the two gates are reversed?",
    },
    check: {
      question:
        "What if the input is already |1⟩ and we still apply X followed by H?",
      answer:
        "X sends |1⟩ to |0⟩. H then produces |+⟩. Changing the starting bit changes the sign of the amplitude for |1⟩.",
    },
    hints: [
      "Recall the second H case. Which basis state gives |−⟩ after H?",
      "Prepare |1⟩ with X, then apply H.",
    ],
    explanation: [
      "X flips |0⟩ to |1⟩. H then maps that state to |−⟩.",
      "Operators in a product act from right to left. Calling X and then H corresponds to HX.",
    ],
  },
  equation: String.raw`H X\ket0= Z H\ket0`,
  starter: "qc.h(0)\nqc.x(0)",
  solution: "qc.x(0)\nqc.h(0)",
  cases: [
    state(1, [
      ["h", 0],
      ["z", 0],
    ]),
  ],
} satisfies Problem;
