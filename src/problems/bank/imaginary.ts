import { state, type Problem } from "../model.ts";

export default {
  id: "imaginary",
  explore: {
    inputs: ["|0⟩"],
    options: [
      { label: "H", ops: [["h", 0]] },
      {
        label: "H → S",
        ops: [
          ["h", 0],
          ["s", 0],
        ],
      },
      {
        label: "S → H",
        ops: [
          ["s", 0],
          ["h", 0],
        ],
      },
    ],
    focus: [
      "比较先做 H 和先做 S 的结果。哪种顺序让两个读数各占一半，且 |1⟩ 的振幅指向正虚轴？",
      "Compare the two orders of H and S. Which one gives equal probabilities and a positive imaginary amplitude for |1⟩?",
    ],
  },
  chapter: "complex",
  order: 20,
  review: "phase-s",
  level: "简单",
  allowed: ["h", "s", "z"],
  budget: 2,
  title: "制备正虚相位态",
  tags: ["态制备"],
  goal: "从零态分两步设置振幅大小和方向。",
  task: "从 |0⟩ 制备 |+i⟩。两个读数的概率应当相等，|1⟩ 的振幅相对 |0⟩ 的振幅逆时针转过四分之一圈。",
  concept: {
    question: "能把概率和相位分开设置吗？",
    context:
      "目标态 |+i⟩ 有两个要求。测得 0 和 1 的机会相等，|1⟩ 的振幅还要比 |0⟩ 的振幅逆时针多转四分之一圈。用弧度量角，一整圈是 2π，四分之一圈就是 π/2。",
    idea: "H 从 |0⟩ 产生两个等长、同向的振幅。接着用 S 转动 |1⟩ 的振幅。如果一开始就用 S，|1⟩ 的振幅还是 0，乘以 i 后仍是 0。",
    experiment:
      "对 |0⟩ 做 H，再做 S。比较 S 前后两种读数的概率，验证 S 将 |1⟩ 的振幅乘以 i，同时保持两个概率不变。",
  },
  check: {
    question: "若把 S 换成 Z，|1⟩ 的振幅指向哪个方向？",
    answer: "向左。Z 使它转过 π，目标只需要 π/2。",
  },
  hints: [
    "初始的 H 已把两个概率都变为一半。接下来要保持振幅大小。",
    "在 H 后接一个 S，让 |1⟩ 的振幅乘以 i。",
  ],
  explanation: [
    "H 把 |0⟩ 送到 |+⟩。此时两个振幅都在正实轴上。",
    "S 把 |1⟩ 的振幅转到正虚轴，形成 |+i⟩。若顺序颠倒，S 作用时这个振幅还是 0。",
  ],
  en: {
    title: "Prepare the positive imaginary state",
    tags: ["State preparation"],
    goal: "Set amplitude magnitudes and directions in two steps from zero.",
    task: "Prepare |+i⟩ from |0⟩. The outcomes must be equally likely and the amplitude for |1⟩ should lead that for |0⟩ by a quarter turn.",
    concept: {
      question: "Can we set probabilities and phase separately?",
      context:
        "The target |+i⟩ has two requirements. The outcomes must be equally likely, and the amplitude for |1⟩ must point a quarter turn counterclockwise from that for |0⟩. In radians a full turn is 2π, so a quarter turn is π/2.",
      idea: "Set the lengths first. H on |0⟩ creates two arrows of equal length pointing the same way. S then rotates only the amplitude for |1⟩. Turning it at the very start would do nothing because it has length zero.",
      experiment:
        "Apply H and then S to |0⟩. Compare the probabilities before and after S. Verify that S multiplies the amplitude for |1⟩ by i while preserving both probabilities.",
    },
    check: {
      question:
        "Where would the amplitude for |1⟩ point if you used Z instead of S?",
      answer: "Left. Z rotates it by π. The target requires π/2.",
    },
    hints: [
      "The starter H already makes both probabilities one half. The next operation should preserve the magnitudes.",
      "Follow H with S to multiply the amplitude for |1⟩ by i.",
    ],
    explanation: [
      "H takes |0⟩ to |+⟩. Both amplitudes now lie on the positive real axis.",
      "S rotates the amplitude for |1⟩ to the positive imaginary axis to give |+i⟩. In the opposite order S would act while that amplitude is zero.",
    ],
  },
  equation: String.raw`\ket{+i}=\frac{\ket{0}+i\ket{1}}{\sqrt{2}}`,
  starter: "qc.h(0)",
  solution: "qc.h(0)\nqc.s(0)",
  cases: [
    state(1, [
      ["h", 0],
      ["s", 0],
    ]),
  ],
} satisfies Problem;
