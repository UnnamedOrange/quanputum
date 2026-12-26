import { gateLesson, transform, type Problem } from "../model.ts";

export default {
  id: "controlled-rx",
  chapter: "controlled-angles",
  order: 20,
  ...gateLesson(["crx", Math.PI, 0, 1]),
  review: "rx-i",
  level: "简单",
  title: "CRX 门 · 受控 X 轴旋转",
  tags: ["受控旋转", "分支相位"],
  goal: "观察受控半圈旋转给激活分支增加的相位。",
  task: "仅当第 0 位为 1 时，让第 1 位绕 X 轴正向旋转 π。注意叠加用例中被翻转分量的复相位。",
  concept: {
    question: "单独翻转时能忽略的相位，加上控制后还能忽略吗？",
    context:
      "RX 转 π 时，余弦项为零，剩下的作用是用 X 交换两项，再一起乘 −i。若整个态都乘 −i，这只是整体相位。现在旋转只发生在右位为 1 的分支。",
    idea: "CRX 让 01 和 11 互换并乘 −i，00 与 10 保持原样。只要两组分量同时存在，−i 就改变了它们之间的相对相位，单看翻转后的标签会漏掉这个差别。",
    experiment:
      "用 |01⟩ 验证目标位翻转，再用 |++⟩ 检验相位。01、11 的振幅应是负虚数，00、10 的振幅应是正实数。",
  },
  check: {
    question: "初始电路用 −π，为什么四个基态都能通过，叠加态却不能？",
    answer:
      "负向半圈产生 iX。单个基态只能看到相同的翻转，叠加时 i 与 −i 使激活分支相对其余分支多出一个负号。",
  },
  hints: [
    "在 |++⟩ 上比较 |01⟩、|11⟩ 的虚部。两者都应为负。",
    "设置正向 π，随后依次给出控制位 0 和目标位 1。",
  ],
  explanation: [
    "控制为 0 的两项不变。控制为 1 时，RX(π) 交换 |01⟩ 与 |11⟩ 的振幅，并给它们乘 −i。",
    "只查看测量概率无法确认方向。|++⟩ 的复振幅同时包含激活和未激活分支，可以看出差异。",
  ],
  en: {
    title: "CRX gate · Controlled X rotation",
    tags: ["Controlled rotation", "Branch phase"],
    goal: "Inspect the phase added to an active branch by a conditional half turn.",
    task: "When qubit 0 is 1, rotate qubit 1 about X by positive π. Inspect the complex phases of the flipped terms in the superposition case.",
    concept: {
      question:
        "Can a phase we ignored on a flip still be ignored under control?",
      context:
        "For RX at π, the cosine term vanishes. What remains is X followed by a factor of −i. Multiplying the entire state by −i would be a global phase. Now only terms ending in 1 undergo the rotation.",
      idea: "CRX exchanges 01 and 11 and multiplies them by −i. Rows 00 and 10 pass through unchanged. With both groups present, −i becomes a relative phase between them. The flipped labels alone hide that difference.",
      experiment:
        "Use |01⟩ to verify the target flip and |++⟩ to test the phase. The amplitudes for 01 and 11 should be negative imaginary, and those for 00 and 10 positive real.",
    },
    check: {
      question:
        "Why does the starter with −π pass all four basis states yet fail on a superposition?",
      answer:
        "A negative half turn gives iX. Each basis input undergoes the same flip. In a superposition i versus −i adds a minus sign to the active branch relative to the others.",
    },
    hints: [
      "Compare the imaginary parts at |01⟩ and |11⟩ on |++⟩. Both should be negative.",
      "Use positive π followed by control 0 and target 1.",
    ],
    explanation: [
      "Both control-0 terms remain fixed. On control 1, RX(π) exchanges the amplitudes of |01⟩ and |11⟩ and multiplies them by −i.",
      "Measurement probabilities alone cannot distinguish the directions. The amplitudes on |++⟩ contain both active and inactive branches and reveal the difference.",
    ],
  },
  equation: String.raw`\begin{aligned}R_x(\pi)&=-iX\\\mathrm{CRX}_{0,1}(\pi)\ket{01}&=-i\ket{11}\end{aligned}`,
  starter: "qc.crx(-pi, 0, 1)",
  solution: "qc.crx(pi, 0, 1)",
  cases: transform(2, [["crx", Math.PI, 0, 1]]),
} satisfies Problem;
