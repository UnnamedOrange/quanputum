import { state, type Problem } from "../model.ts";

export default {
  id: "cancel-pairs",
  explore: {
    display: "register",
    inputs: ["|0⟩", "|1⟩"],
    options: [
      { label: "X", ops: [["x", 0]] },
      {
        label: "X × 2",
        ops: [
          ["x", 0],
          ["x", 0],
        ],
      },
      {
        label: "X × 3",
        ops: [
          ["x", 0],
          ["x", 0],
          ["x", 0],
        ],
      },
    ],
    focus: [
      "以 0 和 1 分别为起点，比较翻转一次、两次、三次后的读数。翻转次数的奇偶性怎样影响结果？",
      "Start separately from 0 and 1. Compare the readings after one, two and three flips. How does the result depend on whether the count is even or odd?",
    ],
  },
  chapter: "first-circuit",
  order: 30,
  review: "hold-state",
  level: "简单",
  allowed: ["x", "id"],
  budget: 1,
  title: "化简连续翻转",
  tags: ["自逆"],
  goal: "找出电路中可以互相抵消的操作。",
  task: "初始电路在同一位上连续翻转三次。保留它对两个基态的作用，把电路缩短到一个门。",
  concept: {
    question: "三次翻转真的需要三个门吗？",
    context:
      "电路从左往右执行，前一步的输出就是下一步的输入。从 0 开始，翻一次到 1，再翻一次就回到 0。从 1 开始也会回到原处。",
    idea: "相邻两次 X 合起来等于恒等变换 I。能用自己撤销自己的门叫自逆门。认出这样的相邻操作，就可以成对去掉，缩短电路。",
    experiment:
      "先运行给出的三个 X，逐步看状态。缩短后用相同输入再运行，比较最终读数和电路中的门数。",
  },
  check: {
    question: "连续翻转四次，输入 |1⟩ 时会得到什么？",
    answer: "仍是 |1⟩。四次翻转刚好组成两对，每对都把状态变回原样。",
  },
  hints: [
    "跟踪第一个输入，前三步依次得到 |1⟩、|0⟩、|1⟩。",
    "去掉前两次翻转，第三次翻转仍然作用在原输入上。",
  ],
  explanation: [
    "前两个 X 组成恒等变换，剩下的 X 交换 |0⟩ 与 |1⟩。",
    "直接运行原电路能得到目标态，提交还会检查门数。化简后两个输入都只需要一个门。",
  ],
  en: {
    title: "Cancel repeated flips",
    tags: ["Self-inverse gates"],
    goal: "Identify operations that cancel each other.",
    task: "The starter flips the same qubit three times. Keep its action on both basis states using just one gate.",
    concept: {
      question: "Do three flips really need three gates?",
      context:
        "A circuit runs from left to right. Each output feeds the next operation. Starting at 0, one flip gives 1 and the next takes it back to 0. Starting at 1 also brings you back.",
      idea: "Two consecutive X gates on the same qubit act as the identity I. A gate that undoes itself is self-inverse. Removing such adjacent pairs keeps the transformation and shortens the circuit.",
      experiment:
        "Run the three supplied X gates and step through the states. Shorten the circuit, run it on the same input, then compare the final reading and the gate count.",
    },
    check: {
      question: "What happens to |1⟩ after four flips?",
      answer:
        "It stays |1⟩. Four flips make two pairs, each restoring the state it received.",
    },
    hints: [
      "Follow the first input. The three successive states are |1⟩, |0⟩ and |1⟩.",
      "Remove the first pair. The last flip still acts on the original input.",
    ],
    explanation: [
      "The first two X gates compose to the identity. The remaining X exchanges |0⟩ and |1⟩.",
      "Running the original circuit produces the target state. Submission also checks the gate count. The shorter circuit needs one gate for either input.",
    ],
  },
  equation: String.raw`X^2=I`,
  starter: "qc.x(0)\nqc.x(0)\nqc.x(0)",
  solution: "qc.x(0)",
  cases: [0, 1].map((basis) => state(1, [["x", 0]], basis)),
} satisfies Problem;
