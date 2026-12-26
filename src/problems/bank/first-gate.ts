import { gateLesson, state, type Problem } from "../model.ts";

export default {
  id: "first-gate",
  chapter: "first-circuit",
  order: 10,
  ...gateLesson(["x", 0]),
  level: "简单",
  title: "X 门 · 翻转基态",
  tags: ["基态"],
  goal: "用同一个操作让 0 和 1 互换。",
  task: "让一个量子比特从 |0⟩ 变成 |1⟩。再换成输入 |1⟩，同一电路应当输出 |0⟩。",
  concept: {
    question: "能用同一个操作，让 0 和 1 互换吗？",
    context:
      "把直接测量时一定读到 0 的状态记作 |0⟩，一定读到 1 的状态记作 |1⟩。同一个量子比特 q0 可以处于这两种状态中的任意一种。",
    idea: "X 门交换这两个状态。调用 `qc.x(0)` 就是在 q0 上做一次 X。括号里的 0 是量子比特的编号，和它原来处于哪个状态无关。",
    experiment:
      "分别给 |0⟩ 和 |1⟩ 做一次 X 再测量。输入为 |0⟩ 时应当总读到 1，输入为 |1⟩ 时应当总读到 0。",
  },
  check: {
    question: "输入 |1⟩ 时，应该改动门的作用位置吗？",
    answer: "不需要。这里只有编号为 0 的量子比特，换输入只改变它的状态。",
  },
  hints: [
    "若输入为 |0⟩，不做任何操作就一定会读到 0。做一次 X 后，哪种读数的概率变成了 100%？",
    "在电路中加入 `qc.x(0)`。想一想，这同一行代码对 |1⟩ 会产生什么作用？",
  ],
  explanation: [
    "X 把 |0⟩ 变成 |1⟩，所以第一个用例测得 1 的概率为 100%。",
    "第二个用例从 |1⟩ 出发，X 把它变回 |0⟩。门的参数 0 指定作用位置。",
  ],
  en: {
    title: "X gate · Bit flip",
    tags: ["Basis states"],
    goal: "Exchange the readings 0 and 1 with one operation.",
    task: "Take one qubit from |0⟩ to |1⟩. With |1⟩ as input, the same circuit should produce |0⟩.",
    concept: {
      question: "Can a single operation exchange 0 and 1?",
      context:
        "Write |0⟩ for a state that gives a certain 0 on direct measurement and |1⟩ for one that gives a certain 1. The same qubit q0 can be prepared in either state.",
      idea: "The X gate exchanges these two states. The call `qc.x(0)` applies X to q0. The argument 0 identifies the qubit regardless of its initial state.",
      experiment:
        "Apply X once to |0⟩ and once to |1⟩ in separate trials. The first input should always give 1 and the second should always give 0.",
    },
    check: {
      question: "Does an input of |1⟩ change the target qubit?",
      answer:
        "No. There is only one qubit, numbered 0. The second input changes its state.",
    },
    hints: [
      "An untouched |0⟩ always gives 0. After one X, which outcome has probability 100%?",
      "Add `qc.x(0)` to the circuit. What effect will the same line have on |1⟩?",
    ],
    explanation: [
      "X takes |0⟩ to |1⟩. In the first case, measuring 1 has probability 100%.",
      "In the second case, X takes |1⟩ back to |0⟩. The argument 0 identifies the qubit in both cases.",
    ],
  },
  equation: String.raw`\begin{aligned} X\ket0&=\ket1 \\ X\ket1&=\ket0\end{aligned}`,
  solution: "qc.x(0)",
  cases: [state(1, [["x", 0]]), state(1, [["x", 0]], 1)],
} satisfies Problem;
