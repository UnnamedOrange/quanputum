import { state, type Problem } from "../model.ts";

export default {
  id: "two-ones",
  explore: {
    inputs: ["|00⟩", "|01⟩", "|10⟩", "|11⟩"],
    options: [
      { label: "X(q₀)", ops: [["x", 0]] },
      {
        label: "q₀ → q₁",
        ops: [
          ["x", 0],
          ["x", 1],
        ],
      },
      {
        label: "q₁ → q₀",
        ops: [
          ["x", 1],
          ["x", 0],
        ],
      },
    ],
    focus: [
      "先翻转 q0 再翻转 q1，与先翻转 q1 再翻转 q0，对每种输入都产生相同的结果吗？",
      "Does flipping q0 and then q1 give the same result for every input as flipping q1 and then q0?",
    ],
  },
  chapter: "registers",
  order: 20,
  review: "low-bit",
  level: "简单",
  allowed: ["x"],
  budget: 2,
  title: "同时翻转两位",
  tags: ["独立操作"],
  goal: "区分两次作用于同一位和分别作用于两位。",
  task: "翻转寄存器的每一位。|00⟩ 和 |11⟩ 应当互换，|01⟩ 和 |10⟩ 也要互换。",
  concept: {
    question: "要翻转两位，先翻哪一位有关系吗？",
    context:
      "一个 X 只改变它所在的那一位。若连续两次选中同一位，第二次会撤销第一次，另一位始终没有变。",
    idea: "让两个 X 各管一个位置。右边的翻转不依赖左边的值，左边也一样。在互不重叠的量子比特上操作，调换先后顺序可能改变中间态，最终结果仍然相同。",
    experiment:
      "用 |00⟩ 分别试两种顺序。第一步可能是 |01⟩ 或 |10⟩，第二步应当都到 |11⟩。",
  },
  check: {
    question: "对 |01⟩ 先翻左位，再翻右位，经过的两行分别是什么？",
    answer: "先变成 |11⟩，再变成 |10⟩。换个顺序会先经过 |00⟩，终点相同。",
  },
  hints: [
    "先看 |01⟩。右边的 1 要翻为 0，左边的 0 也要翻为 1。",
    "保留已有的 `qc.x(0)`，再在另一条线上加一个 X。",
  ],
  explanation: [
    "从 |00⟩ 出发，先翻右边得到 |01⟩，再翻左边得到 |11⟩。",
    "若改成先翻左边，中间状态为 |10⟩，最后仍得到 |11⟩。另外三个输入也满足同样的交换关系。",
  ],
  en: {
    title: "Flip both bits",
    tags: ["Independent gates"],
    goal: "Contrast two flips on one wire with one flip on each wire.",
    task: "Flip every bit in the register. Exchange |00⟩ with |11⟩ and |01⟩ with |10⟩.",
    concept: {
      question: "Does it matter which bit we flip first?",
      context:
        "One X changes just its own qubit. Apply both gates to the same wire and the second undoes the first, leaving the other wire untouched.",
      idea: "Give each wire one flip. The right flip needs no information about the left bit, and vice versa. Operations on disjoint qubits can be reordered without affecting the final state, even when their intermediate states differ.",
      experiment:
        "Try both orders on |00⟩. After one step you may see |01⟩ or |10⟩. Both paths should end at |11⟩.",
    },
    check: {
      question:
        "Starting from |01⟩, which rows do we visit if we flip the left bit first and then the right?",
      answer:
        "We visit |11⟩ and then |10⟩. The other order goes through |00⟩ and ends at the same place.",
    },
    hints: [
      "Start with |01⟩. The right 1 must become 0 and the left 0 must become 1.",
      "Keep `qc.x(0)` and add an X on the other wire.",
    ],
    explanation: [
      "From |00⟩, flipping the right bit gives |01⟩. Flipping the left one next gives |11⟩.",
      "Reversing the order passes through |10⟩ and still ends at |11⟩. The same reasoning works for the other three inputs.",
    ],
  },
  equation: String.raw`\ket{00}\leftrightarrow\ket{11},\quad\ket{01}\leftrightarrow\ket{10}`,
  starter: "qc.x(0)",
  solution: "qc.x(0)\nqc.x(1)",
  cases: [0, 1, 2, 3].map((basis) =>
    state(
      2,
      [
        ["x", 0],
        ["x", 1],
      ],
      basis,
    ),
  ),
} satisfies Problem;
