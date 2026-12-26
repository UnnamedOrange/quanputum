import { gateLesson, transform, type Problem } from "../model.ts";

export default {
  id: "controlled-p",
  chapter: "controlled-angles",
  order: 10,
  ...gateLesson(["cp", Math.PI / 2, 0, 1]),
  review: "cz-sign",
  level: "简单",
  title: "CP 门 · 受控相位",
  tags: ["条件相位"],
  goal: "只旋转 |11⟩ 分量并保持其他三个分量不变。",
  task: "给 |11⟩ 项乘 i，其余三项原样保留。用一个 CP，角度参数写在两个比特编号前面。",
  concept: {
    question: "怎样只让 11 这一项转四分之一圈？",
    context:
      "CZ 能选中唯一的 11，却只能给它乘 −1。S 能给振幅乘 i，但只看一位就会多转动一项。我们需要把筛选条件和旋转角度分开指定。",
    idea: "让一位控制另一位上的 P，得到 CP。控制位为 1，且目标位也是 1，才会积累角度。取 π/2 时，选中的振幅就乘上 i。",
    experiment:
      "对 |++⟩ 分别做 CP(π) 和 CP(π/2)。|11⟩ 的振幅应分别为 −0.5 和 0.5i，其余三个振幅始终为 0.5。",
  },
  check: {
    question: "角度为 π 时 CP 等价于哪个门？",
    answer:
      "CZ。只有 |11⟩ 得到 −1 因子。由于选择条件对称，交换 CP 两条线的参数不影响结果。",
  },
  hints: [
    "用 |++⟩ 对照初始电路。目标最后一个振幅应为正虚数。",
    "把 π 改成 π/2，使相位因子从 −1 变成 i。",
  ],
  explanation: [
    "在前三个基态上没有变化。CP(π/2) 将 |11⟩ 乘以 i。",
    "对 |++⟩，四个振幅从全为 1/2 变为前三个 1/2 和最后一个 i/2。概率仍各占 1/4。",
  ],
  en: {
    title: "CP gate · Controlled phase",
    tags: ["Conditional phase"],
    goal: "Rotate only the |11⟩ amplitude while preserving the other three.",
    task: "Multiply the |11⟩ term by i and preserve every other term. Use one CP with the angle before the two qubit indices.",
    concept: {
      question: "How can we turn just 11 through a quarter turn?",
      context:
        "CZ selects exactly 11 but can only multiply it by −1. S supplies the desired i but checks one bit, rotating an extra row. We need to specify the condition and angle independently.",
      idea: "Control a P gate on the other qubit to obtain CP. A phase accumulates only when the control and target are both 1. An angle of π/2 multiplies the selected amplitude by i.",
      experiment:
        "Apply CP(π) and CP(π/2) separately to |++⟩. The amplitudes for |11⟩ should be −0.5 and 0.5i respectively, with all other amplitudes fixed at 0.5.",
    },
    check: {
      question: "Which gate is CP at angle π?",
      answer:
        "CZ. Only |11⟩ gains a factor of −1. The condition is symmetric, so exchanging the two wires of CP has no effect.",
    },
    hints: [
      "Compare the starter on |++⟩. The final amplitude should be positive imaginary.",
      "Change π to π/2 to replace the phase factor −1 with i.",
    ],
    explanation: [
      "The first three basis states are unchanged. CP(π/2) multiplies |11⟩ by i.",
      "On |++⟩ the first three amplitudes stay at 1/2 and the last becomes i/2. Each probability remains 1/4.",
    ],
  },
  equation: String.raw`\mathrm{CP}(\theta)=\operatorname{diag}(1,1,1,e^{i\theta})`,
  starter: "qc.cp(pi, 0, 1)",
  solution: "qc.cp(pi / 2, 0, 1)",
  cases: transform(2, [["cp", Math.PI / 2, 0, 1]]),
} satisfies Problem;
