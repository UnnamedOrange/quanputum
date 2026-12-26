import { state, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Work back from a probability to the required rotation angle.",
    check: {
      question:
        "Suppose the probability of 1 should be 3/4 with both amplitudes positive. Which angle works?",
      answer:
        "The amplitude for |1⟩ must be √3/2, so choose a half-angle of 60°. Doubling it gives a gate angle of 120°, or 2π/3.",
    },
    title: "Target measurement probability",
    tags: ["RY", "Parameters"],
    task: String.raw`Starting at $\ket{0}$, make the probability of 1 equal to 1/4. Both amplitudes must be positive real numbers.`,
    concept: {
      question: "Which angle makes 1 occur one quarter of the time?",
      context:
        "Probability is the squared magnitude of an amplitude. Work backward. A probability of 1/4 and a positive amplitude require an amplitude for |1⟩ of 1/2. A quarter turn of the gate itself would give 50%.",
      idea: String.raw`When RY acts on |0⟩, the amplitude for |1⟩ is $\sin(\theta/2)$. The symbol $\bra{1}$ picks out that term. An angle with sine 1/2 is 30°. That is the half-angle, so double it to get the gate angle.`,
      experiment:
        "Compare the probabilities of 0 and 1. The amplitude for |1⟩ should be 0.5, giving probability 25%. The probability of 0 should be 75%, with both amplitudes positive.",
    },
    hints: [
      String.raw`Solve $\sin(\theta/2)=1/2$.`,
      String.raw`The half angle is $\pi/6$, so pass $\pi/3$ to ry.`,
    ],
    explanation: [
      String.raw`Angles are in radians. At $\theta=\pi/3$ the amplitudes are $\sqrt{3}/2$ and 1/2.`,
      String.raw`Using $-\pi/3$ gives the same probabilities but the amplitude for |1⟩ has the wrong sign.`,
    ],
  },
  id: "bias",
  explore: {
    inputs: ["|0⟩"],
    options: [
      { label: "30°", ops: [["ry", Math.PI / 6, 0]] },
      { label: "60°", ops: [["ry", Math.PI / 3, 0]] },
      { label: "90°", ops: [["ry", Math.PI / 2, 0]] },
    ],
    focus: [
      "先找到振幅 0.5，再读它对应的概率。角度增加一倍，概率也会增加一倍吗？",
      "Find amplitude 0.5 and read its probability. Does doubling the angle double the chance of 1?",
    ],
  },
  chapter: "rotation",
  order: 30,
  goal: "从给定概率反推所需旋转角。",
  check: {
    question:
      "若把要求改成测得 1 的概率为 3/4，仍要两个振幅为正，角度可以取多少？",
    answer:
      "|1⟩ 的振幅需要 √3/2，半角取 60°。将它翻倍，RY 的角度就是 120°，即 2π/3。",
  },
  review: "quarter-turn",
  starter: "qc.ry(pi / 2, 0)",
  title: "指定测量概率",
  level: "简单",
  tags: ["RY", "参数化"],
  allowed: ["ry"],
  budget: 1,
  task: String.raw`从 $\ket{0}$ 出发，使测得 1 的概率为 1/4，且两个振幅都为正实数。`,
  concept: {
    question: "想让 1 只出现四分之一，角度该从哪里算起？",
    context:
      "概率来自振幅大小的平方。先倒推，概率为 1/4、振幅还要为正，就需要 |1⟩ 的振幅为 1/2。把角度直接取成四分之一圈会得到 50%。",
    idea: String.raw`对 |0⟩ 施加 RY 后，|1⟩ 的振幅是 $\sin(\theta/2)$。公式中 $\bra{1}$ 就是取出这一项。正弦等于 1/2 的一个角是 30°，这是半角，门接收的角度要再乘 2。`,
    experiment:
      "比较读数 0 和 1 的概率。|1⟩ 的振幅应为 0.5，对应概率为 25%。读到 0 的概率应为 75%，两个振幅都应为正。",
  },
  hints: [
    String.raw`令 $\sin(\theta/2)=1/2$。`,
    String.raw`$\theta/2=\pi/6$，所以传给 ry 的是 $\pi/3$。`,
  ],
  explanation: [
    String.raw`角度单位是弧度。$\theta=\pi/3$ 时，振幅依次为 $\sqrt{3}/2$ 和 1/2。`,
    String.raw`$-\pi/3$ 产生同样的概率，却使 |1⟩ 的振幅带负号，与要求的相对相位不符。`,
  ],
  equation: String.raw`\Pr(1)=\left|\bra{1}R_y(\theta)\ket{0}\right|^2=\frac14`,
  solution: "qc.ry(pi / 3, 0)",
  cases: [state(1, [["ry", Math.PI / 3, 0]])],
} satisfies Problem;
