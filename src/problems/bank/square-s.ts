import { transform, type Problem } from "../model.ts";

export default {
  id: "square-s",
  explore: {
    inputs: ["|+⟩", "|0⟩", "|1⟩"],
    options: [
      { label: "S", ops: [["s", 0]] },
      {
        label: "S × 2",
        ops: [
          ["s", 0],
          ["s", 0],
        ],
      },
      {
        label: "S × 4",
        ops: [
          ["s", 0],
          ["s", 0],
          ["s", 0],
          ["s", 0],
        ],
      },
    ],
    focus: [
      "在加态上追踪四分之一圈、半圈与一整圈。换成极点，为什么看不到箭头转动？",
      "Track a quarter, half and full turn from plus. Why does the arrow stay still if the input is a pole?",
    ],
  },
  chapter: "complex",
  order: 50,
  review: "phase-s",
  level: "简单",
  allowed: ["s"],
  budget: 2,
  title: "用两次 S 合成 Z",
  tags: ["门合成"],
  goal: "累加相位角，验证两个门在所有输入上等价。",
  task: "仅用 S 实现 Z。检查两个基态和 |+⟩，三个输入都要通过。",
  concept: {
    question: "手边只有 S，怎样做出 Z 的半圈旋转？",
    context:
      "Z 保持 |0⟩ 的振幅不变，让 |1⟩ 的振幅变号。S 也不改变 |0⟩ 的振幅，每次只让 |1⟩ 的振幅转四分之一圈。要转多少次才能变号？",
    idea: "连续转动时，角度相加，振幅上的乘数相乘。两个 i 相乘得到 −1，|0⟩ 的振幅始终乘以 1。公式里的 diag 按顺序列出这两个乘数。",
    experiment:
      "从 |+⟩ 开始，逐步观察 |1⟩ 的振幅。它先是正实数，接着成为正虚数，最后成为负实数。只用 |1⟩ 看概率会错过这个过程。",
  },
  check: {
    question: "只有一个 S 时，为什么两个基态用例也能通过？",
    answer:
      "|0⟩ 不变。对 |1⟩，S 和 Z 的结果只差整体相位。在叠加输入上才能看出两个分量的相对相位不对。",
  },
  hints: [
    "让 |1⟩ 那一项累计转过 π。每个 S 提供 π/2。",
    "在初始 S 后再加一个 S，检查 |+⟩ 是否变成了 |−⟩。",
  ],
  explanation: [
    "|0⟩ 的振幅连续乘两次 1，保持不变。|1⟩ 的振幅连续乘两次 i，相当于乘以 −1。",
    "这两个乘数对任意振幅都成立，因此合成的是整个 Z 变换。",
  ],
  en: {
    title: "Synthesize Z with S",
    tags: ["Gate synthesis"],
    goal: "Accumulate phase angles and verify equivalence on every input.",
    task: "Use only S to implement Z. Both basis states and |+⟩ must pass.",
    concept: {
      question: "How can S alone produce the half turn of Z?",
      context:
        "Z negates the amplitude for |1⟩ and leaves that for |0⟩ unchanged. S also preserves the amplitude for |0⟩ and turns the amplitude for |1⟩ by a quarter turn. How many turns reverse its sign?",
      idea: "Successive angles add while the factors multiplying the amplitude multiply. Two factors of i give −1, while the factor on the amplitude for |0⟩ stays 1. The notation diag lists those two factors in order.",
      experiment:
        "Step through |+⟩. The amplitude for |1⟩ goes from positive real to positive imaginary to negative real. Watching only the probability on |1⟩ would miss the change.",
    },
    check: {
      question: "Why can one S already pass both basis cases?",
      answer:
        "It leaves |0⟩ fixed. On |1⟩ the outputs of S and Z differ only by global phase. Superposition exposes the incorrect relative phase.",
    },
    hints: [
      "Accumulate π on the |1⟩ component. Each S contributes π/2.",
      "Add another S after the first one and check that |+⟩ becomes |−⟩.",
    ],
    explanation: [
      "The amplitude for |0⟩ picks up two factors of 1. The amplitude for |1⟩ picks up two factors of i, giving −1.",
      "These multipliers work for arbitrary amplitudes, so the entire transformation equals Z.",
    ],
  },
  equation: String.raw`S^2=\operatorname{diag}(1,i^2)=Z`,
  starter: "qc.s(0)",
  solution: "qc.s(0)\nqc.s(0)",
  cases: transform(1, [["z", 0]]),
} satisfies Problem;
