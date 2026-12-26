import { state, type Problem } from "../model.ts";

export default {
  id: "tilt-pair",
  explore: {
    inputs: ["|00⟩"],
    options: [
      { label: "RY(60°)", ops: [["ry", Math.PI / 3, 0]] },
      {
        label: "RY(60°) → CX",
        ops: [
          ["ry", Math.PI / 3, 0],
          ["cx", 0, 1],
        ],
      },
      {
        label: "RY(90°) → CX",
        ops: [
          ["ry", Math.PI / 2, 0],
          ["cx", 0, 1],
        ],
      },
    ],
    focus: [
      "先看 01 的权重。CX 把它移到哪一行？把旋转角度改为 90° 后，两位还总是相同吗？",
      "Where does CX move the weight on 01? Set the rotation to 90°. Do the two readings still agree?",
    ],
  },
  chapter: "rotation",
  order: 80,
  review: "bell",
  level: "简单",
  allowed: ["ry", "cx"],
  budget: 2,
  title: "不等幅的纠缠",
  tags: ["旋转", "纠缠"],
  goal: "把单比特概率分配扩展为不等幅的关联。",
  task: "从 |00⟩ 出发，制备 00 概率为 3/4、11 概率为 1/4 的纯态。两个振幅取正值。",
  concept: {
    question: "两位总要相同，00 和 11 还能有不同的概率吗？",
    context:
      "制备 Bell 态时，H 决定两项各有多大，CX 让两位读数相同。现在关联条件没变，只需调整进入 CX 之前的分配比例。",
    idea: "希望 11 占 1/4，就先让控制位为 1 的概率达到 1/4。用 RY 设定这个比例，再用 CX 把 01 搬到 11。两项都存在，且没有 01 或 10，纯态仍然纠缠。",
    experiment:
      "比较 CX 前后的概率。00 始终占 75%，其余 25% 从 01 转移到 11。操作后 |11⟩ 的振幅应为 +1/2。",
  },
  check: {
    question: "若把 RY 的角度改成 π/2，输出会变成哪个熟悉的态？",
    answer: "Φ⁺。两个分量的振幅都会变成 1/√2。",
  },
  hints: [
    "先确认初始电路在 |01⟩ 上的概率是 1/4。这部分概率应移到 |11⟩。",
    "用做过旋转的第 0 位控制第 1 位。",
  ],
  explanation: [
    "RY(π/3) 先制备 √3/2 与 1/2 两个正振幅。CX 只把 |01⟩ 项换到 |11⟩。",
    "最终两位总保持一致，结果 00 的概率比 11 高。改变控制位上的旋转角可以连续调节这一比例。",
  ],
  en: {
    title: "Unequal entanglement",
    tags: ["Rotation", "Entanglement"],
    goal: "Extend a one-qubit probability split to an unequal correlated pair.",
    task: "From |00⟩, prepare a pure state giving 00 probability 3/4 and 11 probability 1/4. Use positive amplitudes.",
    concept: {
      question:
        "Can two bits always agree while 00 and 11 have unequal chances?",
      context:
        "In a Bell preparation H sets the split and CX makes the readings agree. The correlation requirement is unchanged. Only the weights entering CX need adjustment.",
      idea: "For a 1/4 chance of 11, first give the control a 1/4 chance of 1. Set that ratio with RY, then use CX to move 01 to 11. Both terms are present and neither mixed outcome is possible, so this pure state is still entangled.",
      experiment:
        "Compare the probabilities before and after CX. The 00 probability stays at 75% while the other 25% shifts from 01 to 11. The final amplitude for |11⟩ should be +1/2.",
    },
    check: {
      question: "Which familiar state appears if the RY angle changes to π/2?",
      answer: "Φ⁺. Both amplitudes become 1/√2.",
    },
    hints: [
      "First confirm that the starter gives |01⟩ probability 1/4. Move that weight to |11⟩.",
      "Use the rotated qubit 0 to control qubit 1.",
    ],
    explanation: [
      "RY(π/3) creates positive amplitudes √3/2 and 1/2. CX moves the |01⟩ term to |11⟩.",
      "The bits always agree, with 00 more likely than 11. Adjusting the rotation on the control continuously tunes this ratio.",
    ],
  },
  equation: String.raw`\frac{\sqrt3}{2}\ket{00}+\frac12\ket{11}`,
  starter: "qc.ry(pi / 3, 0)",
  solution: "qc.ry(pi / 3, 0)\nqc.cx(0, 1)",
  cases: [
    state(2, [
      ["ry", Math.PI / 3, 1],
      ["cx", 1, 0],
    ]),
  ],
} satisfies Problem;
