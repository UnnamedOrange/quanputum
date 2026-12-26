import { state, type Problem } from "../model.ts";

export default {
  id: "fixed-bit",
  explore: {
    inputs: ["|000⟩"],
    options: [
      {
        label: ["两端做 H", "H on ends"],
        ops: [
          ["h", 0],
          ["h", 2],
        ],
      },
      {
        label: ["中间再做 X", "Then X in middle"],
        ops: [
          ["h", 0],
          ["h", 2],
          ["x", 1],
        ],
      },
      {
        label: ["中间再做 H", "Then H in middle"],
        ops: [
          ["h", 0],
          ["h", 2],
          ["h", 1],
        ],
      },
    ],
    focus: [
      "比较有概率的行。哪个操作能改变中间位，又不增加结果的种类？",
      "Which change affects the middle digit without creating more possible results?",
    ],
  },
  chapter: "superposition",
  order: 50,
  review: "uniform-pair",
  level: "简单",
  allowed: ["h", "x"],
  budget: 3,
  title: "固定中间位",
  tags: ["部分叠加"],
  goal: "把确定的比特和等幅叠加放在同一寄存器中。",
  task: "从 |000⟩ 制备一个三位态，测量时中间位始终为 1，两端独立且等概率。四个非零振幅都取正值。",
  concept: {
    question: "四种结果都要带同一个中间数字，怎样构造？",
    context:
      "把可能的结果写在一起，010、011、110、111。沿每一列读下去，中间永远是 1，两端却各有两种选择。若三位都用 H，中间也可能测到 0。",
    idea: "为每一列选择操作。固定的 1 可以从 0 翻转得到。两端要能自由组合，就分别制备加态。三个门各自作用在不同的线上，先后顺序可以互换。",
    experiment:
      "把 q1 从 0 翻转成 1。比较翻转前后的概率分布，四种可能的读数应只改变中间一位，每种概率仍为 25%。",
  },
  check: {
    question: "若把中间位也加上 H，可能的结果会有几个？",
    answer: "八个。三位都能独立取 0 或 1，中间位就失去了确定性。",
  },
  hints: [
    "列出 010、011、110、111。第 1 位始终为 1。",
    "两端已经有 H。用 X 把中间位从 |0⟩ 翻到 |1⟩。",
  ],
  explanation: [
    "第 1 位上的 X 确定了所有分量的中间数字。第 0、2 位上的 H 分别引入两个等概率选择。",
    "三个门作用在不同位置，可以任意排列。四个允许结果各有 25% 的概率。",
  ],
  en: {
    title: "Fix the middle bit",
    tags: ["Partial superposition"],
    goal: "Combine a definite bit and equal superpositions in one register.",
    task: "Start at |000⟩. Always measure 1 in the middle, with independent, equally likely bits at the ends. Use positive amplitudes for all four outcomes.",
    concept: {
      question: "How can four different outcomes share one fixed digit?",
      context:
        "Write down 010, 011, 110 and 111. Read each column. The middle is always 1 while each end takes both values. Using H everywhere would allow a 0 in the middle.",
      idea: "Choose an operation for each column. A flip sets the middle from 0 to 1. Independent plus states at the ends allow all four combinations. Each gate has its own wire, so their order is flexible.",
      experiment:
        "Flip q1 from 0 to 1 and compare the distributions. Only the middle bit should change in the four possible readings, each still with probability 25%.",
    },
    check: {
      question:
        "How many outcomes would be possible if H also acted on the middle bit?",
      answer:
        "Eight. Each qubit could independently give 0 or 1, so the middle bit would lose its definite value.",
    },
    hints: [
      "List 010, 011, 110 and 111. Qubit 1 always gives 1.",
      "Both ends already have H. Use X to take the middle bit from |0⟩ to |1⟩.",
    ],
    explanation: [
      "X on qubit 1 fixes the middle digit in every term. H on qubits 0 and 2 creates two independent choices.",
      "The three gates act on different wires and can be reordered. Each allowed outcome has probability 25%.",
    ],
  },
  equation: String.raw`\begin{gathered}\tfrac12(\ket{010}+\ket{011})\\+\tfrac12(\ket{110}+\ket{111})\end{gathered}`,
  starter: "qc.h(0)\nqc.h(2)",
  solution: "qc.h(0)\nqc.x(1)\nqc.h(2)",
  cases: [
    state(3, [
      ["x", 1],
      ["h", 2],
      ["h", 0],
    ]),
  ],
} satisfies Problem;
