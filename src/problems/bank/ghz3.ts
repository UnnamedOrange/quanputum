import { state, type Problem } from "../model.ts";

export default {
  id: "ghz3",
  explore: {
    inputs: ["|000⟩"],
    options: [
      {
        label: ["两位关联", "Two linked"],
        ops: [
          ["h", 0],
          ["cx", 0, 1],
        ],
      },
      {
        label: ["第三位做 H", "H on q₂"],
        ops: [
          ["h", 0],
          ["cx", 0, 1],
          ["h", 2],
        ],
      },
      {
        label: ["第三位做目标", "Target q₂"],
        ops: [
          ["h", 0],
          ["cx", 0, 1],
          ["cx", 1, 2],
        ],
      },
    ],
    focus: [
      "比较最后两种电路。让第三位独立取值会多出哪些行？",
      "Compare the final two circuits. Which extra rows appear if the third qubit varies independently?",
    ],
  },
  chapter: "entanglement",
  order: 70,
  review: "fanout",
  level: "简单",
  allowed: ["h", "cx"],
  budget: 3,
  title: "三位 GHZ 态",
  tags: ["GHZ", "多体纠缠"],
  goal: "把一对量子比特的关联扩展到第三位。",
  task: "从 |000⟩ 出发，制备等幅同相的 |000⟩ 和 |111⟩ 叠加态。初始电路已经使右边两位纠缠。",
  concept: {
    question: "有了两位的关联，怎样让第三位也跟着变化？",
    context:
      "初始电路给出 000 和 011。只有 011 的左位需要翻转。若对左位直接施加 H，每一项又会分成两项，反而产生混合的读数。",
    idea: "已有的两位都能区分这两项。取其中一位作为控制，让新位只在全 1 的那一支翻转。这样三位共用同一对分支，得到三位 GHZ 态。",
    experiment:
      "比较最后一次 CX 前后的振幅。000 的振幅应保持不变，011 的振幅应全部转移到 111，大小和相位都不变。",
  },
  check: {
    question: "给最左位加 H，能把它加入原有的关联吗？",
    answer:
      "不能。H 会额外分出两个独立选择，出现 |100⟩ 和 |011⟩ 两个不需要的结果。",
  },
  hints: [
    "初始电路产生 |000⟩ 和 |011⟩。只需翻转 |011⟩ 的左位。",
    "选择已经关联的第 0 或第 1 位作控制，用一个 CX 翻转第 2 位。",
  ],
  explanation: [
    "前两个门建立右侧的 Bell 态。第 1 位为 0 时所有位都保持 0，为 1 时左边也被翻到 1。",
    "这个过程只保留两个分支。它建立了三位之间的纠缠，没有生成三个独立的 |+⟩。",
  ],
  en: {
    title: "A three-qubit GHZ state",
    tags: ["GHZ", "Multipartite entanglement"],
    goal: "Extend a pair’s correlation to a third qubit.",
    task: "From |000⟩, prepare an equal in-phase superposition of |000⟩ and |111⟩. The starter already entangles the right two qubits.",
    concept: {
      question: "How can a third qubit join an existing correlation?",
      context:
        "The starter produces 000 and 011. The left digit should flip only for 011. An independent H on the left would split each term again and introduce mixed readings.",
      idea: "Either of the correlated bits already distinguishes the two terms. Use one as a control so the new qubit flips only on the branch where the pair is 11. All three now share the same two branches, the three-qubit GHZ state.",
      experiment:
        "Compare the amplitudes before and after the final CX. The amplitude of 000 should stay fixed and the amplitude of 011 should transfer to 111 with its magnitude and phase intact.",
    },
    check: {
      question: "Would H on the left wire add it to the existing correlation?",
      answer:
        "No. H creates an independent choice, introducing unwanted outcomes |100⟩ and |011⟩.",
    },
    hints: [
      "The starter gives |000⟩ and |011⟩. Only |011⟩ needs a flip on the left.",
      "Use either correlated qubit 0 or 1 as the control of a CX targeting qubit 2.",
    ],
    explanation: [
      "The first two gates create a Bell pair on the right. If qubit 1 is 0 all bits stay zero. If it is 1 the left bit also flips to 1.",
      "The circuit retains only two branches. The result is entanglement across three qubits, distinct from three independent |+⟩ states.",
    ],
  },
  equation: String.raw`\ket{\mathrm{GHZ}_3}=\frac{\ket{000}+\ket{111}}{\sqrt2}`,
  starter: "qc.h(0)\nqc.cx(0, 1)",
  solution: "qc.h(0)\nqc.cx(0, 1)\nqc.cx(1, 2)",
  cases: [
    state(3, [
      ["h", 0],
      ["cx", 0, 1],
      ["cx", 0, 2],
    ]),
  ],
} satisfies Problem;
