import { state, type Problem } from "../model.ts";

export default {
  id: "read-minus",
  chapter: "interference",
  order: 30,
  review: "return-zero",
  walkthrough: "interference",
  level: "简单",
  allowed: ["h", "z", "x"],
  budget: 1,
  title: "把符号读成一位",
  tags: ["换基", "干涉"],
  goal: "区分在计算基下概率完全相同的两个态。",
  task: "输入是 |+⟩ 或 |−⟩。用同一个门让前者一定测得 0，后者一定测得 1。",
  concept: {
    question: "两个输入测起来都各占一半，怎样一次分清它们？",
    context:
      "直接测量 |+⟩ 和 |−⟩ 都有一半机会得到 0。即使反复制备再测量，概率分布也一样。线索在振幅里，加态的两项相等，减态的两项互为相反数。",
    idea: "H 把两项的和除以 √2，得到 |0⟩ 的振幅，再把两项的差除以 √2，得到 |1⟩ 的振幅。加态的差为零，减态的和为零。相消的位置不同，留下的读数就不同。",
    experiment:
      "比较 |+⟩ 和 |−⟩ 的两个振幅，找出符号不同的那一项。给每个状态各做一次 H，哪个输入一定读到 1？",
  },
  check: {
    question: "用 Z 把两个输入互换，再直接在计算基测量可以区分吗？",
    answer:
      "仍然不能。两者的概率分布依然相同。需要让两个分量在同一结果上干涉。",
  },
  hints: [
    "前面已经用 H 把 |+⟩ 还原为 |0⟩。现在检查它对另一个输入的作用。",
    "把 |−⟩ 写成 |0⟩ 项与负的 |1⟩ 项，在 H 后把两项对同一输出的贡献相加。",
  ],
  explanation: [
    "|+⟩ 和 |−⟩ 构成一组基，称为 X 基。H 可以把它们换到熟悉的计算基。",
    "|+⟩ 的两个振幅同号。经过 H 后，|0⟩ 的振幅为 1/2 + 1/2 = 1，|1⟩ 的振幅为 1/2 − 1/2 = 0。",
    "在 |−⟩ 中，读数 1 对应的振幅带负号。通向 |0⟩ 的两项变成 1/2 − 1/2 = 0，通向 |1⟩ 的两项变成 1/2 + 1/2 = 1。于是同一个 H 能把符号差异变成确定的 0 或 1。",
  ],
  en: {
    title: "Read the relative sign",
    tags: ["Basis change", "Interference"],
    goal: "Distinguish two states with identical computational basis probabilities.",
    task: "The input is |+⟩ or |−⟩. Use the same gate to make the first yield 0 and the second yield 1 with certainty.",
    concept: {
      question: "How can one measurement tell two 50–50 inputs apart?",
      context:
        "Directly measuring |+⟩ or |−⟩ gives 0 half the time. Even repeated trials have identical distributions. The clue lies in the amplitudes. They are equal for plus and opposite for minus.",
      idea: "H takes the sum of the two amplitudes divided by √2 for |0⟩, and their difference divided by √2 for |1⟩. Plus has zero difference. Minus has zero sum. Cancellation removes a different row in each case.",
      experiment:
        "Compare the amplitudes of |+⟩ and |−⟩. Which one differs in sign? Apply H to each state. Which input gives a certain 1?",
    },
    check: {
      question:
        "Could you exchange the inputs with Z and distinguish them by measuring in the computational basis?",
      answer:
        "No. Both distributions would still be equal. The components need to interfere at the same output.",
    },
    hints: [
      "You already used H to restore |+⟩ to |0⟩. Check the other input.",
      "Expand |−⟩ into a positive |0⟩ term and a negative |1⟩ term. Add their contributions to each output after H.",
    ],
    explanation: [
      "Together |+⟩ and |−⟩ form the X basis. H maps them into the computational basis.",
      "The amplitudes in |+⟩ have the same sign. After H, the |0⟩ amplitude is 1/2 + 1/2 = 1 and the |1⟩ amplitude is 1/2 − 1/2 = 0.",
      "In |−⟩, the amplitude for 1 is negative. The contributions to |0⟩ now give 1/2 − 1/2 = 0, while those to |1⟩ give 1/2 + 1/2 = 1. The same H turns a sign difference into a definite 0 or 1.",
    ],
  },
  equation: String.raw`H\ket{+}=\ket0,\quad H\ket{-}=\ket1`,
  solution: "qc.h(0)",
  cases: [0, 1].map((b) =>
    state(1, [["h", 0]], b, [["h", 0]], b ? "|−⟩" : "|+⟩"),
  ),
} satisfies Problem;
