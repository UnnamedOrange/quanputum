import { state, type Problem } from "../model.ts";

export default {
  id: "move-superposition",
  explore: {
    inputs: ["|0+⟩", "|1+⟩"],
    options: [
      {
        label: ["两端翻转", "Flip both"],
        ops: [
          ["x", 0],
          ["x", 1],
        ],
      },
      { label: "SWAP", ops: [["swap", 0, 1]] },
    ],
    focus: [
      "两行中发生变化的那一位就是读数不确定的位置。怎样把它移到左边？",
      "Find the uncertain digit by comparing the two possible outcomes. Which action moves it to the left?",
    ],
  },
  chapter: "superposition",
  order: 60,
  review: "mirror-ends",
  level: "简单",
  allowed: ["swap", "x"],
  budget: 1,
  title: "交换叠加态",
  tags: ["线性", "交换"],
  goal: "跟踪 SWAP 对每个叠加分量的作用。",
  task: "右边是 |+⟩，左边是 |0⟩ 或 |1⟩。把 |+⟩ 送到左边，让右边保留原来的左位状态。",
  concept: {
    question: "交换时，一位还没有确定读数怎么办？",
    context:
      "右位处于 |+⟩，如果先测量再搬运，只会保留这次读到的 0 或 1。要搬走整个叠加态，两项的振幅及其相对符号都得保留。",
    idea: "把 |0+⟩ 展开成 |00⟩ 和 |01⟩ 两项。分别对它们做 SWAP，再带上原来的振幅相加，就得到完整的输出。这条逐项计算再相加的规则叫线性。",
    experiment:
      "从 |1+⟩ 出发，交换前读到 10 或 11，交换后应读到 01 或 11。两项的振幅都应保持为正。",
  },
  check: {
    question: "把 |−⟩ 放在右边，左边是 |0⟩。交换后，负号跟到了哪一行？",
    answer:
      "初态是 00 和 01 两项，01 的振幅为负。交换把 01 搬到 10，负号也跟到 10。",
  },
  hints: [
    "把 |0+⟩ 展开成等幅的 |00⟩ 与 |01⟩。目标项是 |00⟩ 与 |10⟩。",
    "交换第 0 位与第 1 位，检查固定值是否也一起换到了右边。",
  ],
  explanation: [
    "SWAP 在第一个用例中保留 |00⟩，把 |01⟩ 送往 |10⟩。两个振幅不变，输出为 |+0⟩。",
    "第二个用例中 |10⟩ 变为 |01⟩，|11⟩ 保持不变。交换操作搬移了完整的叠加态。",
  ],
  en: {
    title: "Move a superposition",
    tags: ["Linearity", "Exchange"],
    goal: "Track how SWAP acts on each term of a superposition.",
    task: "The right qubit is in |+⟩ and the left one is in |0⟩ or |1⟩. Move |+⟩ to the left and preserve the former left state on the right.",
    concept: {
      question: "How can we swap a qubit that has no definite reading?",
      context:
        "Measuring the right-hand |+⟩ before moving it would keep only the 0 or 1 just observed. Moving the entire superposition requires preserving both amplitudes and their relative sign.",
      idea: "Expand |0+⟩ into its |00⟩ and |01⟩ terms. Swap the digits of each term, then add the results with their original amplitudes. This rule for acting term by term and adding is called linearity.",
      experiment:
        "Start from |1+⟩. Before the swap the possible readings are 10 and 11. Afterwards they should be 01 and 11, with both amplitudes still positive.",
    },
    check: {
      question:
        "Put |−⟩ on the right and |0⟩ on the left. Which row carries the negative sign after the swap?",
      answer:
        "The initial rows are 00 and 01 with a negative amplitude on 01. The swap moves 01 to 10 and takes its sign along.",
    },
    hints: [
      "Expand |0+⟩ into equally weighted terms |00⟩ and |01⟩. The target terms are |00⟩ and |10⟩.",
      "Exchange qubits 0 and 1. Check that the fixed value moves to the right as well.",
    ],
    explanation: [
      "In the first case SWAP keeps |00⟩ and sends |01⟩ to |10⟩. Both amplitudes are preserved, giving |+0⟩.",
      "In the second case |10⟩ becomes |01⟩ while |11⟩ stays put. The entire superposition moves.",
    ],
  },
  equation: String.raw`\begin{aligned}\ket{0+}&\to\ket{+0}\\\ket{1+}&\to\ket{+1}\end{aligned}`,
  solution: "qc.swap(0, 1)",
  cases: [
    state(2, [["swap", 0, 1]], 0, [["h", 0]], "|0+⟩"),
    state(2, [["swap", 0, 1]], 2, [["h", 0]], "|1+⟩"),
  ],
} satisfies Problem;
