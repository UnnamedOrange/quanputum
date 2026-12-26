import { transform, type Problem } from "../model.ts";

export default {
  id: "y-from-xz",
  explore: {
    inputs: ["|+⟩", "|0⟩", "|1⟩"],
    options: [
      { label: "X", ops: [["x", 0]] },
      {
        label: "X → Z",
        ops: [
          ["x", 0],
          ["z", 0],
        ],
      },
      {
        label: "Z → X",
        ops: [
          ["z", 0],
          ["x", 0],
        ],
      },
    ],
    focus: [
      "最后两项的态向量相差一个整体负号。比较它们的布洛赫向量，看整体相位是否改变方向。",
      "The last two columns differ by an overall sign. Compare the Bloch arrows. Does the global phase change the direction?",
    ],
  },
  chapter: "complex",
  order: 80,
  review: "flip",
  level: "简单",
  allowed: ["z", "x"],
  budget: 2,
  title: "用 X 和 Z 合成 Y",
  tags: ["整体相位"],
  goal: "把相同的公共因子从所有输出振幅中提出。",
  task: "只用 X 和 Z 实现 Y，允许与 Y 相差一个整体相位。除了两个基态，还要正确处理 |+⟩。",
  concept: {
    question: "只有实数振幅的操作，能实现带 i 的 Y 吗？",
    context:
      "设输入的两个振幅为 α 和 β，Y 的输出就是 (−iβ, iα)。把共同的 i 提出来，剩下 (−β, α)。这个共同转角叫整体相位，所有振幅一起转不会改变它们之间的相对角度。",
    idea: "剩下的目标只含两个动作。要让 β 搬到第一行时带负号，可以在它还在第二行时用 Z 改符号，再交换两行。整体相位对后续任何相同的门和测量都没有影响。",
    experiment:
      "用 |+⟩ 比较输出和目标。实际振幅可能是实数，目标是虚数。两行之间都相差半圈，所以保真度仍为 1。",
  },
  check: {
    question: "将 X 和 Z 的顺序对调，判定会变化吗？",
    answer:
      "不会。两种门序给出的状态相差一个共同负号。若以后把整段变换置于条件控制之下，这个负号可能变得可见。",
  },
  hints: [
    "把 Y 对 |0⟩ 和 |1⟩ 的结果同时除以 i，剩下 |1⟩ 与 −|0⟩。",
    "先给 |1⟩ 项加负号，再交换两项的位置。",
  ],
  explanation: [
    "先施加 Z，再施加 X，任意一对振幅变成 (−β, α)。",
    "Y 给出的振幅是 (−iβ, iα)。两者只差共同因子 i，因此保真度为 1。",
  ],
  en: {
    title: "Build Y from X and Z",
    tags: ["Global phase"],
    goal: "Factor a common phase out of every output amplitude.",
    task: "Implement Y using only X and Z, allowing an overall phase. Match |+⟩ as well as both basis inputs.",
    concept: {
      question: "Can gates with real entries reproduce the i in Y?",
      context:
        "For input amplitudes α and β, Y gives (−iβ, iα). Factor out the common i to leave (−β, α). This common turn is a global phase. Turning every amplitude together preserves their relative angles.",
      idea: "Two actions remain. To move β to the first row with a minus sign, negate it with Z while it is in the second row and then exchange the rows. A global phase has no observable effect under any common sequence of later gates and measurements.",
      experiment:
        "Compare actual and target amplitudes on |+⟩. One pair may be real and the other imaginary. Both have a half turn between their rows, so fidelity is still 1.",
    },
    check: {
      question: "Will reversing X and Z change the verdict?",
      answer:
        "No. Their outputs differ by a common minus sign. If the whole operation later becomes conditional, that sign may become observable.",
    },
    hints: [
      "Divide both outputs of Y by i. The remaining targets for |0⟩ and |1⟩ are |1⟩ and −|0⟩.",
      "Negate the |1⟩ term first, then exchange the two positions.",
    ],
    explanation: [
      "Applying Z followed by X gives the amplitude pair (−β, α) for an arbitrary input pair (α, β).",
      "Y gives (−iβ, iα). The common factor i is the only difference, so fidelity is one.",
    ],
  },
  equation: String.raw`Y=iXZ,\qquad ZX=-XZ`,
  starter: "qc.x(0)",
  solution: "qc.z(0)\nqc.x(0)",
  cases: transform(1, [["y", 0]]),
} satisfies Problem;
