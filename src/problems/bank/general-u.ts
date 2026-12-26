import { gateLesson, transform, type Problem } from "../model.ts";

export default {
  id: "general-u",
  chapter: "angles",
  order: 60,
  ...gateLesson(["u", Math.PI / 2, Math.PI / 2, Math.PI / 4, 0]),
  review: "phase-p",
  level: "简单",
  title: "U 门 · 三个角度",
  tags: ["通用单比特门"],
  goal: "把相位、旋转、相位三步合并为一个 U 门。",
  task: "用一个 U 门等效实现以下电路。先施加 P(π/4)，再施加 RY(π/2)，最后施加 P(π/2)。检查 |0⟩、|1⟩、|+⟩ 三种输入。",
  concept: {
    question: "三步单比特操作能合进一个门吗？",
    context:
      "一段电路可能先改两项的相对方向，再把两项混合，最后调整输出的相位。两个相位门中间隔着一次旋转，直接把它们的角度相加会丢失先后关系。",
    idea: "U 用三个角保存这三种作用。θ 是中间 RY 的转角，φ 调节输出相位，λ 先调节输入相位。读右边的乘积时从最右端开始，实际执行次序是 λ、θ、φ。忽略整体相位，这三个角足以描述任意单比特门。",
    experiment:
      "分别取 λ = 0 和 λ = π/4。输入为 |0⟩ 时，结果保持不变。输入为 |+⟩ 时，测量概率会改变。为什么输入同时包含两个分量才会出现这种差异？",
  },
  check: {
    question: "把第三个角 λ 多加 π，哪个输入能暴露这个变化？",
    answer:
      "|+⟩。多出的 π 把加态变成减态再进入中间旋转。|0⟩ 不受影响，|1⟩ 只多一个整体负号。",
  },
  hints: [
    "先确定中间的 RY 角度，填入第一个参数 θ。",
    "第二个角 φ 取最后的 π/2，第三个角 λ 取最先的 π/4。",
  ],
  explanation: [
    "代入三个角得到 U(π/2, π/2, π/4)。展开时右侧的 P(π/4) 先作用，再由 RY 混合振幅。",
    "最后一个 P(π/2) 改变混合后的相对相位。用叠加输入可以确认两个相位门没有放反。",
  ],
  en: {
    title: "U gate · Three angles",
    tags: ["General one-qubit gate"],
    goal: "Combine a phase, rotation and final phase into one U gate.",
    task: "Use one U for the following circuit. Apply P(π/4), then RY(π/2), then P(π/2). Check |0⟩, |1⟩ and |+⟩.",
    concept: {
      question: "Can three one-qubit operations fit in a single gate?",
      context:
        "A circuit can first change a relative direction, then mix the two terms, then adjust the output phase. The middle rotation separates the phase gates. Simply adding their angles would lose the order.",
      idea: "U keeps three angles for these three roles. θ is the middle RY rotation, φ sets the output phase and λ adjusts the input phase first. Read the product on the right from right to left. The order is λ, θ, φ. Up to global phase these parameters describe any one-qubit gate.",
      experiment:
        "Compare λ = 0 with λ = π/4. The output stays the same for |0⟩, but the measurement probabilities change for |+⟩. Why must both input components be present for the phase to affect the probabilities?",
    },
    check: {
      question: "Which input can reveal an extra π added to the third angle λ?",
      answer:
        "The |+⟩ input. The extra π turns plus into minus before the middle rotation. Input |0⟩ is unaffected and |1⟩ gains only an overall minus sign.",
    },
    hints: [
      "Identify the middle RY angle and use it as the first parameter θ.",
      "Use the final π/2 as the second angle φ and the initial π/4 as the third angle λ.",
    ],
    explanation: [
      "Substitution gives U(π/2, π/2, π/4). In its expansion the rightmost P(π/4) acts first, then RY mixes the amplitudes.",
      "The final P(π/2) changes the relative phase after mixing. A superposition checks that the two phase operations are in the right order.",
    ],
  },
  equation: String.raw`U(\theta,\phi,\lambda)=P(\phi)R_y(\theta)P(\lambda)`,
  starter: "qc.u(pi / 2, pi / 2, 0, 0)",
  solution: "qc.u(pi / 2, pi / 2, pi / 4, 0)",
  cases: transform(1, [
    ["p", Math.PI / 4, 0],
    ["ry", Math.PI / 2, 0],
    ["p", Math.PI / 2, 0],
  ]),
} satisfies Problem;
