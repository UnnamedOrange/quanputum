import { state, type Problem } from "../model.ts";

export default {
  id: "quarter-turn",
  explore: {
    inputs: ["|0⟩", "|1⟩"],
    options: [
      { label: "−90°", ops: [["ry", -Math.PI / 2, 0]] },
      { label: "+90°", ops: [["ry", Math.PI / 2, 0]] },
    ],
    focus: [
      "绕 Y 轴转相同的角度，方向相反。比较两个终点的高度和 |1⟩ 的振幅符号。",
      "Turn by equal angles in opposite directions around Y. Compare the heights and the signs of the amplitudes for |1⟩.",
    ],
  },
  chapter: "rotation",
  order: 20,
  review: "half-turn",
  level: "简单",
  allowed: ["ry"],
  budget: 1,
  title: "转到赤道的哪一侧",
  tags: ["旋转方向", "相对符号"],
  goal: "从概率相同的两个旋转方向中选出正确方向。",
  task: "用一次 RY 将 |0⟩ 送到 |+⟩。同一个旋转也应把 |1⟩ 送到与 |−⟩ 只差整体相位的态。",
  concept: {
    question: "从北极向两侧转到赤道，得到的是同一个态吗？",
    context:
      "正向和反向各走四分之一圈，离北极一样远，所以测量概率都是各占一半。可是加态还要求两个振幅同号，单看距离不能选出正确的方向。",
    idea: "角度取反时，半角的余弦保持不变，正弦却会变号。对 |0⟩ 输入，余弦给出 |0⟩ 的振幅，正弦给出 |1⟩ 的振幅。要得到加态，就选择两项都为正的方向。",
    experiment:
      "对 |0⟩ 分别做 RY(π/2) 和 RY(−π/2)。哪个角度让 |1⟩ 的振幅为正？给 |1⟩ 做同样的旋转，验证两个输出振幅异号。",
  },
  check: {
    question: "输入 |0⟩，转过 −π/2 时两个概率都是 1/2，为什么仍会失败？",
    answer: "|1⟩ 的振幅为负，制备的是 |−⟩。它和 |+⟩ 的相对相位相差 π。",
  },
  hints: [
    "初始电路转过的角度大小正好，检查它的方向。",
    "取正的 π/2，让半角为 π/4。",
  ],
  explanation: [
    "旋转正 π/2 时，|0⟩ 的两个输出振幅都为 1/√2，正好是 |+⟩。",
    "输入 |1⟩ 时振幅依次为 −1/√2、1/√2。提出共同负号得到 |−⟩。",
  ],
  en: {
    title: "Choose a side of the equator",
    tags: ["Rotation direction", "Relative sign"],
    goal: "Choose between two directions with the same measurement probabilities.",
    task: "Use one RY to send |0⟩ to |+⟩. The same rotation should take |1⟩ to |−⟩ up to global phase.",
    concept: {
      question: "Do opposite routes to the equator reach the same state?",
      context:
        "A quarter turn either way takes us equally far from the north pole, so the probabilities are equal. Plus also requires matching signs. Distance alone cannot tell us which direction works.",
      idea: "Reversing the angle leaves the half-angle cosine unchanged and negates the sine. For input |0⟩, the cosine gives the amplitude for |0⟩ and the sine gives the amplitude for |1⟩. Choose the direction that makes both positive.",
      experiment:
        "Compare RY(π/2) and RY(−π/2) on |0⟩. Which angle gives a positive amplitude for |1⟩? Apply that rotation to |1⟩ and verify that the output amplitudes have opposite signs.",
    },
    check: {
      question:
        "A rotation by −π/2 from |0⟩ gives two probabilities of 1/2. Why does it fail?",
      answer:
        "The amplitude for |1⟩ is negative, producing |−⟩. Its relative phase differs from |+⟩ by π.",
    },
    hints: [
      "The starter has the correct angle magnitude. Check its direction.",
      "Use positive π/2 so the half angle is π/4.",
    ],
    explanation: [
      "At positive π/2 both output amplitudes from |0⟩ are 1/√2, giving |+⟩.",
      "For input |1⟩ the amplitudes are −1/√2 and 1/√2. Factoring out a common minus sign leaves |−⟩.",
    ],
  },
  equation: String.raw`R_y(\pi/2)\ket0=\frac{\ket0+\ket1}{\sqrt2}`,
  starter: "qc.ry(-pi / 2, 0)",
  solution: "qc.ry(pi / 2, 0)",
  cases: [state(1, [["h", 0]]), state(1, [["ry", Math.PI / 2, 0]], 1)],
} satisfies Problem;
