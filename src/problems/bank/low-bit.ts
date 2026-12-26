import { state, type Problem } from "../model.ts";

export default {
  id: "low-bit",
  explore: {
    inputs: ["|00⟩", "|10⟩"],
    options: [
      { label: "X(q₁)", ops: [["x", 1]] },
      { label: "X(q₀)", ops: [["x", 0]] },
    ],
    focus: [
      "分别翻转 q₀ 和 q₁，比较两种操作对 |00⟩ 和 |10⟩ 的作用。哪一种只改变最右一位？",
      "Flip q₀ or q₁ separately for |00⟩ and |10⟩. Which operation changes only the rightmost digit?",
    ],
  },
  chapter: "registers",
  order: 10,
  review: "first-gate",
  level: "简单",
  allowed: ["x"],
  budget: 1,
  title: "找到最右一位",
  tags: ["位序"],
  goal: "在两位寄存器中定位第 0 位。",
  task: "将 |00⟩ 变成 |01⟩，将 |10⟩ 变成 |11⟩。两种输入只改变最右位。",
  concept: {
    question: "想改变最右边的数字，X 应该放在哪条线上？",
    context:
      "多个量子比特合在一起叫寄存器。写成 |10⟩ 时，两个数字分别描述两个位置。要从 |10⟩ 得到 |11⟩，只需让右边的 0 变为 1。",
    idea: "两位基态按 |q₁q₀⟩ 书写。最右一位表示 q₀，最左一位表示 q₁。要把最右一位从 0 翻成 1，就对 q₀ 施加 X。",
    experiment:
      "对 |00⟩ 分别做 X(0) 和 X(1)，找出只改变最右一位的操作。再对 |10⟩ 做相同的操作，验证最左一位仍为 1。",
  },
  check: {
    question: "如果把 X 施加在第 1 位，|10⟩ 会变成什么？",
    answer: "|00⟩。第 1 位是左边的 1，翻转之后两位都是 0。",
  },
  hints: [
    "比较两对输入和目标，观察左边的数字在各自的变换中是否变化。",
    "初始电路作用在左边一位。把 X 的目标改成 0。",
  ],
  explanation: [
    "第 0 位从 0 变成 1，第 1 位保留原来的值，所以两个输出分别为 |01⟩ 和 |11⟩。",
    "X 只作用于 q₀。因此给 q₁ 任意一个起点，都不会改变 q₁ 的读数。",
  ],
  en: {
    title: "Find the rightmost bit",
    tags: ["Bit order"],
    goal: "Locate qubit 0 in a two-qubit register.",
    task: "Take |00⟩ to |01⟩ and |10⟩ to |11⟩. Only the rightmost bit should change.",
    concept: {
      question: "Which wire changes the rightmost digit?",
      context:
        "A group of qubits is a register. In the label |10⟩ the digits refer to two separate positions. To get from |10⟩ to |11⟩, only the 0 on the right needs to flip.",
      idea: "A two-qubit basis state is written |q₁q₀⟩. The right digit is q₀ and the left digit is q₁. To flip the right digit from 0 to 1, apply X to q₀.",
      experiment:
        "Apply X(0) and X(1) separately to |00⟩. Which one changes only the rightmost bit? Apply the same gate to |10⟩ and verify that the leftmost bit stays 1.",
    },
    check: {
      question: "What does X on qubit 1 do to |10⟩?",
      answer:
        "It produces |00⟩. Qubit 1 is the 1 on the left. Flipping it leaves two zeros.",
    },
    hints: [
      "Compare each input with its target. Does the digit on the left ever change?",
      "The starter targets the left bit. Change the target of X to 0.",
    ],
    explanation: [
      "Qubit 0 changes from 0 to 1. Qubit 1 keeps its original value, giving |01⟩ and |11⟩.",
      "X acts on q₀ alone, so the reading of q₁ stays unchanged for either initial value.",
    ],
  },
  equation: String.raw`\ket{q_1q_0}\quad\ket{00}\longrightarrow\ket{01}`,
  starter: "qc.x(1)",
  solution: "qc.x(0)",
  cases: [state(2, [["x", 0]]), state(2, [["x", 0]], 2)],
} satisfies Problem;
