import { gateLesson, transform, type Problem } from "../model.ts";

export default {
  id: "half-turn",
  chapter: "rotation",
  order: 10,
  ...gateLesson(["ry", Math.PI, 0]),
  review: "first-gate",
  level: "简单",
  title: "RY 门 · 绕 Y 轴旋转",
  tags: ["旋转角", "布洛赫球"],
  goal: "把旋转角与两个实振幅联系起来。",
  task: "绕 Y 轴旋转半圈，使 |0⟩ 变成 |1⟩、|1⟩ 变成 −|0⟩。最后一个用例还会检查 |+⟩。",
  concept: {
    question: "能在一定测到 0 和一定测到 1 之间连续调节吗？",
    context:
      "从 |0⟩ 出发，H 给出一半的概率，X 给出确定的 1。想停在两者之间，需要一个可调的角度。把单比特纯态画成球面上的点，这个球叫布洛赫球。北极是 |0⟩，南极是 |1⟩。",
    idea: "RY 绕 Y 轴沿经线转动。球面上从北到南要走半圈 π，而两个实振幅从 (1, 0) 到 (0, 1) 只走四分之一圈。因此球面转 θ 时，振幅用半角 θ/2 的水平、竖直坐标，也就是余弦和正弦。",
    experiment:
      "从 |0⟩ 出发，分别绕 Y 轴旋转 0、π/2 和 π 弧度。读到 1 的概率应依次为 0%、50% 和 100%。",
  },
  check: {
    question: "对 |0⟩ 做两次 RY(π/2)，为什么和两次 H 的结果不同？",
    answer:
      "两次绕同一轴的旋转累加为 π，得到 |1⟩。H 可以撤销自身，连续两次回到 |0⟩。只看第一步的概率，无法预测第二步的结果。",
  },
  hints: [
    "目标是从北极走到南极，需要转过 180°。半圈是 π 弧度。",
    "RY 的第一个参数是旋转角。使用 `qc.ry(pi, 0)`。",
  ],
  explanation: [
    "当 θ 为 π 时，半角是 π/2。余弦为 0，正弦为 1，所以 |0⟩ 被送到 |1⟩。",
    "同一个门将 |1⟩ 送到 −|0⟩。对 |+⟩，两个输出分量的符号相反，这就能把 RY(π) 和 X 区分开。",
  ],
  en: {
    title: "RY gate · Rotate about Y",
    tags: ["Rotation angle", "Bloch sphere"],
    goal: "Relate a rotation angle to two real amplitudes.",
    task: "Turn halfway around Y to take |0⟩ to |1⟩ and |1⟩ to −|0⟩. The last case also checks |+⟩.",
    concept: {
      question: "Can we move continuously from a certain 0 to a certain 1?",
      context:
        "Starting from |0⟩, H gives even odds and X gives a certain 1. To stop in between we need an adjustable angle. We can represent a pure one-qubit state as a point on the Bloch sphere. The north pole is |0⟩ and the south pole is |1⟩.",
      idea: "RY rotates around the Y axis along a meridian. North to south is a half turn of π on the sphere. The pair of real amplitudes goes from (1, 0) to (0, 1), only a quarter turn. For a sphere angle θ we therefore use the horizontal and vertical coordinates at θ/2, cosine and sine.",
      experiment:
        "Starting at |0⟩, rotate about Y by 0, π/2 and π radians in separate trials. The respective probabilities of 1 should be 0%, 50% and 100%.",
    },
    check: {
      question: "Why do two RY(π/2) gates on |0⟩ differ from two H gates?",
      answer:
        "Two rotations about the same axis add to π, giving |1⟩. H undoes itself and returns to |0⟩. Equal probabilities after one step do not determine what happens on the second.",
    },
    hints: [
      "Moving from north to south takes 180°. A half turn is π radians.",
      "The first argument to RY is the rotation angle. Use `qc.ry(pi, 0)`.",
    ],
    explanation: [
      "At θ = π the half angle is π/2. Its cosine is 0 and sine is 1, taking |0⟩ to |1⟩.",
      "The same gate takes |1⟩ to −|0⟩. For |+⟩ the output signs are opposite. This distinguishes RY(π) from X.",
    ],
  },
  equation: String.raw`\begin{aligned}R_y(\theta)\ket0&=\cos\frac{\theta}2\ket0\\&\quad+\sin\frac{\theta}2\ket1\end{aligned}`,
  starter: "qc.ry(pi / 2, 0)",
  solution: "qc.ry(pi, 0)",
  cases: transform(1, [["ry", Math.PI, 0]]),
} satisfies Problem;
