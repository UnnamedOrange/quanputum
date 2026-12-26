import { state, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Combine opposite bits and a negative relative sign into an antisymmetric state.",
    check: {
      question:
        "If swapping leaves the vector unchanged and only 01 and 10 are present, what must their amplitudes satisfy?",
      answer:
        "The amplitudes must be equal. Exchanging them then leaves each entry unchanged, giving symmetric Ψ⁺ up to an overall phase.",
    },
    title: "The singlet state",
    tags: ["Bell states", "Phase"],
    task: String.raw`Prepare $\ket{\Psi^-}=(\ket{01}-\ket{10})/\sqrt{2}$ from $\ket{00}$ up to global phase.`,
    concept: {
      question:
        "Which two-qubit state changes sign when the wires are exchanged?",
      context:
        "A swap leaves 00 and 11 in place. For the entire vector to change sign, both of those amplitudes must vanish. Rows 01 and 10 trade places, so their amplitudes must be equal and opposite. This property is called antisymmetry.",
      idea: "The two squared magnitudes must sum to 1, so each magnitude is 1/√2. Start with a Bell pair for the equal weights, use a flip to populate 01 and 10, then negate one term.",
      experiment:
        "Compare 01 and 10 before and after your change. The probabilities stay fixed while one sign reverses. Exchange the two rows on paper and check that the entire vector gains a factor of −1.",
    },
    hints: [
      String.raw`Start with $\ket{\Phi^+}$. A single bit flip changes even parity to odd parity.`,
      String.raw`Apply Z on $q_1$ to give $\ket{10}$ a minus sign.`,
    ],
    explanation: [
      String.raw`After $\ket{\Phi^+}$, X(0) maps $\ket{00}$ to $\ket{01}$ and $\ket{11}$ to $\ket{10}$. Z(1) affects only the latter.`,
      "Using Z(0) instead negates the entire target vector. The fidelity is still 1.",
    ],
  },
  id: "singlet",
  explore: {
    inputs: ["|00⟩"],
    options: [
      {
        label: "Φ⁺",
        ops: [
          ["h", 0],
          ["cx", 0, 1],
        ],
      },
      {
        label: "Ψ⁺",
        ops: [
          ["h", 0],
          ["cx", 0, 1],
          ["x", 0],
        ],
      },
      {
        label: "Ψ⁻",
        ops: [
          ["h", 0],
          ["cx", 0, 1],
          ["x", 0],
          ["z", 1],
        ],
      },
    ],
    focus: [
      "比较 01 和 10 的振幅。若把这两行互换，哪一个态的所有非零振幅会一起变号？",
      "Compare the amplitudes of 01 and 10. If you exchange these rows, which state reverses the sign of every nonzero amplitude?",
    ],
  },
  chapter: "protocols",
  order: 20,
  goal: "把反关联与负的相对符号组合成反对称态。",
  check: {
    question:
      "如果交换后保留原来的向量，且仍只有 01 和 10 两行非零，它们的振幅必须有什么关系？",
    answer:
      "两行的振幅必须相同。交换它们后向量逐项不变，得到的是对称的 Ψ⁺，允许一个共同的整体相位。",
  },
  review: "bell-odd",
  starter: "qc.h(0)\nqc.cx(0, 1)\nqc.x(0)",
  title: "反对称 Bell 态",
  level: "中等",
  tags: ["Bell 态", "相位"],
  allowed: ["x", "z", "h", "cx"],
  budget: 4,
  task: String.raw`从 $\ket{00}$ 制备 $\ket{\Psi^-}=(\ket{01}-\ket{10})/\sqrt{2}$。允许整体相位不同。`,
  concept: {
    question: "哪种两位态交换位置后，所有振幅都会变号？",
    context:
      "交换不会移动 00 和 11，所以要让整个向量取反，这两行只能是零。剩下的 01 和 10 互换位置，振幅就必须等大反号。这种交换后取负的性质叫反对称。",
    idea: "两个非零振幅的平方和是 1，因此大小都为 1/√2。先用 Bell 态准备两个等大分量，再用翻转选中 01、10，最后给其中一项加负号。",
    experiment:
      "在初始电路和最终电路中对比 01、10。两个概率不变，只有一项改了符号。把两行在纸上互换，结果应是原来整体乘 −1。",
  },
  hints: [
    String.raw`从 $\ket{\Phi^+}$ 出发，翻转其中一位会将偶校验改成奇校验。`,
    String.raw`要给 $\ket{10}$ 增加负号，在 $q_1$ 上作用 Z。`,
  ],
  explanation: [
    String.raw`建立 $\ket{\Phi^+}$ 后，X(0) 使 $\ket{00}$ 变成 $\ket{01}$、$\ket{11}$ 变成 $\ket{10}$。Z(1) 仅影响后者。`,
    "若改用 Z(0)，两个符号同时与目标相反，保真度仍为 1。",
  ],
  equation: String.raw`\ket{\Psi^-}=\frac{\ket{01}-\ket{10}}{\sqrt{2}}`,
  solution: "qc.h(0)\nqc.cx(0, 1)\nqc.x(0)\nqc.z(1)",
  cases: [
    state(2, [
      ["x", 1],
      ["x", 0],
      ["h", 0],
      ["cx", 0, 1],
    ]),
  ],
} satisfies Problem;
