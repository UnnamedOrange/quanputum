import { state, type Problem } from "../model.ts";

export default {
  id: "uniform",
  explore: {
    inputs: ["|000⟩"],
    options: [
      { label: ["一位", "One wire"], ops: [["h", 0]] },
      {
        label: ["两位", "Two wires"],
        ops: [
          ["h", 0],
          ["h", 1],
        ],
      },
      {
        label: ["三位", "Three wires"],
        ops: [
          ["h", 0],
          ["h", 1],
          ["h", 2],
        ],
      },
    ],
    focus: [
      "每次给一个新位置加 H。数一数非零的行，再看每一行的概率缩小了多少。",
      "Add H on one new wire at a time. Count the nonzero rows and compare the probability of each.",
    ],
  },
  chapter: "superposition",
  order: 70,
  review: "uniform-pair",
  level: "简单",
  allowed: ["h"],
  budget: 5,
  title: "任意宽度的均匀叠加",
  tags: ["归一化"],
  goal: "把两位的等幅制备推广到不同大小的寄存器。",
  task: "给定 n 个处于 |0⟩ 的量子比特，制备所有基态振幅相等且为正的状态。评测包含两位到五位寄存器。",
  concept: {
    question: "寄存器每增加一位，怎样继续平分概率？",
    context:
      "两位时有四种结果。再添一位 0，每个结果只是多写一个固定的数字。要让可能性翻倍，新的一位必须独立地给出 0 和 1 两种选择。",
    idea: "每一位从 |0⟩ 变为 |+⟩，结果数就翻倍一次。n 位共有 2ⁿ 种结果。概率总和为 1 的条件叫归一化，所以每项概率为 1/2ⁿ，正振幅是它的平方根。",
    experiment:
      "比较两个量子比特和五个量子比特的均匀叠加态。非零振幅的个数应分别为 4 和 32，每种结果的概率应分别为 25% 和 3.125%。",
  },
  check: {
    question: "n 为 3 时，每个结果的概率是 1/8，振幅也是 1/8 吗？",
    answer:
      "振幅为 1/√8，约为 0.3536。若每项振幅只有 1/8，八项概率相加也只有 1/8。",
  },
  hints: [
    "初始电路只处理了两个位置。换成 n = 3，寻找那些概率为零的基态。",
    "每个位置恰好需要一个 H。`qc.h(range(n))` 表示在全寄存器施加这一层门。",
  ],
  explanation: [
    "一层 H 把全零态变成 n 个 |+⟩ 的组合。任意结果的振幅都是 n 个 1/√2 的乘积。",
    "各项等幅同相。n 为 5 时需要五个 H，32 个结果各占 1/32。",
  ],
  en: {
    title: "Uniform states at any width",
    tags: ["Normalization"],
    goal: "Extend a two-qubit preparation to registers of different sizes.",
    task: "Given n qubits in |0⟩, give every basis state the same positive amplitude. Cases range from two to five qubits.",
    concept: {
      question: "How do we keep outcomes uniform as the register grows?",
      context:
        "Two bits give four outcomes. Appending a fixed zero merely extends each label. To double the number of outcomes, the new bit must independently allow both 0 and 1.",
      idea: "Each qubit taken from |0⟩ to |+⟩ doubles the count, giving 2ⁿ outcomes on n qubits. The requirement that all probabilities sum to 1 is called normalization. Each probability is 1/2ⁿ, and the positive amplitude is its square root.",
      experiment:
        "Compare uniform superpositions of two and five qubits. There should be 4 and 32 nonzero amplitudes, giving probabilities of 25% and 3.125% per outcome respectively.",
    },
    check: {
      question:
        "For n = 3 each outcome has probability 1/8. Is its amplitude also 1/8?",
      answer:
        "The amplitude is 1/√8, about 0.3536. If each amplitude were 1/8, the eight probabilities would add up to only 1/8.",
    },
    hints: [
      "The starter covers two positions. Try n = 3 and identify the basis states with zero probability.",
      "Use one H per wire. The call `qc.h(range(n))` applies this layer across the register.",
    ],
    explanation: [
      "One layer of H turns the all-zero state into a product of n copies of |+⟩. Each amplitude is the product of n factors of 1/√2.",
      "All terms share the same magnitude and phase. With five H gates the 32 outcomes each have probability 1/32.",
    ],
  },
  equation: String.raw`\begin{aligned}P(x)&=\frac{1}{2^n}\\[3pt]|\alpha_x|&=\sqrt{P(x)}=\frac{1}{\sqrt{2^n}}\end{aligned}`,
  starter: "qc.h(0)\nqc.h(1)",
  solution: "qc.h(range(n))",
  cases: [2, 3, 4, 5].map((n) =>
    state(
      n,
      Array.from({ length: n }, (_, q) => ["h", q] as const),
    ),
  ),
} satisfies Problem;
