import { gateLesson, transform, type Problem } from "../model.ts";

export default {
  id: "cz-sign",
  chapter: "branches",
  order: 10,
  ...gateLesson(["cz", 0, 1]),
  review: "phase-flip",
  level: "简单",
  title: "CZ 门 · 只标记 11",
  tags: ["受控 Z", "联合相位"],
  goal: "在两个量子比特同时为 1 的分支上加负号。",
  task: "对第 0、1 位施加 CZ。前三个基态保持不变，只让 |11⟩ 分量变号。用 |++⟩ 检查四个振幅。",
  concept: {
    question: "四项都在时，怎样只让 11 带负号？",
    context:
      "在 Bell 态中，一个 Z 就能单独标出 11，因为 01 和 10 的振幅为零。现在四项都有振幅。只看右位会同时选中 01 和 11，只看左位又会多选 10。",
    idea: "把两个条件叠起来。右位为 1 才让左位接受 Z，左位又必须为 1 才会变号。这个受控 Z 叫 CZ。两位同时为 1 的条件是对称的。",
    experiment:
      "把 CZ 作用于 |++⟩。只有 |11⟩ 的振幅应从 +0.5 变成 −0.5。四种读数的概率仍应各为 25%。",
  },
  check: {
    question: "交换 CZ 的控制位和目标位会怎样？",
    answer: "结果相同。无论哪一位控制，唯一满足条件的都是 |11⟩。",
  },
  hints: [
    "仅看单个基态，−1 和 1 的概率相同。选最后一个叠加用例看相对符号。",
    "用 `qc.cz(0, 1)`。四个振幅中只有最后一个应为负。",
  ],
  explanation: [
    "在 |++⟩ 上，四个振幅原来都是 1/2。CZ 把最后一个改为 −1/2。",
    "四个结果的概率仍各占 1/4。这个条件负号可以在后续干涉中改变输出概率。",
  ],
  en: {
    title: "CZ gate · Mark only 11",
    tags: ["Controlled Z", "Joint phase"],
    goal: "Negate the branch where both qubits are 1.",
    task: "Apply CZ to qubits 0 and 1. Keep the first three basis states unchanged and negate only the |11⟩ term. Inspect all four amplitudes on |++⟩.",
    concept: {
      question: "How can we negate only 11 when all four terms are present?",
      context:
        "One Z singled out 11 in a Bell pair because 01 and 10 had zero amplitude. With all four terms present, testing the right bit also selects 01 and testing the left also selects 10.",
      idea: "Combine both conditions. Let a right-hand 1 enable Z on the left. Then the left digit must also be 1 for a minus sign to appear. This controlled Z is called CZ. The condition that both digits are 1 is symmetric.",
      experiment:
        "Apply CZ to |++⟩. Only the amplitude for |11⟩ should change from +0.5 to −0.5. All four outcomes should retain probability 25%.",
    },
    check: {
      question: "What happens if you exchange the control and target of CZ?",
      answer:
        "The result is identical. Either way |11⟩ is the only term meeting both conditions.",
    },
    hints: [
      "On a single basis state, −1 and 1 give the same probability. Use the final superposition to check relative signs.",
      "Apply `qc.cz(0, 1)`. Only the last of the four amplitudes should be negative.",
    ],
    explanation: [
      "On |++⟩ all four amplitudes begin at 1/2. CZ changes the last to −1/2.",
      "Each probability remains 1/4. This conditional sign can affect probabilities through later interference.",
    ],
  },
  equation: String.raw`\mathrm{CZ}=\operatorname{diag}(1,1,1,-1)`,
  solution: "qc.cz(0, 1)",
  cases: transform(2, [["cz", 0, 1]]),
} satisfies Problem;
