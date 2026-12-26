import { state, type Problem } from "../model.ts";

export default {
  id: "minus",
  explore: {
    inputs: ["|0⟩"],
    options: [
      {
        label: "Z → H",
        ops: [
          ["z", 0],
          ["h", 0],
        ],
      },
      {
        label: "H → Z",
        ops: [
          ["h", 0],
          ["z", 0],
        ],
      },
    ],
    focus: [
      "比较赤道上的两个终点。Z 作用时，如果 |1⟩ 的振幅还是 0，负号能留下什么区别？",
      "Compare the endpoints on the equator. Can Z leave a sign difference if the amplitude for |1⟩ is still zero?",
    ],
  },
  chapter: "interference",
  order: 20,
  review: "phase-flip",
  level: "简单",
  allowed: ["h", "z"],
  budget: 2,
  title: "先叠加，再变号",
  tags: ["门序", "相位"],
  goal: "解释为什么交换 H 与 Z 的先后顺序会改变输出态。",
  task: "从 |0⟩ 制备 |−⟩。初始电路的测量概率已经各占一半，请找出振幅符号出错的原因。",
  concept: {
    question: "明明已经各占一半，为什么还没有得到减态？",
    context:
      "加态和减态的两个概率都相等，区别在于 |1⟩ 的振幅一正一负。初始电路先对 |0⟩ 做 Z。此时 |1⟩ 的振幅是 0，换个符号仍然是 0。",
    idea: "要改变某一项的符号，先得让那一项出现。用 H 产生两个非零振幅，再让 Z 改变 |1⟩ 的振幅符号。这两个门作用在同一位上，交换顺序会改变结果。",
    experiment:
      "比较两种门序下 |1⟩ 的振幅。两种情况下读到 1 的概率都是 50%，但只有振幅为负的那种顺序制备了 |−⟩。",
  },
  check: {
    question: "先在 |0⟩ 上连续做十次 Z，再做一次 H，会产生 |−⟩ 吗？",
    answer: "不会。每次 Z 都保持 |0⟩，最后的 H 产生 |+⟩。",
  },
  hints: [
    "单步观察初始电路。执行第一个门时，|1⟩ 的振幅是多少？",
    "让 H 先产生两个非零分量，然后用 Z。",
  ],
  explanation: [
    "H 把 |0⟩ 送到 |+⟩，此时两个分量都是正的。",
    "接着 Z 把 |1⟩ 的振幅乘以 −1，得到 |−⟩。门的顺序改变了相对相位，测量概率却没变。",
  ],
  en: {
    title: "Superpose before changing sign",
    tags: ["Gate order", "Phase"],
    goal: "Explain why swapping the order of H and Z changes the output state.",
    task: "Prepare |−⟩ from |0⟩. The starter already gives two equal probabilities. Find the cause of its incorrect amplitude sign.",
    concept: {
      question: "Why can a perfect 50–50 split still miss the minus state?",
      context:
        "Plus and minus share the same two probabilities. Their amplitudes for |1⟩ have opposite signs. The starter circuit applies Z to |0⟩ first. At that point the |1⟩ amplitude is zero, so negating it changes nothing.",
      idea: "A term needs to be present before its sign can change. H creates two nonzero amplitudes, then Z can negate the amplitude for |1⟩. These gates act on the same qubit and their order matters.",
      experiment:
        "Compare the amplitudes for |1⟩ in the two orders. Its probability stays at 50%, but only a negative amplitude here gives the target |−⟩.",
    },
    check: {
      question: "Will ten Z gates on |0⟩ followed by one H produce |−⟩?",
      answer: "No. Each Z preserves |0⟩ and the final H produces |+⟩.",
    },
    hints: [
      "Step through the starter. What is the amplitude of |1⟩ when the first gate acts?",
      "Let H create two nonzero components before applying Z.",
    ],
    explanation: [
      "H takes |0⟩ to |+⟩. Both amplitudes are now positive.",
      "Z then multiplies only the amplitude for |1⟩ by −1 to give |−⟩. Reordering the gates changes the relative phase while leaving measurement probabilities intact.",
    ],
  },
  equation: String.raw`\ket{-}=\frac{\ket0-\ket1}{\sqrt2}`,
  starter: "qc.z(0)\nqc.h(0)",
  solution: "qc.h(0)\nqc.z(0)",
  cases: [
    state(1, [
      ["x", 0],
      ["h", 0],
    ]),
  ],
} satisfies Problem;
