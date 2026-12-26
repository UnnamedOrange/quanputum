import { state, type Problem } from "../model.ts";

export default {
  id: "swap-branch",
  explore: {
    inputs: ["|010⟩", "|100⟩", "|110⟩"],
    options: [
      { label: "H(q₀)", ops: [["h", 0]] },
      {
        label: "H → CSWAP",
        ops: [
          ["h", 0],
          ["cswap", 0, 1, 2],
        ],
      },
    ],
    focus: [
      "比较最右位不同的两行。换成 110 后，为什么看不出发生了交换？",
      "Compare rows with opposite rightmost digits. Why is a swap invisible for input 110?",
    ],
  },
  chapter: "three-wires",
  order: 40,
  review: "controlled-swap",
  level: "简单",
  allowed: ["h", "cswap"],
  budget: 2,
  title: "在叠加中交换",
  tags: ["条件路由", "纠缠"],
  goal: "让一次受控交换同时保留原排列和交换后的排列。",
  task: "第 0 位初始为 0。让这个控制位等幅叠加，在它为 1 的分支交换另外两位。两个分支同相，数据的初始值随用例变化。",
  concept: {
    question: "控制位处于叠加时，交换和不交换能同时保留吗？",
    context:
      "如果先测量控制位，就只剩一种去向。要保留两种可能，可以直接让受控门作用在叠加态上，分别跟踪控制为 0 和 1 的两项。",
    idea: "先让最右位进入加态。CSWAP 在一项中保留数据次序，在另一项中交换次序。两路数据不同时，看到数据的排列就能推断控制位的读数，两者形成关联。",
    experiment:
      "输入 |010⟩ 时，只有 010 和 101 应当有非零振幅。输入 |110⟩ 时，两位数据相同。检验两个分支中的数据是否都保持为 11。",
  },
  check: {
    question: "对输入 |110⟩，控制位最后是否与数据纠缠？",
    answer:
      "没有。两位都是 1，交换前后数据相同，两条分支能提出共同的数据态 |11⟩。",
  },
  hints: [
    "对 |010⟩，H 产生 |010⟩ 与 |011⟩。保留 |010⟩，只交换 |011⟩ 左边的两位。",
    "在 H 后追加一个由第 0 位控制的 CSWAP。",
  ],
  explanation: [
    "控制为 0 的分支保留原排列，控制为 1 的分支交换数据。对于 |010⟩，两项分别成为 |010⟩、|101⟩。",
    "输入 |100⟩ 时对应两项为 |100⟩、|011⟩。同一套控制电路适用于两种数据排列。",
  ],
  en: {
    title: "Exchange inside a superposition",
    tags: ["Routing", "Entanglement"],
    goal: "Keep both the original order and the exchanged order in a coherent state.",
    task: "Qubit 0 starts at 0. Put it in an equal superposition and exchange the other two bits in its 1 branch. Keep the branches in phase for each data input.",
    concept: {
      question: "Can we keep both a swap and a pass-through in superposition?",
      context:
        "Measuring the control first would leave just one route. To preserve both, apply the controlled gate directly to the superposition and follow the terms with control 0 and control 1 separately.",
      idea: "Prepare plus on the right. CSWAP leaves the data order intact in one term and exchanges it in the other. When the two data values differ, their order reveals the control reading. The data and control become correlated.",
      experiment:
        "For input |010⟩, only 010 and 101 should have nonzero amplitudes. For input |110⟩ the two data bits are equal. Check that the data stay 11 on both branches.",
    },
    check: {
      question: "Is the control entangled with the data at the end for |110⟩?",
      answer:
        "No. Both data bits are 1, so exchanging them changes nothing. The data state |11⟩ factors out of both branches.",
    },
    hints: [
      "For |010⟩, H gives |010⟩ and |011⟩. Keep |010⟩ unchanged and swap the two leftmost bits of |011⟩.",
      "Follow H with a CSWAP controlled by qubit 0.",
    ],
    explanation: [
      "The control-0 branch retains the original order. The control-1 branch exchanges the data. For |010⟩ the terms become |010⟩ and |101⟩.",
      "Input |100⟩ gives terms |100⟩ and |011⟩. The same control circuit works for either arrangement.",
    ],
  },
  equation: String.raw`\ket{010}\longmapsto\frac{\ket{010}+\ket{101}}{\sqrt2}`,
  starter: "qc.h(0)",
  solution: "qc.h(0)\nqc.cswap(0, 1, 2)",
  cases: [2, 4, 6].map((b) =>
    state(
      3,
      [
        ["h", 0],
        ["cswap", 0, 1, 2],
      ],
      b,
    ),
  ),
} satisfies Problem;
