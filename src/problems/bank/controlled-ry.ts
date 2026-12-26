import { gateLesson, transform, type Problem } from "../model.ts";

export default {
  id: "controlled-ry",
  chapter: "controlled-angles",
  order: 40,
  ...gateLesson(["cry", Math.PI / 2, 0, 1]),
  review: "half-turn",
  level: "简单",
  title: "CRY 门 · 受控 Y 轴旋转",
  tags: ["受控旋转", "振幅分配"],
  goal: "在控制为 1 的分支内重新分配两个实振幅。",
  task: "用第 0 位控制第 1 位的 RY(π/2)。控制位为 0 时保留输入，控制位为 1 时按公式变换。",
  concept: {
    question: "只在选中的分支里平分概率，CH 和旋转有什么差别？",
    context:
      "目标位为 0 时，H 和 RY(π/2) 都产生加态。目标位为 1 时，H 产生减态，RY 却产生带整体负号的减态。在多条路径同时参与时，这个负号会影响干涉。",
    idea: "用 CRY 让指定分支接受真正的 Y 轴旋转。控制位为 0 的两项直通，余下两项按同一个旋转角重新组合。它们各自的概率可以改变，总和保持不变。",
    experiment:
      "以 |++⟩ 为输入。旋转后，01 的振幅应相消，11 的概率应为 50%。未触发旋转的 00 和 10 仍各占 25%。",
  },
  check: {
    question: "对 |01⟩ 而言，CH 和 CRY(π/2) 效果相同。对 |11⟩ 也完全相同吗？",
    answer:
      "输出相差一个负号。若输入还含有控制位为 0 的分量，这个负号就会变成相对相位。",
  },
  hints: [
    "初始电路的角度正确。用 |01⟩ 检查究竟是哪一位触发门。",
    "角度之后先写 0 作控制，再写 1 作目标。",
  ],
  explanation: [
    "控制为 1 时，左位的 |0⟩ 被转成 |+⟩，左位的 |1⟩ 被转成 −|−⟩。",
    "控制为 0 的两项完全不变。对叠加态，所有分支的符号都要一起保留。",
  ],
  en: {
    title: "CRY gate · Controlled Y rotation",
    tags: ["Controlled rotation", "Amplitude splitting"],
    goal: "Redistribute real amplitudes inside the control-1 branch.",
    task: "Use qubit 0 to control RY(π/2) on qubit 1. Preserve control-0 inputs and transform control-1 inputs as shown.",
    concept: {
      question:
        "How does a controlled rotation differ from CH when both split evenly?",
      context:
        "On a target of 0, both H and RY(π/2) produce plus. On 1, H produces minus while RY produces minus with an additional overall negative sign. When several paths contribute together that sign affects interference.",
      idea: "Choose CRY to apply the Y-axis rotation on the enabled branch. Terms with control 0 go straight through. The remaining two mix at the chosen angle. Their individual probabilities may change but their sum is conserved.",
      experiment:
        "For input |++⟩, the rotation should cancel the 01 amplitude and give 11 a probability of 50%. The unaffected terms 00 and 10 retain 25% each.",
    },
    check: {
      question: "CH and CRY(π/2) agree on |01⟩. Do they agree exactly on |11⟩?",
      answer:
        "Their outputs differ by a minus sign. If the input also contains terms with control 0, the sign becomes a relative phase.",
    },
    hints: [
      "The starter angle is correct. Use |01⟩ to check which bit activates the gate.",
      "After the angle, give control 0 followed by target 1.",
    ],
    explanation: [
      "With control 1 the left |0⟩ becomes |+⟩ and the left |1⟩ becomes −|−⟩.",
      "Both terms with control 0 are unchanged. For superpositions all branch signs must be retained together.",
    ],
  },
  equation: String.raw`\begin{aligned}\ket{01}&\to(\ket{01}+\ket{11})/\sqrt2\\\ket{11}&\to(-\ket{01}+\ket{11})/\sqrt2\end{aligned}`,
  starter: "qc.cry(pi / 2, 1, 0)",
  solution: "qc.cry(pi / 2, 0, 1)",
  cases: transform(2, [["cry", Math.PI / 2, 0, 1]]),
} satisfies Problem;
