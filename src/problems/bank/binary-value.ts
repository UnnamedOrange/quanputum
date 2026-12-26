import { state, type Problem } from "../model.ts";

export default {
  id: "binary-value",
  explore: {
    inputs: ["|0000⟩"],
    options: [
      { label: "8", ops: [["x", 3]] },
      {
        label: "8 + 2",
        ops: [
          ["x", 3],
          ["x", 1],
        ],
      },
      {
        label: "8 + 2 + 1",
        ops: [
          ["x", 3],
          ["x", 1],
          ["x", 0],
        ],
      },
    ],
    focus: [
      "四位读数从右向左的权重依次为 1、2、4、8。比较 8、8 + 2 和 8 + 2 + 1，哪个数字由 0 变成了 1？",
      "The four bits have weights 1, 2, 4 and 8 from right to left. Which bit changes from 0 to 1 at each step from 8 to 8 + 2 to 8 + 2 + 1?",
    ],
  },
  chapter: "registers",
  order: 40,
  review: "toggle-input",
  level: "简单",
  allowed: ["x"],
  budget: 3,
  title: "把 11 编入寄存器",
  tags: ["基态编码"],
  goal: "把一个整数表示成四个量子比特的基态。",
  task: "输入 |0000⟩。制备表示十进制数 11 的四位基态，最右一位的权重为 1。",
  concept: {
    question: "四个量子比特怎样表示十进制的 11？",
    context:
      "每一位只能写 0 或 1。要表示更大的数，就给位置分配不同的权重。最右位代表 1，每向左一步权重翻倍，依次是 2、4 和 8。",
    idea: "把 11 拆成不同权重的和。先取 8，余下 3，再取 2 和 1。用 1 标出选中的位置，从全零态出发，每个被选中的位置只需翻转一次。",
    experiment:
      "从输出标签的右端开始，把每个 1 所在位置的权重加起来。检查总和是否为 11。",
  },
  check: {
    question: "如果只在第 1 位和第 3 位加 X，寄存器表示几？",
    answer: "10。此时状态是 |1010⟩，两位的权重为 2 和 8。",
  },
  hints: [
    "先取权重 8，剩下 3 可以拆成 2 和 1。",
    "写出 |1011⟩，找出三个 1 的编号。第 2 位应当保持 0。",
  ],
  explanation: [
    "目标状态是 |1011⟩。在第 0、1、3 位各施加一次 X，分别加入权重 1、2、8。",
    "每个 X 只能翻转一位。从全零态出发得到三个 1，至少需要三个 X。",
  ],
  en: {
    title: "Encode the integer 11",
    tags: ["Basis encoding"],
    goal: "Represent an integer as a four-qubit basis state.",
    task: "Starting from |0000⟩, prepare the four-bit basis state for decimal 11. The rightmost bit has weight 1.",
    concept: {
      question: "How can four qubits represent the number eleven?",
      context:
        "Each digit is either 0 or 1. To represent larger numbers, give each position a weight. The rightmost weight is 1 and each step left doubles it, giving 2, 4 and 8.",
      idea: "Build eleven from distinct weights. Take 8, leaving 3, then take 2 and 1. A digit of 1 selects its weight. From an all-zero register, each selected position takes one flip.",
      experiment:
        "Start at the right edge of the output label. Add the weights of the positions containing a 1 and check that they total eleven.",
    },
    check: {
      question: "What number do X gates on qubits 1 and 3 encode?",
      answer: "10. The state is |1010⟩ and the set bits contribute 2 and 8.",
    },
    hints: [
      "Take weight 8 first. Split the remaining 3 into 2 and 1.",
      "Write down |1011⟩ and locate its three ones. Qubit 2 should stay zero.",
    ],
    explanation: [
      "The target is |1011⟩. X on qubits 0, 1 and 3 adds weights 1, 2 and 8 respectively.",
      "Each X flips one qubit. Starting from all zeros, preparing three ones requires at least three X gates.",
    ],
  },
  equation: String.raw`\begin{aligned}11&=8+2+1\\&=2^3+2^1+2^0\end{aligned}`,
  solution: "qc.x(0)\nqc.x(1)\nqc.x(3)",
  cases: [
    state(4, [
      ["x", 3],
      ["x", 1],
      ["x", 0],
    ]),
  ],
} satisfies Problem;
