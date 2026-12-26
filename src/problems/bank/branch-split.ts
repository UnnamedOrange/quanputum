import { state, type Problem } from "../model.ts";

export default {
  id: "branch-split",
  explore: {
    inputs: ["|00⟩"],
    options: [
      { label: "H(q₀)", ops: [["h", 0]] },
      {
        label: "H → H",
        ops: [
          ["h", 0],
          ["h", 1],
        ],
      },
      {
        label: "H → CH",
        ops: [
          ["h", 0],
          ["ch", 0, 1],
        ],
      },
    ],
    focus: [
      "第二个 H 加上控制后，哪个分支保留了全部 50%，哪一个被平分？",
      "When the second H gains a control, which branch retains all of its 50% and which one splits?",
    ],
  },
  chapter: "branches",
  order: 50,
  review: "conditional-h",
  level: "简单",
  allowed: ["h", "ch"],
  budget: 2,
  title: "只分开一个分支",
  tags: ["条件概率"],
  goal: "用两级分支制备概率为一半、四分之一、四分之一的三个结果。",
  task: "从 |00⟩ 出发，让 00 的概率为 1/2，01 和 11 的概率各为 1/4，10 不出现。三个非零振幅同相。",
  concept: {
    question: "只有平分操作，怎样得到一大两小三个结果？",
    context:
      "先从目标往回算。01 和 11 各占 1/4，合起来正好占 1/2。它们都以 1 结尾。另一个结果 00 独占剩下的一半。",
    idea: "先让右位把概率平分给 00 和 01。第二次平分只应作用在 01 这一项。用右位控制左位的 H，00 就会保持原样，01 则分成两个更小的分量。",
    experiment:
      "验证读到 10 的概率为零，再比较读到 01 和 11 的概率之和与读到 00 的概率。",
  },
  check: {
    question: "为什么 10 不应该出现？",
    answer: "右位为 0 时不触发 CH，左位会保持初始值 0，因此只能得到 00。",
  },
  hints: [
    "把三个目标按右位分组。右位为 0 的总概率和右位为 1 的总概率都是 1/2。",
    "保留右位上的 H，把另一个 H 改为由右位控制的 CH。",
  ],
  explanation: [
    "H 先产生等幅的 |00⟩ 和 |01⟩。CH 保持 |00⟩ 的振幅为 1/√2。",
    "CH 把 |01⟩ 分成 |01⟩ 和 |11⟩，振幅都为 1/2。三个模长平方相加等于 1。",
  ],
  en: {
    title: "Split just one branch",
    tags: ["Conditional probability"],
    goal: "Build three outcomes with probabilities one half, one quarter and one quarter.",
    task: "From |00⟩, give 00 probability 1/2 and both 01 and 11 probability 1/4. Exclude 10. Use matching phases.",
    concept: {
      question: "How do equal splits produce one large and two small outcomes?",
      context:
        "Work backward. Rows 01 and 11 each need 1/4, adding to 1/2. Both end in 1. The remaining outcome, 00, takes the other half on its own.",
      idea: "Split the probability between 00 and 01 on the right first. Only the 01 term needs a second split. Let the right digit control H on the left so 00 stays intact and 01 divides into two smaller terms.",
      experiment:
        "Verify that 10 is impossible. Compare the sum of the probabilities of 01 and 11 with the probability of 00.",
    },
    check: {
      question: "Why must 10 be absent?",
      answer:
        "When the right bit is 0, CH stays inactive. The left bit keeps its initial 0, so only 00 can occur in that branch.",
    },
    hints: [
      "Group the target outcomes by right bit. Each group has total probability 1/2.",
      "Keep H on the right. Change the other H into a CH controlled by the right bit.",
    ],
    explanation: [
      "H first creates equally weighted |00⟩ and |01⟩. CH keeps the amplitude for |00⟩ at 1/√2.",
      "CH splits |01⟩ into |01⟩ and |11⟩ with amplitudes 1/2 each. The three squared magnitudes sum to one.",
    ],
  },
  equation: String.raw`\frac{\ket{00}}{\sqrt2}+\frac{\ket{01}+\ket{11}}{2}`,
  starter: "qc.h(0)\nqc.h(1)",
  solution: "qc.h(0)\nqc.ch(0, 1)",
  cases: [
    state(2, [
      ["h", 0],
      ["ch", 0, 1],
    ]),
  ],
} satisfies Problem;
