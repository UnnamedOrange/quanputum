import { gateLesson, transform, type Problem } from "../model.ts";

export default {
  id: "root-x",
  chapter: "roots",
  order: 50,
  ...gateLesson(["sx", 0]),
  review: "t-pair",
  level: "简单",
  title: "√X 门 · 半次翻转",
  tags: ["SX", "门的平方根"],
  goal: "辨别 √X 与 H 产生的不同相对相位。",
  task: "用一次 √X。输入 |0⟩ 时得到公式中的叠加态，输入 |1⟩ 时交换两个振幅，输入 |+⟩ 时保持原态。",
  concept: {
    question: "能把一次确定的翻转拆成完全相同的两步吗？",
    context:
      "两次 X 会回到原点，两次 H 也会回到原点。第一步把概率分成两半还不够。第二步必须让回到原处的两项抵消，把全部概率送到另一行。",
    idea: "把连续做两次等于 X 的门记作 √X。对 |0⟩ 用一次，两个振幅是 (1+i)/2 和 (1−i)/2，长度相等，方向分别为 45° 和 −45°。这个角度差决定了下一次干涉的结果。",
    experiment:
      "把 √X 作用于 |0⟩，验证两种结果各占 50%，两个振幅的虚部互为相反数。给 |+⟩ 做同一个门，两个相等的实振幅是否仍然保持不变？",
  },
  check: {
    question: "H 和 √X 都使 |0⟩ 产生等概率测量结果，它们制备的态相同吗？",
    answer:
      "不同。H 产生的两个振幅同相，对 |0⟩ 施加 √X 后，|1⟩ 的振幅比 |0⟩ 的振幅落后 π/2。",
  },
  hints: [
    "观察两个振幅的实部与虚部。实部相同，虚部的符号相反。",
    "Qiskit 把 √X 称作 `sx`。在第 0 位调用一次。",
  ],
  explanation: [
    "两个振幅的实部均为 1/2，虚部大小也是 1/2，因此各自的概率为 1/4 + 1/4。",
    "对于 |+⟩，每个输出都同时接收原来两项的贡献，虚部正好相消，留下原先的两个正振幅。",
  ],
  en: {
    title: "√X gate · Half a flip",
    tags: ["SX", "Square root"],
    goal: "Distinguish the relative phases produced by √X and H.",
    task: "Apply √X once. For |0⟩ prepare the state in the formula, for |1⟩ exchange its two amplitudes, and for |+⟩ preserve the input.",
    concept: {
      question: "Can we split a definite flip into two identical steps?",
      context:
        "Two X gates return to the start, as do two H gates. Splitting the probabilities evenly in the first step is insufficient. The second step must cancel the paths back to the starting row and send all probability to the other.",
      idea: "Call a gate that produces X when applied twice a square root of X. On |0⟩, one √X gives amplitudes (1+i)/2 and (1−i)/2. They have equal lengths and angles of 45° and −45°. This angle difference determines the next interference.",
      experiment:
        "Apply √X to |0⟩ and verify that the two outcomes have equal probabilities and the imaginary parts are opposites. Does the same gate preserve both equal real amplitudes of |+⟩?",
    },
    check: {
      question:
        "H and √X both give equal measurement probabilities from |0⟩. Do they prepare the same state?",
      answer:
        "No. The amplitudes after H are in phase. After √X on |0⟩, the amplitude for |1⟩ trails that for |0⟩ by π/2.",
    },
    hints: [
      "Inspect the real and imaginary parts. The real parts agree and the imaginary signs are opposite.",
      "Qiskit names √X `sx`. Apply it once to qubit 0.",
    ],
    explanation: [
      "Both real parts are 1/2 and the imaginary parts have magnitude 1/2, so each probability is 1/4 + 1/4.",
      "For |+⟩ both input terms contribute to each output. Their imaginary parts cancel, leaving the original positive amplitudes.",
    ],
  },
  equation: String.raw`\begin{aligned}\sqrt X\ket0&=\frac{1+i}{2}\ket0\\&\quad+\frac{1-i}{2}\ket1\end{aligned}`,
  solution: "qc.sx(0)",
  cases: transform(1, [["sx", 0]]),
} satisfies Problem;
