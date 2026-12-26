import { state, type Problem } from "../model.ts";

export default {
  id: "inverse-pair",
  explore: {
    inputs: ["TH|0⟩", "TH|1⟩", "TH|+⟩"],
    options: [
      {
        label: "H → T†",
        ops: [
          ["h", 0],
          ["tdg", 0],
        ],
      },
      {
        label: "T† → H",
        ops: [
          ["tdg", 0],
          ["h", 0],
        ],
      },
    ],
    focus: [
      "制备顺序是先 H 再 T。撤销两个操作时，哪个顺序能让三种输入都回到制备前的方向？",
      "Preparation applies H, then T. In which order do the inverse gates recover all three original directions?",
    ],
  },
  chapter: "protocols",
  order: 10,
  review: "undo-t",
  level: "简单",
  allowed: ["h", "t", "tdg"],
  budget: 2,
  title: "倒序撤销两道门",
  tags: ["逆电路"],
  goal: "从已知制备过程还原任意原始输入。",
  task: "一条电路先施加 H，再施加 T。用两道门把经过这条电路的状态还原。原始输入可能是 |0⟩、|1⟩ 或 |+⟩。",
  concept: {
    question: "已知制备过程，为什么要从最后一个门开始撤销？",
    context:
      "先做 H 再做 T，当前态直接来自 T 的输出。此时若先做 H，两次 H 中间还隔着一个 T，无法相互抵消。起点未知，靠猜测原态也不能解决问题。",
    idea: "先使用 T 的逆门，回到刚做完 H 的状态。再利用 H 自逆，回到原处。把整条电路倒过来，逐个换成逆门，就能让每一对操作相邻抵消。",
    experiment:
      "输入 TH|1⟩，在两步之间检查是否回到减态。再看 TH|+⟩，最后两个振幅应等大同号。",
  },
  check: {
    question: "如果只把每个门换成它的逆，却沿用原顺序，会出现什么问题？",
    answer:
      "T 与 H 不能任意交换。相位尚未撤销时先执行 H，会让偏移的相位参与干涉。",
  },
  hints: [
    "制备的最后一步是 T，先写出它的逆门。",
    "先使用 T†，再使用自身就是逆门的 H。",
  ],
  explanation: [
    "把制备电路与还原电路连起来，时间顺序为 H、T、T†、H。",
    "中间两个门先抵消，剩下的两个 H 也抵消。任意初始态都会被完整恢复。",
  ],
  en: {
    title: "Reverse a pair of gates",
    tags: ["Inverse circuits"],
    goal: "Recover any original input from a known preparation sequence.",
    task: "A circuit applies H and then T. Use two gates to restore the state it received. The original input may be |0⟩, |1⟩ or |+⟩.",
    concept: {
      question: "Why undo a preparation starting with the last gate?",
      context:
        "After H followed by T, the state comes directly from T. Applying H now would leave a T between the two H gates, preventing cancellation. We also have no single known starting state to prepare again.",
      idea: "Undo T first to recover the state just after H. Then H, its own inverse, takes us back to the start. Reversing the order and inverting each gate brings every pair together for cancellation.",
      experiment:
        "On TH|1⟩, check for minus between your two steps. Then try TH|+⟩ and look for equal final amplitudes with matching signs.",
    },
    check: {
      question:
        "What goes wrong if you invert each gate but keep the original order?",
      answer:
        "T and H cannot be freely exchanged. Applying H before undoing the phase lets the shifted phase participate in interference.",
    },
    hints: [
      "The final preparation step was T. Identify its inverse first.",
      "Apply T† followed by the self-inverse H.",
    ],
    explanation: [
      "Combining preparation and recovery gives H, T, T†, H in time order.",
      "The middle two gates cancel first. The two remaining H gates cancel as well, restoring any input state.",
    ],
  },
  equation: String.raw`(TH)^\dagger=H T^\dagger`,
  starter: "qc.h(0)\nqc.tdg(0)",
  solution: "qc.tdg(0)\nqc.h(0)",
  cases: [
    ...[0, 1].map((b) =>
      state(
        1,
        [
          ["tdg", 0],
          ["h", 0],
        ],
        b,
        [
          ["h", 0],
          ["t", 0],
        ],
        b ? "TH|1⟩" : "TH|0⟩",
      ),
    ),
    state(
      1,
      [
        ["tdg", 0],
        ["h", 0],
      ],
      0,
      [
        ["h", 0],
        ["h", 0],
        ["t", 0],
      ],
      "TH|+⟩",
    ),
  ],
} satisfies Problem;
