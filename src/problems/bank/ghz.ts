import { state, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Use one correlation rule across different register widths.",
    check: {
      question:
        "Does flipping qubit 3 in a six-qubit GHZ state increase the number of nonzero rows?",
      answer:
        "No. X moves the two terms to 001000 and 110111. That bit now always disagrees with the other five.",
    },
    title: "Scalable GHZ preparation",
    tags: ["GHZ", "Registers"],
    task: String.raw`For n = 3, 4 and 6, prepare $(\ket{0}^{\otimes n}+\ket{1}^{\otimes n})/\sqrt{2}$ from all zeros using the same code.`,
    concept: {
      question:
        "How can we grow from three to six qubits and still have only two outcomes?",
      context:
        "Each new qubit starts at 0. It must stay 0 on the all-zero branch and become 1 on the branch where the existing digits are all 1. The same condition applies to every added wire.",
      idea: "One H creates two branches. Connect each new target to a qubit already in the correlation. Each extra CX extends the labels without creating another branch. The superscript ⊗n denotes the product of n copies of the same one-qubit state.",
      experiment:
        "Count nonzero rows and gates for all three sizes. Every size should give two rows at 50% each. For n qubits this construction uses one H and n−1 controlled flips.",
    },
    hints: [
      "One H creates both branches. Each new wire can join the correlation with one CX.",
      "Use $q_0$ as a common control or propagate the correlation along adjacent wires.",
    ],
    explanation: [
      "H(0) creates two branches. Each CX(0, i) correlates $q_i$ with $q_0$ without changing amplitudes.",
      "This uses one H and n − 1 CX gates. Applying H to every wire would create $2^n$ branches.",
    ],
  },
  id: "ghz",
  explore: {
    inputs: ["|0000⟩"],
    options: [
      {
        label: ["连两位", "Two linked"],
        ops: [
          ["h", 0],
          ["cx", 0, 1],
        ],
      },
      {
        label: ["连三位", "Three linked"],
        ops: [
          ["h", 0],
          ["cx", 0, 1],
          ["cx", 1, 2],
        ],
      },
      {
        label: ["连四位", "Four linked"],
        ops: [
          ["h", 0],
          ["cx", 0, 1],
          ["cx", 1, 2],
          ["cx", 2, 3],
        ],
      },
    ],
    focus: [
      "每接入一位，比较非零行的数量和每行里的 1 的个数。哪一个量保持不变？",
      "As you extend the chain, compare the number of nonzero rows and the number of ones within each row. Which count stays fixed?",
    ],
  },
  chapter: "entanglement",
  order: 80,
  goal: "让同一套关联规则覆盖不同宽度的寄存器。",
  check: {
    question: "把六位 GHZ 态的第 3 位翻转一次，会增加非零行的数量吗？",
    answer:
      "不会。X 只移动原来的两项，变成 001000 和 110111。现在这一位总与其余五位相反。",
  },
  review: "ghz3",
  starter: "qc.h(0)\nqc.cx(0, 1)\nqc.cx(1, 2)",
  title: "可扩展 GHZ 态",
  level: "中等",
  tags: ["GHZ", "寄存器"],
  allowed: ["h", "cx"],
  budget: 6,
  task: String.raw`对 n = 3、4、6，从全零态制备 $(\ket{0}^{\otimes n}+\ket{1}^{\otimes n})/\sqrt{2}$。同一段代码须适用于所有规模。`,
  concept: {
    question: "把三位扩展到六位，怎样始终只保留两种结果？",
    context:
      "每个新增的量子比特初始为 0。在全零分支上它应保持 0，在原有各位都是 1 的分支上它要变成 1。这个要求对新增的每一位都一样。",
    idea: "一次 H 建立两个分支，之后只需让每个新位受已关联的一位控制。每多一位增加一个 CX，分支数不增加。公式中的 ⊗n 表示把 n 个相同的单比特态组合起来。",
    experiment:
      "在三种规模上统计非零行和门数。它们都应只有两行，每行各占 50%。n 位需要一次 H 和 n−1 次受控翻转。",
  },
  hints: [
    "只需一次 H 建立两个分支。接下来每个新位置只需一个 CX 加入已有的关联。",
    "可以让 $q_0$ 控制所有目标，也可以逐个向相邻位传播关联。",
  ],
  explanation: [
    "H(0) 先建立两个分支。每一次 CX(0, i) 都将 $q_0$ 与 $q_i$ 关联，且不改变原有振幅。",
    "总共用 1 个 H 和 n − 1 个 CX。若每个比特都放 H，会出现 $2^n$ 个分支。",
  ],
  equation: String.raw`\ket{\mathrm{GHZ}_n}=\frac{\ket{0}^{\otimes n}+\ket{1}^{\otimes n}}{\sqrt{2}}`,
  solution: "qc.h(0)\nfor i in range(1, n):\n    qc.cx(0, i)",
  cases: [3, 4, 6].map((n) =>
    state(n, [
      ["h", 0],
      ...Array.from({ length: n - 1 }, (_, i) => ["cx", i, i + 1] as const),
    ]),
  ),
} satisfies Problem;
