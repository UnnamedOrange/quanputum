import { state, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Use RZ to prepare the relative phase of T.",
    check: {
      question: "What if RZ acts before H?",
      answer:
        "RZ gives the initial |0⟩ only a global phase. After H the result is equivalent to |+⟩ with zero relative phase.",
    },
    title: "A π/4 phase state",
    tags: ["T gate", "RZ"],
    task: String.raw`Use H and RZ to prepare $(\ket{0}+e^{i\pi/4}\ket{1})/\sqrt{2}$ from $\ket{0}$ up to global phase.`,
    concept: {
      question:
        "Why may both amplitudes turn when the target starts with a positive real one?",
      context:
        "From |0⟩, first make the two lengths equal. H gives equal positive amplitudes. What remains is a 45° lead for the amplitude of |1⟩ over that of |0⟩. Their absolute directions can move together.",
      idea: "Share that angle between the arrows with RZ. The amplitude for |0⟩ turns back 22.5° and that for |1⟩ advances 22.5°. A common forward turn of 22.5° would align them with the target formula. That common turn is immaterial.",
      experiment:
        "Find the phase of the amplitude for |1⟩ relative to |0⟩. Form the off-diagonal entries of the density matrix by multiplying each amplitude by the conjugate of the other. Which entry has this relative phase?",
    },
    hints: [
      "RZ alone cannot create superposition from a basis state.",
      String.raw`Start with H and increase the phase difference by $\pi/4$.`,
    ],
    explanation: [
      String.raw`$R_z(\pi/4)H\ket{0}$ has phases $-\pi/8$ and $\pi/8$. Factor out $e^{-i\pi/8}$ to recover the target.`,
      "A global phase here can become a relative phase when the gate is controlled.",
    ],
  },
  id: "magic",
  explore: {
    inputs: ["|0⟩"],
    options: [
      { label: "H", ops: [["h", 0]] },
      {
        label: "H → RZ(45°)",
        ops: [
          ["h", 0],
          ["rz", Math.PI / 4, 0],
        ],
      },
      {
        label: "H → RZ(90°)",
        ops: [
          ["h", 0],
          ["rz", Math.PI / 2, 0],
        ],
      },
    ],
    focus: [
      "两个振幅同时转过相同角度时，它们之间的相位差会改变吗？",
      "Does rotating both amplitudes through the same angle change their relative phase?",
    ],
  },
  chapter: "angles",
  order: 40,
  goal: "用 RZ 制备与 T 门相同的相对相位。",
  check: {
    question: "若把 RZ 放在 H 之前，末态是什么？",
    answer: "RZ 只给初始 |0⟩ 加上整体相位，H 之后等价于 |+⟩，相对相位仍为零。",
  },
  review: "turn-z",
  starter: "qc.h(0)",
  title: "π/4 相位态",
  level: "简单",
  tags: ["T 门", "RZ"],
  allowed: ["h", "rz"],
  budget: 2,
  task: String.raw`只用 H、RZ 制备 $(\ket{0}+e^{i\pi/4}\ket{1})/\sqrt{2}$，忽略整体相位。`,
  concept: {
    question: "目标写的是一个正实数和一个斜向振幅，为什么两项都能转？",
    context:
      "从 |0⟩ 出发，先要让两项等长。H 创造两个相等的正振幅。余下的条件是 |1⟩ 的振幅比 |0⟩ 的振幅超前 45°。两支箭头相对水平线的绝对方向可以一起改变。",
    idea: "用 RZ 把这个角度分到两边。|0⟩ 的振幅退 22.5°，|1⟩ 的振幅进 22.5°。把它们一起转回 22.5° 就能对上目标公式，这个共同转角可以忽略。",
    experiment:
      "先求 |1⟩ 振幅相对于 |0⟩ 振幅的相位差，再把每个振幅乘以另一个振幅的复共轭，得到密度矩阵的两个非对角元素。哪一个元素的相位等于这个相位差？",
  },
  hints: [
    "RZ 不能从单个基态产生叠加。",
    String.raw`先用 H，再让相位差增加 $\pi/4$。`,
  ],
  explanation: [
    String.raw`$R_z(\pi/4)H\ket{0}$ 的两项分别带有 $-\pi/8$ 和 $\pi/8$ 相位。提出公共因子 $e^{-i\pi/8}$，余下就是目标。`,
    "同一旋转独立使用时可忽略整体相位，但增加控制位后它可能成为相对相位。",
  ],
  equation: String.raw`\ket{T}=\frac{\ket{0}+e^{i\pi/4}\ket{1}}{\sqrt{2}}`,
  solution: "qc.h(0)\nqc.rz(pi / 4, 0)",
  cases: [
    state(1, [
      ["h", 0],
      ["t", 0],
    ]),
  ],
} satisfies Problem;
