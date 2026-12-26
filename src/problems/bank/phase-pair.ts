import { state, type Problem } from "../model.ts";

export default {
  id: "phase-pair",
  explore: {
    inputs: ["P(π/3)|+⟩", "P(π/3)|−⟩"],
    options: [
      { label: "H", ops: [["h", 0]] },
      {
        label: "P(+60°) → H",
        ops: [
          ["p", Math.PI / 3, 0],
          ["h", 0],
        ],
      },
      {
        label: "P(−60°) → H",
        ops: [
          ["p", -Math.PI / 3, 0],
          ["h", 0],
        ],
      },
    ],
    focus: [
      "在 H 之前补偿相位。哪一个方向能让两种输入都落到极点？",
      "Try compensating the phase before H. Which direction brings both inputs to the poles?",
    ],
  },
  chapter: "angles",
  order: 20,
  review: "read-i",
  level: "简单",
  allowed: ["p", "h"],
  budget: 2,
  title: "校正读出相位",
  tags: ["逆相位", "换基"],
  goal: "先去掉已知的相位偏移，再用干涉读出符号。",
  task: "输入由 |+⟩ 或 |−⟩ 经过 P(π/3) 得到。把它们分别读成 |0⟩ 与 |1⟩。",
  concept: {
    question: "同样多转了 60°，为什么原来的读出方法失灵了？",
    context:
      "H 区分加态和减态，靠的是两项恰好同向或反向。现在两种输入中，|1⟩ 的振幅都多转了 60°。H 做加减时，两项无法完全抵消。",
    idea: "旋转是已知的，符号是待区分的。先让 |1⟩ 的振幅回退相同的 60°，保留两个输入原有的符号差别。再用 H，就能把原先的符号读成一位。",
    experiment:
      "以 P(π/3)|+⟩ 为输入，只做 H 时有 25% 的机会读到 1。先补偿相位再做 H，检验读到 1 的概率是否降为 0。对 P(π/3)|−⟩ 做同样处理，读到 1 的概率应为 100%。",
  },
  check: {
    question: "把负角度的 P 放到最后，能把 H 已经产生的概率重新集中吗？",
    answer: "不能。P 只调整相位，放在最后不会改变计算基的测量概率。",
  },
  hints: ["先把共同偏移 π/3 撤销。", "在已有 H 之前插入 P(−π/3)。"],
  explanation: [
    "两个相位门连续作用，相位增量相加为 0，输入分别回到 |+⟩ 和 |−⟩。",
    "H 再把正负号映射为 0 和 1。反过来执行会让 H 在相位尚未校正时就发生干涉。",
  ],
  en: {
    title: "Correct the readout phase",
    tags: ["Inverse phase", "Basis change"],
    goal: "Remove a known phase shift before reading a sign by interference.",
    task: "The inputs are |+⟩ and |−⟩ after P(π/3). Read them out as |0⟩ and |1⟩ respectively.",
    concept: {
      question: "Why does our old readout fail after a shared 60° turn?",
      context:
        "H distinguishes plus and minus because the two amplitudes point in exactly the same or opposite directions. Both inputs now have an extra 60° on the amplitude for |1⟩, so adding or subtracting them cannot give complete cancellation.",
      idea: "The rotation is known. The sign is what we want to discover. Undo the common 60° offset on the amplitude for |1⟩ while preserving the difference between the inputs. H can now read the original sign as a bit.",
      experiment:
        "With P(π/3)|+⟩ as input, H alone gives a 25% chance of 1. Correct the phase before H and check that this probability falls to 0. For P(π/3)|−⟩ the same circuit should give 1 with certainty.",
    },
    check: {
      question:
        "Can a negative P at the very end concentrate probabilities already produced by H?",
      answer:
        "No. P changes phases alone. As the last gate it cannot change computational basis probabilities.",
    },
    hints: [
      "Undo the shared π/3 shift first.",
      "Insert P(−π/3) before the existing H.",
    ],
    explanation: [
      "Consecutive phase shifts add to zero, restoring |+⟩ and |−⟩ respectively.",
      "H then maps their signs to 0 and 1. In reverse order, interference happens before the phase is corrected.",
    ],
  },
  equation: String.raw`P(-\theta)P(\theta)=I`,
  starter: "qc.h(0)",
  solution: "qc.p(-pi / 3, 0)\nqc.h(0)",
  cases: [0, 1].map((b) =>
    state(
      1,
      [
        ["p", -Math.PI / 3, 0],
        ["h", 0],
      ],
      b,
      [
        ["h", 0],
        ["p", Math.PI / 3, 0],
      ],
      b ? "P(π/3)|−⟩" : "P(π/3)|+⟩",
    ),
  ),
} satisfies Problem;
