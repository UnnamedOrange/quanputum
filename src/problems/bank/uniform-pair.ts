import { state, type Problem } from "../model.ts";

export default {
  id: "uniform-pair",
  explore: {
    inputs: ["|00⟩"],
    options: [
      { label: ["一位做 H", "One H"], ops: [["h", 0]] },
      {
        label: ["两位各做 H", "H on both"],
        ops: [
          ["h", 0],
          ["h", 1],
        ],
      },
      {
        label: ["同一位做两次", "Same wire twice"],
        ops: [
          ["h", 0],
          ["h", 0],
        ],
      },
    ],
    focus: [
      "第二个 H 放到新的一位，和放回原位，读数种类会怎样变化？",
      "Compare adding H on a fresh wire with repeating it on the same wire. Count the possible readings.",
    ],
  },
  chapter: "superposition",
  order: 40,
  review: "low-superposition",
  level: "简单",
  allowed: ["h"],
  budget: 2,
  title: "四个等概率结果",
  tags: ["联合概率"],
  goal: "计算两个独立叠加态的联合测量概率。",
  task: "从 |00⟩ 出发，让 00、01、10、11 四个结果等可能，四个振幅都为正。",
  concept: {
    question: "已有两个等可能的结果，怎样增加到四个？",
    context:
      "给右位加 H 后，|00⟩ 和 |01⟩ 各占一半。左位总是 0。再对右位做一次 H 会回到起点，仍然得不到以 1 开头的结果。",
    idea: "让左位也独立地平分概率。原来的每一项都分成两项，指定一对读数的概率就是 1/2 × 1/2。对应的振幅要乘两次 1/√2，所以是 1/2。",
    experiment:
      "从 |00⟩ 出发，对一个量子比特做 H，再对另一个做 H。每一步后有多少个非零振幅？最终四种可能的读数应各占 25%。",
  },
  check: {
    question: "若在同样的两位上各追加一个 H，四种结果还会等可能吗？",
    answer:
      "每一位都从加态回到零态。两个 H 各自撤销前面的 H，最终一定得到 00。",
  },
  hints: [
    "初始电路只对最右位做 H，左位仍为 0，因此不可能读到 10 或 11。",
    "在另一位也施加一次 H。",
  ],
  explanation: [
    "第一个 H 把 |00⟩ 分成 |00⟩ 和 |01⟩ 两项。第二个 H 把每项再分成两项。",
    "每次分出一项都乘上 1/√2，组合后的振幅是 1/2。四个概率合计为 1。",
  ],
  en: {
    title: "Four equally likely outcomes",
    tags: ["Joint probability"],
    goal: "Compute joint probabilities for independent superpositions.",
    task: "Starting from |00⟩, give 00, 01, 10 and 11 equal probabilities with all four amplitudes positive.",
    concept: {
      question: "How can two equally likely outcomes become four?",
      context:
        "After H on the right, |00⟩ and |01⟩ each have half the probability. The left bit is always 0. Another H on the right takes us back to the start and still cannot give an outcome starting with 1.",
      idea: "Split the left bit independently. Each existing term splits in two, so a particular pair of readings has probability 1/2 × 1/2. Each amplitude picks up two factors of 1/√2, giving 1/2.",
      experiment:
        "From |00⟩, apply H to one qubit and then the other. How many nonzero amplitudes are there after each gate? All four final outcomes should have probability 25%.",
    },
    check: {
      question:
        "What if we add one more H on each wire? Are the four outcomes still equally likely?",
      answer:
        "Each plus state goes back to zero. The extra H on each wire undoes the first one, so 00 is now certain.",
    },
    hints: [
      "The initial circuit applies H to the rightmost qubit alone. The left bit stays 0, ruling out 10 and 11.",
      "Apply H to the other qubit as well.",
    ],
    explanation: [
      "The first H splits |00⟩ into terms |00⟩ and |01⟩. The second H splits each of those into two.",
      "Each split contributes a factor of 1/√2, giving amplitude 1/2 per term. The four probabilities sum to one.",
    ],
  },
  equation: String.raw`\begin{aligned}\ket{++}&=\tfrac12(\ket{00}+\ket{01})\\&\quad+\tfrac12(\ket{10}+\ket{11})\end{aligned}`,
  starter: "qc.h(0)",
  solution: "qc.h(0)\nqc.h(1)",
  cases: [
    state(2, [
      ["h", 0],
      ["h", 1],
    ]),
  ],
} satisfies Problem;
