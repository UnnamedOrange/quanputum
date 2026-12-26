import { gateLesson, transform, type Problem } from "../model.ts";

export default {
  id: "cy",
  chapter: "branches",
  order: 30,
  ...gateLesson(["cy", 0, 1]),
  review: "pauli-y",
  level: "简单",
  title: "CY 门 · 受控的 Y",
  tags: ["受控 Y", "复振幅"],
  goal: "跟踪条件翻转带来的复相位。",
  task: "第 0 位为 1 时在第 1 位施加 Y，否则什么也不做。在 |++⟩ 输入上检查参与翻转的两个振幅。",
  concept: {
    question: "条件翻转时，能给两个方向附上不同的相位吗？",
    context:
      "右位是 1 时，我们既想交换 01 与 11，又要区分从哪一项过来。CX 只交换位置。对所有项都用 Y，又会改动右位为 0 的两项。",
    idea: "把 Y 放在控制条件之内，得到 CY。从 01 这一项出发，左位由 0 变 1，振幅乘 i。反向从 11 出发则乘 −i。其余两项仍保持原样。",
    experiment:
      "给 |++⟩ 做一次 CY。|01⟩ 和 |11⟩ 的振幅应分别为 −0.5i 和 +0.5i，另两个振幅仍是正实数。",
  },
  check: {
    question: "若只检查四个计算基输入，CX 能否产生相同的测量概率？",
    answer:
      "能。基态只占一个分支，额外相位不会改变它的概率。叠加输入会保留分支间的相位差。",
  },
  hints: [
    "|01⟩ 需要变成带 i 的 |11⟩。负责触发的一定是右位。",
    "用第 0 位控制，第 1 位作目标。最后检查 |01⟩ 和 |11⟩ 两个输出项的虚部。",
  ],
  explanation: [
    "对 |++⟩，控制为 0 的两项仍为 1/2。原来的 |01⟩ 成为 i|11⟩/2。",
    "原来的 |11⟩ 成为 −i|01⟩/2。两项概率相同，虚部方向相反。",
  ],
  en: {
    title: "CY gate · Controlled Y",
    tags: ["Controlled Y", "Complex amplitudes"],
    goal: "Track complex phases during a conditional flip.",
    task: "When qubit 0 is 1 apply Y to qubit 1. Otherwise do nothing. On input |++⟩ inspect the two amplitudes involved in the flip.",
    concept: {
      question:
        "Can the two directions of a conditional flip carry different phases?",
      context:
        "When the right digit is 1, we want to exchange 01 and 11 and retain a phase that depends on the direction. CX just exchanges the rows. Unconditional Y would also disturb rows ending in 0.",
      idea: "Place Y under the condition to obtain CY. The path from 01 flips the left digit from 0 to 1 and gains a factor of i. The reverse path from 11 gains −i. Both other terms stay as they were.",
      experiment:
        "Apply CY to |++⟩. The amplitudes for |01⟩ and |11⟩ should be −0.5i and +0.5i respectively. The other two amplitudes should remain positive real numbers.",
    },
    check: {
      question:
        "Could CX give the same measurement probabilities on all four computational basis inputs?",
      answer:
        "Yes. A basis state occupies a single branch, so its extra phase has no effect on probability. A superposition preserves the branch phase differences.",
    },
    hints: [
      "The term |01⟩ should become i times |11⟩. The right wire must trigger the operation.",
      "Use qubit 0 as control and 1 as target. Check the imaginary parts at output positions |01⟩ and |11⟩.",
    ],
    explanation: [
      "On |++⟩ the two terms with control 0 stay at 1/2. The original |01⟩ becomes i|11⟩/2.",
      "The original |11⟩ becomes −i|01⟩/2. The two terms have equal probabilities and opposite imaginary signs.",
    ],
  },
  equation: String.raw`\begin{aligned}\ket{01}&\to i\ket{11}\\\ket{11}&\to -i\ket{01}\end{aligned}`,
  starter: "qc.cy(1, 0)",
  solution: "qc.cy(0, 1)",
  cases: transform(2, [["cy", 0, 1]]),
} satisfies Problem;
