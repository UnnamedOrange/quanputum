import { gateLesson, state, type Problem } from "../model.ts";

export default {
  id: "phase-t",
  chapter: "roots",
  order: 10,
  ...gateLesson(["t", 0]),
  review: "phase-s",
  level: "简单",
  title: "T 门 · 八分之一圈",
  tags: ["π/4 相位"],
  goal: "从振幅的实部和虚部辨认 45° 相位。",
  task: "用 T 门给 |1⟩ 的振幅增加 π/4 相位。对 |+⟩ 和 |−⟩ 两个输入，检查这个振幅的实部与虚部。",
  concept: {
    question: "S 每次转 90°，怎样停在正中间的 45°？",
    context:
      "只重复 S，箭头总沿着水平或竖直方向走，起点在正实轴时到不了斜向的 45°。要把一步拆成两步，每步只转八分之一圈，也就是 π/4。",
    idea: String.raw`长度为 1、角度为 θ 的箭头记作 $e^{i\theta}$，乘上它就转过 θ。T 把 |1⟩ 的振幅转过 π/4。45° 的单位箭头水平和竖直分量相等，各为 1/√2。`,
    experiment:
      "输入为 |+⟩ 时，|1⟩ 的振幅为 1/√2。做一次 T 后，振幅应变成 0.5 + 0.5i。实部和虚部的平方和是多少？",
  },
  check: {
    question: "起初 |1⟩ 的振幅指向右方。先做 S 再做 T，它会指向哪里？",
    answer: "先转 90° 再转 45°，一共 135°，指向左上方。实部为负，虚部为正。",
  },
  hints: [
    "先想象正实轴与正虚轴夹角的平分线。目标相位因子的两个坐标相等。",
    "在第 0 位上使用 T，比较两种输入下 |1⟩ 的振幅。",
  ],
  explanation: [
    "输入 |+⟩ 时，|1⟩ 的振幅是 1/√2，再乘 (1+i)/√2 得到 (1+i)/2。",
    "输入 |−⟩ 时，|1⟩ 的振幅本来为负，所以实部和虚部都为 −1/2。两个输入的概率始终不变。",
  ],
  en: {
    title: "T gate · Eighth turn",
    tags: ["π/4 phase"],
    goal: "Recognize a 45° phase from real and imaginary components.",
    task: "Apply T to add phase π/4 to the |1⟩ term. Inspect the real and imaginary parts of its amplitude for inputs |+⟩ and |−⟩.",
    concept: {
      question: "How do we stop at 45° when S moves in 90° steps?",
      context:
        "Start along the positive real axis. Repeating S visits only horizontal and vertical directions, missing the diagonal at 45°. Splitting one step in two requires an eighth turn, or π/4.",
      idea: String.raw`Write a unit arrow at angle θ as $e^{i\theta}$. Multiplying by it rotates an amplitude by θ. T rotates the amplitude for |1⟩ by π/4. At 45° the horizontal and vertical components of a unit arrow are equal, each 1/√2.`,
      experiment:
        "For input |+⟩, the amplitude of |1⟩ is 1/√2. One T should change it to 0.5 + 0.5i. What is the sum of the squares of the real and imaginary parts?",
    },
    check: {
      question:
        "The amplitude for |1⟩ points to the right. Where will it point after S followed by T?",
      answer:
        "It turns 90° and then 45°, a total of 135°. It points up and left, so the real part is negative and the imaginary part positive.",
    },
    hints: [
      "Imagine the line midway between the positive real and imaginary axes. The desired phase factor has equal coordinates.",
      "Use T on qubit 0. Compare the amplitudes for |1⟩ with the two inputs.",
    ],
    explanation: [
      "For |+⟩ the amplitude for |1⟩ starts at 1/√2. Multiplying by (1+i)/√2 gives (1+i)/2.",
      "For |−⟩ this amplitude starts negative, so both coordinates are −1/2. The probabilities remain unchanged in both cases.",
    ],
  },
  equation: String.raw`\begin{gathered}T=\operatorname{diag}(1,e^{i\pi/4})\\[3pt] e^{i\pi/4}=\frac{1+i}{\sqrt2}\end{gathered}`,
  solution: "qc.t(0)",
  cases: [0, 1].map((b) =>
    state(1, [["t", 0]], b, [["h", 0]], b ? "|−⟩" : "|+⟩"),
  ),
} satisfies Problem;
