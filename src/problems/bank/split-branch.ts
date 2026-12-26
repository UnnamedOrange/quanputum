import { state, type Problem } from "../model.ts";

export default {
  id: "split-branch",
  explore: {
    inputs: ["|00⟩"],
    options: [
      { label: ["只分一次", "First split"], ops: [["ry", Math.PI / 2, 0]] },
      {
        label: "CRY(90°)",
        ops: [
          ["ry", Math.PI / 2, 0],
          ["cry", Math.PI / 2, 0, 1],
        ],
      },
      {
        label: "CRY(60°)",
        ops: [
          ["ry", Math.PI / 2, 0],
          ["cry", Math.PI / 3, 0, 1],
        ],
      },
    ],
    focus: [
      "固定第一次旋转为 90°。改变受控角度时，哪一行保持 50%，另外两行的比例如何改变？",
      "Keep the first rotation at 90°. As the controlled angle varies, which row stays at 50% and how do the others divide the rest?",
    ],
  },
  chapter: "controlled-angles",
  order: 50,
  review: "branch-split",
  level: "简单",
  allowed: ["ry", "cry"],
  budget: 2,
  title: "按比例拆分一个分支",
  tags: ["条件概率", "振幅分配"],
  goal: "从联合概率求出受控旋转中的条件概率。",
  task: "从 |00⟩ 出发，按公式分配三个结果的概率，振幅都取正值。保持 |10⟩ 的概率为零。",
  concept: {
    question: "怎样把一半的概率再按三比一分开？",
    context:
      "目标中，右位为 1 的两行占 3/8 和 1/8，合起来占全部的一半。受控旋转只能分配这一半。要给 11 留下总量的 1/8，它在这组内部就应占 (1/8) ÷ (1/2) = 1/4。这叫条件概率。",
    idea: "先平分右位的概率，再用 CRY 调节左位。把分支内的 1/4 开平方，得到所需的半角正弦 1/2。选让两个振幅都为正的方向，未选中的 00 保持原样。",
    experiment:
      "按 00、01、10、11 的顺序计算各自的概率，结果应为 50%、37.5%、0%、12.5%。在 q0 为 1 的条件下，q1 为 1 的概率是多少？",
  },
  check: {
    question: "若第二步也用 π/2，|11⟩ 会得到多少概率？",
    answer: "1/4。分支原有一半总概率，其中一半会分给 |11⟩。",
  },
  hints: [
    "第一个 RY 已经把总概率平分。第二步应当在激活的那一半里再取四分之一。",
    "要让一个 |0⟩ 旋转后以 1/4 概率得到 1，用 π/3 作为 CRY 的角度。",
  ],
  explanation: [
    "RY(π/2) 分配两份相同的概率。CRY(π/3) 不动 |00⟩，将另一份按 3∶1 分配。",
    "相乘得到 1/2 × 3/4 = 3/8 和 1/2 × 1/4 = 1/8。两次旋转的方向保证三个振幅同相。",
  ],
  en: {
    title: "Split a branch in a ratio",
    tags: ["Conditional probability", "Amplitude splitting"],
    goal: "Derive the conditional probability needed by a controlled rotation.",
    task: "From |00⟩, prepare the three probabilities shown with positive amplitudes. Keep the probability of |10⟩ at zero.",
    concept: {
      question: "How do we split half the probability in a three-to-one ratio?",
      context:
        "The two rows ending in 1 need 3/8 and 1/8, together half the total. The controlled rotation can redistribute only that half. For 11 to receive 1/8 of the total, its share within the branch must be (1/8) ÷ (1/2) = 1/4. This is a conditional probability.",
      idea: "Split the right bit evenly, then tune the left with CRY. The square root of the conditional 1/4 gives a half-angle sine of 1/2. Choose the direction with two positive amplitudes. The unselected 00 term stays intact.",
      experiment:
        "Compute the probabilities of 00, 01, 10 and 11 in that order. They should be 50%, 37.5%, 0% and 12.5%. Given q0 = 1, what is the probability that q1 = 1?",
    },
    check: {
      question:
        "What probability would |11⟩ receive with π/2 at the second step?",
      answer:
        "It would receive 1/4. The branch holds half the total probability and would give half of that to |11⟩.",
    },
    hints: [
      "The first RY already splits the total equally. The second step should send one quarter of its active half to |11⟩.",
      "An angle of π/3 gives outcome 1 probability 1/4 from |0⟩. Use it for CRY.",
    ],
    explanation: [
      "RY(π/2) creates two equally weighted branches. CRY(π/3) preserves |00⟩ and splits the other branch in a ratio of three to one.",
      "Multiplication gives 1/2 × 3/4 = 3/8 and 1/2 × 1/4 = 1/8. The rotation directions keep the three amplitudes in phase.",
    ],
  },
  equation: String.raw`\begin{aligned}P(00)&=\tfrac12\\P(01)&=\tfrac38\\P(10)&=0\\P(11)&=\tfrac18\end{aligned}`,
  starter: "qc.ry(pi / 2, 0)\nqc.cry(pi / 2, 0, 1)",
  solution: "qc.ry(pi / 2, 0)\nqc.cry(pi / 3, 0, 1)",
  cases: [
    state(2, [
      ["h", 0],
      ["cry", Math.PI / 3, 0, 1],
    ]),
  ],
} satisfies Problem;
