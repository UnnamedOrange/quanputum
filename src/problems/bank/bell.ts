import { state, type Problem } from "../model.ts";

export default {
  id: "bell",
  explore: {
    inputs: ["|00⟩"],
    options: [
      { label: ["只对 q₀ 做 H", "H on q₀"], ops: [["h", 0]] },
      {
        label: ["各自做 H", "Independent H"],
        ops: [
          ["h", 0],
          ["h", 1],
        ],
      },
      {
        label: ["由 q₀ 控制", "Control from q₀"],
        ops: [
          ["h", 0],
          ["cx", 0, 1],
        ],
      },
    ],
    focus: [
      "后两种方法都让每一位有一半机会读到 1。一起读取时，01 和 10 还会出现吗？",
      "In the last two trials each bit individually has a 50% chance of 1. Can 01 and 10 occur when you read the pair?",
    ],
  },
  chapter: "entanglement",
  order: 10,
  review: "controlled-bit",
  level: "简单",
  allowed: ["h", "cx"],
  budget: 2,
  title: "制备 Bell 态",
  tags: ["Bell 态", "纠缠"],
  goal: "让每一位都不确定，测量结果却总是相同。",
  task: "从 |00⟩ 制备 Φ⁺。只允许 00 和 11 两种结果，各占一半，两个振幅同相。",
  concept: {
    question: "每一位都各占一半，怎样让两位读数总相同？",
    context:
      "分别给两位加 H，单独看每位，0 和 1 的机会各半。一起看却有四种结果，01 和 10 也会出现。目标只允许 00 和 11，因此两位不能独立地选择。",
    idea: "只做一次 H 产生两项，再用 CX 让另一位跟着变化。这样由一组振幅完整描述的状态叫纯态。如果它无法拆成两个独立的单比特态，就称这两位纠缠。这里得到的等幅同相叠加态叫 Bell 态 Φ⁺。",
    experiment:
      "对比初始电路和你的电路。按最右位为 1 把概率相加，两者都是 50%。再把 01 和 10 的概率相加，只有后者应为 0%。",
  },
  check: {
    question: "在制备好的 Φ⁺ 上再做一次相同的 CX，哪个位置重新变得确定？",
    answer:
      "以第 0 位为控制时，11 会回到 01，00 保持原样。左位重新固定为 0，右位仍然各占一半。",
  },
  hints: [
    "只在一条线上做 H，让寄存器产生两个分量。",
    "用叠加的那一位作为 CX 控制位，另一位作为目标。",
  ],
  explanation: [
    "对第 0 位用 H 后，得到等幅的 |00⟩ 和 |01⟩。CX 保留 |00⟩，把 |01⟩ 变成 |11⟩。",
    "两个振幅同为 1/√2。计算基的概率显示关联，而两个分量的相对相位还可以用后续的干涉检验。",
  ],
  en: {
    title: "Prepare a Bell pair",
    tags: ["Bell state", "Entanglement"],
    goal: "Make each bit uncertain while the two results always agree.",
    task: "Prepare Φ⁺ from |00⟩. Allow only 00 and 11 with equal probabilities and matching phases.",
    concept: {
      question: "How can both bits be individually random yet always agree?",
      context:
        "Give each qubit its own H. Each bit alone is equally likely to be 0 or 1, yet reading them together gives four possibilities, including 01 and 10. Our target allows only 00 and 11, so the two choices cannot be independent.",
      idea: "Use one H to create two terms and CX to make the second qubit follow the first. A state fully specified by a single set of amplitudes is pure. When a pure state cannot be split into two independent one-qubit states, the qubits are entangled. Here we obtain the Bell state Φ⁺.",
      experiment:
        "Compare the starter and your circuit. Add the probabilities of all rows ending in 1. Both totals should be 50%. Now add the probabilities of 01 and 10. Only your circuit should give 0%.",
    },
    check: {
      question:
        "If we repeat the CX that made Φ⁺, which digit becomes certain again?",
      answer:
        "With qubit 0 as control, 11 goes back to 01 while 00 stays. The left digit is fixed to 0 again and the right still has even odds.",
    },
    hints: [
      "Apply H to just one wire, creating two components of the register.",
      "Use the qubit in superposition as the control of CX, with the other as target.",
    ],
    explanation: [
      "H on qubit 0 produces equally weighted |00⟩ and |01⟩. CX preserves |00⟩ and takes |01⟩ to |11⟩.",
      "Both amplitudes are 1/√2. Computational basis probabilities reveal the correlation. Later interference can also check the relative phase.",
    ],
  },
  equation: String.raw`\ket{\Phi^+}=\frac{\ket{00}+\ket{11}}{\sqrt2}`,
  starter: "qc.h(0)\nqc.h(1)",
  solution: "qc.h(0)\nqc.cx(0, 1)",
  cases: [
    state(2, [
      ["h", 1],
      ["cx", 1, 0],
    ]),
  ],
} satisfies Problem;
