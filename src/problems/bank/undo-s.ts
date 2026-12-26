import { gateLesson, state, type Problem } from "../model.ts";

export default {
  id: "undo-s",
  chapter: "complex",
  order: 30,
  ...gateLesson(["sdg", 0]),
  review: "phase-s",
  level: "简单",
  title: "S† 门 · 撤销四分之一圈",
  tags: ["逆门", "Sdg"],
  goal: "用 S 的逆门把虚振幅转回实轴。",
  task: "输入 |+i⟩ 或 |−i⟩，把它们分别还原为 |+⟩ 和 |−⟩。只需撤销输入制备中的 S。",
  concept: {
    question: "已经多转了四分之一圈，怎样恰好退回去？",
    context:
      "S 使 |1⟩ 的振幅乘上 i。再做一次 S 会继续向前，合起来转了半圈。要恢复原来的方向，需要一个与 i 相乘得到 1 的数。",
    idea: "因为 i² = −1，所以 i × (−i) = 1。乘 −i 正好顺时针转四分之一圈。门名上的 † 表示伴随，对量子门就是它的逆。下方矩阵对角线上的 1 和 −i 分别作用于两个振幅。",
    experiment:
      "给 |+i⟩ 和 |−i⟩ 分别做一次 S†。比较 |1⟩ 的振幅。第一个输入应得到正实数，第二个应得到负实数。",
  },
  check: {
    question: "如果对 |+i⟩ 再施加一次正向的 S，结果会是什么？",
    answer: "得到 |−⟩。|1⟩ 的振幅乘以 i 后再乘以 i，累积为 −1。",
  },
  hints: [
    "保留 |0⟩ 分量，检查 |1⟩ 的振幅需要沿哪个方向回到正实轴。",
    "Qiskit 将 S† 记作 `sdg`，作用位置是 0。",
  ],
  explanation: [
    "|1⟩ 的相位因子由 i 乘 −i 得到 1，因此第一个用例恢复 |+⟩。",
    "第二个用例中 −i 乘 −i 等于 −1，因此恢复 |−⟩。这一步没有撤销更早的 H。",
  ],
  en: {
    title: "S† gate · Undo a quarter turn",
    tags: ["Inverse gate", "Sdg"],
    goal: "Bring an imaginary amplitude back to the real axis with the inverse of S.",
    task: "Restore |+i⟩ to |+⟩ and |−i⟩ to |−⟩. Undo only the S step in the input preparation.",
    concept: {
      question: "How can we undo precisely one quarter turn?",
      context:
        "S multiplied the |1⟩ amplitude by i. Another S would continue in the same direction for a total of half a turn. To go back we need a number whose product with i is 1.",
      idea: "Since i² = −1, we get i × (−i) = 1. Multiplying by −i makes a clockwise quarter turn. The dagger † marks the adjoint, which is the inverse of a quantum gate. The diagonal entries 1 and −i below multiply the two respective amplitudes.",
      experiment:
        "Apply S† to |+i⟩ and |−i⟩ separately. The amplitude for |1⟩ should become positive real in the first case and negative real in the second.",
    },
    check: {
      question: "What happens if you apply forward S to |+i⟩ instead?",
      answer: "You get |−⟩. Multiplying by i twice accumulates a factor of −1.",
    },
    hints: [
      "Keep the |0⟩ term unchanged. Which direction brings the amplitude for |1⟩ in |+i⟩ back to the positive real axis?",
      "Qiskit spells S† as `sdg`. Its target here is qubit 0.",
    ],
    explanation: [
      "The phase factor i times −i is 1, restoring |+⟩ in the first case.",
      "In the second case −i times −i gives −1 and restores |−⟩. The earlier H remains in effect.",
    ],
  },
  equation: String.raw`S^\dagger=\begin{pmatrix}1&0\\0&-i\end{pmatrix},\quad S^\dagger S=I`,
  solution: "qc.sdg(0)",
  cases: [0, 1].map((b) =>
    state(
      1,
      [["sdg", 0]],
      b,
      [
        ["h", 0],
        ["s", 0],
      ],
      b ? "|−i⟩" : "|+i⟩",
    ),
  ),
} satisfies Problem;
