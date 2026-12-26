import { state, type Problem } from "../model.ts";

export default {
  id: "low-superposition",
  explore: {
    inputs: ["|00⟩", "|10⟩"],
    options: [
      { label: "H(q₀)", ops: [["h", 0]] },
      { label: "H(q₁)", ops: [["h", 1]] },
    ],
    focus: [
      "只看有概率的两行。哪个位置出现了两个不同的数字？",
      "Look at the two possible outcomes. Which digit takes both values?",
    ],
  },
  chapter: "superposition",
  order: 30,
  review: "low-bit",
  level: "简单",
  allowed: ["h"],
  budget: 1,
  title: "哪一位在叠加",
  tags: ["局域操作"],
  goal: "通过可能出现的基态判断 H 的作用位置。",
  task: "让最右位处于 |+⟩，左边保留输入值。对于 |00⟩，只应测得 00 或 01。对于 |10⟩，只应测得 10 或 11。",
  concept: {
    question: "怎样只让一位的读数变得不确定？",
    context:
      "比较 00 和 01，只有右位不同。比较 10 和 11，仍然只有右位不同。左位可以直接沿用输入，右位则要在 0 和 1 之间平分概率。",
    idea: "单比特门只作用在选中的位置。把右位的 |0⟩ 变为 |+⟩，原来的一项就分成两项，左位相同，右位不同。这里的两项振幅都为 +1/√2。",
    experiment:
      "输入 |10⟩ 时，只有 10 和 11 应当可能出现，概率各为 50%。若能读到 00，说明本应保持为 1 的 q1 发生了变化。",
  },
  check: {
    question: "若从 |00⟩ 得到 00 和 10 两种结果，H 放在了哪里？",
    answer: "第 1 位。只有左边的数字发生变化。",
  },
  hints: [
    "比较每对允许输出。找出其中不同的那一位。",
    "右边的编号为 0。把 H 移到第 0 位。",
  ],
  explanation: [
    "H 把输入的最右位从 |0⟩ 变成 |+⟩，左右两个输入都分成两项。",
    "左位在第一个用例固定为 0，在第二个用例固定为 1。每对结果内部各占一半。",
  ],
  en: {
    title: "Which qubit is in superposition?",
    tags: ["Local gates"],
    goal: "Locate H from the possible basis outcomes.",
    task: "Put the right qubit in |+⟩ and keep the left bit fixed. For |00⟩ allow only 00 or 01. For |10⟩ allow only 10 or 11.",
    concept: {
      question: "How do we make just one digit unpredictable?",
      context:
        "Compare 00 with 01. Only the right digit changes. The same holds for 10 and 11. The left digit can pass through while the right one splits its probability evenly.",
      idea: "A one-qubit gate acts only on its selected position. Turning the right |0⟩ into |+⟩ splits one term into two with the same left digit and different right digits. Each amplitude is +1/√2.",
      experiment:
        "With |10⟩ as input, only 10 and 11 should occur, with probability 50% each. A possible 00 means q1 failed to stay at 1.",
    },
    check: {
      question: "Where is H if |00⟩ gives outcomes 00 and 10?",
      answer: "On qubit 1. Only the left digit varies.",
    },
    hints: [
      "Compare the two outcomes in each pair. Locate the digit where they differ.",
      "The right qubit is numbered 0. Move H to wire 0.",
    ],
    explanation: [
      "H takes the right qubit from |0⟩ to |+⟩, splitting each input into two terms.",
      "The left qubit stays at 0 in the first case and 1 in the second. Each pair has two equally likely outcomes.",
    ],
  },
  equation: String.raw`\ket{10}\longmapsto\frac{\ket{10}+\ket{11}}{\sqrt2}`,
  starter: "qc.h(1)",
  solution: "qc.h(0)",
  cases: [state(2, [["h", 0]]), state(2, [["h", 0]], 2)],
} satisfies Problem;
