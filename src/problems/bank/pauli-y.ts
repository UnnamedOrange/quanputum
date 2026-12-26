import { gateLesson, transform, type Problem } from "../model.ts";

export default {
  id: "pauli-y",
  chapter: "complex",
  order: 60,
  ...gateLesson(["y", 0]),
  review: "phase-s",
  level: "简单",
  title: "Y 门 · 带相位的翻转",
  tags: ["Pauli-Y"],
  goal: "在交换两个振幅时跟踪相反的相位。",
  task: "用 Y 门交换两个基态，使从 |0⟩ 出发的分量获得 i，从 |1⟩ 出发的分量获得 −i。检查 |+⟩ 的输出。",
  concept: {
    question: "两种门都能翻转读数，它们的作用还能不同吗？",
    context:
      "从 |0⟩ 到 |1⟩，只要唯一的非零振幅换了位置，测量结果就会翻转。若输入同时有两项，交换时各自转了多少角度也会影响它们的相对方向。",
    idea: "X 把两项原样交换。Y 在交换时给从 |0⟩ 出发的一项乘 i，给从 |1⟩ 出发的一项乘 −i。原先同向的两支箭头因此变得相反。",
    experiment:
      "把 Y 作用于 |+⟩。|0⟩ 和 |1⟩ 的振幅应分别变成 −i/√2 和 i/√2。它们的大小相同，相位相差多少？",
  },
  check: {
    question: "对 |0⟩ 连续做两次 Y，回到 |0⟩ 时会多出负号吗？",
    answer: "不会。去程乘 i，回程乘 −i，乘积是 1，原振幅也恢复了。",
  },
  hints: [
    "分别考虑原来两项的去向。原来的 |1⟩ 项经过 Y 后来到 |0⟩，带一个 −i。",
    "给 |0⟩、|1⟩ 和 |+⟩ 分别做一次 `qc.y(0)`，比较输出振幅。",
  ],
  explanation: [
    "对两个基态，Y 都使测量结果翻转，i 或 −i 只贡献一个整体相位。",
    "对 |+⟩，提出共同因子 −i 后剩下 |−⟩。这正是它与 X 在叠加态上的区别。",
  ],
  en: {
    title: "Y gate · Flip with phase",
    tags: ["Pauli-Y"],
    goal: "Track opposite phases while exchanging two amplitudes.",
    task: "Use Y to exchange the two basis states. The component from |0⟩ should acquire i and the one from |1⟩ should acquire −i. Inspect the output on |+⟩.",
    concept: {
      question:
        "Can two gates flip the same readings and still act differently?",
      context:
        "On |0⟩, moving its sole nonzero amplitude to |1⟩ is enough to flip the reading. With both terms present, any turns made along the way also affect their relative direction.",
      idea: "X trades the two amplitudes unchanged. Y trades them while multiplying the term from |0⟩ by i and the term from |1⟩ by −i. Arrows that started together now point in opposite directions.",
      experiment:
        "Apply Y to |+⟩. The amplitudes for |0⟩ and |1⟩ should become −i/√2 and i/√2. Their magnitudes match. How far apart are their phases?",
    },
    check: {
      question:
        "Apply Y twice to |0⟩. Does it return with an extra minus sign?",
      answer:
        "No. The first path contributes i and the return contributes −i. Their product is 1, restoring the amplitude.",
    },
    hints: [
      "Track the two original terms separately. The old |1⟩ term moves to |0⟩ with a factor of −i.",
      "Apply `qc.y(0)` separately to |0⟩, |1⟩ and |+⟩ and compare their output amplitudes.",
    ],
    explanation: [
      "For either basis input Y flips the outcome. The factor i or −i contributes only a global phase.",
      "For |+⟩, factoring out −i leaves |−⟩. That is where Y differs from X on a superposition.",
    ],
  },
  equation: String.raw`\begin{aligned}Y\ket0&=i\ket1\\ Y\ket1&=-i\ket0\end{aligned}`,
  solution: "qc.y(0)",
  cases: transform(1, [["y", 0]]),
} satisfies Problem;
