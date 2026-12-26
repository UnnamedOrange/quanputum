import { gateLesson, state, type Problem } from "../model.ts";

export default {
  id: "phase-s",
  chapter: "complex",
  order: 10,
  ...gateLesson(["s", 0]),
  review: "phase-flip",
  level: "简单",
  title: "S 门 · 四分之一圈",
  tags: ["复振幅"],
  goal: "用虚数单位 i 表示振幅的四分之一圈旋转。",
  task: "让 |1⟩ 项的振幅乘以 i，保持 |0⟩ 项不变。输入 |+⟩ 时应得到 |+i⟩，输入 |−⟩ 时应得到 |−i⟩。",
  concept: {
    question: "Z 让振幅转半圈，能只转一半的角度吗？",
    context:
      "正负号能表示向右和向左。把振幅画在平面上，就还能表示向上、向下等方向。水平坐标叫实部，竖直坐标叫虚部。这样的数叫复数。向右的单位箭头是 1，向上的是 i。",
    idea: "乘 i 相当于逆时针转四分之一圈。连转两次，1 先变成 i，再变成 −1，所以 i² = −1。S 门只给 |1⟩ 的振幅乘 i，|0⟩ 的振幅留在原处。",
    experiment:
      "给 |+⟩ 和 |−⟩ 分别做一次 S。|1⟩ 的振幅应分别从正实数变成正虚数、从负实数变成负虚数，大小保持不变。",
  },
  check: {
    question: "从加态出发连做三次 S，|1⟩ 的振幅会指向哪里？",
    answer: "从右方依次转向上、左、下。三个 i 的乘积是 −i，所以得到 |−i⟩。",
  },
  hints: [
    "与 Z 比较。Z 让 |1⟩ 的振幅转半圈，这里只需转四分之一圈。",
    "给第 0 位施加 S，检查 |1⟩ 项的虚部在两种输入下的符号。",
  ],
  explanation: [
    "输入 |+⟩ 时，|1⟩ 的振幅由正实数变成正虚数，得到 |+i⟩。",
    "输入 |−⟩ 时，|1⟩ 的振幅起初为负实数，逆时针旋转后成为负虚数，得到 |−i⟩。",
  ],
  en: {
    title: "S gate · Quarter turn",
    tags: ["Complex amplitudes"],
    goal: "Represent a quarter turn of an amplitude with the imaginary unit i.",
    task: "Multiply the amplitude of |1⟩ by i and preserve that of |0⟩. Take |+⟩ to |+i⟩ and |−⟩ to |−i⟩.",
    concept: {
      question: "Can we turn an amplitude through half the angle of Z?",
      context:
        "Positive and negative numbers point right and left. On a plane we can also point up, down or anywhere in between. The horizontal and vertical coordinates are the real and imaginary parts of a complex number. The unit arrow to the right is 1 and the one pointing up is i.",
      idea: "Multiplication by i makes a quarter turn counterclockwise. Two turns take 1 to i and then to −1, so i² = −1. S multiplies just the |1⟩ amplitude by i and leaves the |0⟩ amplitude alone.",
      experiment:
        "Apply S to |+⟩ and |−⟩ separately. The amplitude for |1⟩ moves from the positive real axis to the positive imaginary axis for plus, and from the negative real axis to the negative imaginary axis for minus. Its magnitude stays fixed.",
    },
    check: {
      question:
        "Starting in plus, where will the amplitude for |1⟩ point after three S gates?",
      answer:
        "From the right it turns up, left and then down. Three factors of i multiply to −i, so the result is |−i⟩.",
    },
    hints: [
      "Compare this with Z. Z turns the amplitude for |1⟩ halfway around. Here you need only a quarter turn.",
      "Apply S to qubit 0 and check the sign of the imaginary part of the |1⟩ amplitude for both inputs.",
    ],
    explanation: [
      "For |+⟩ the amplitude for |1⟩ goes from positive real to positive imaginary, giving |+i⟩.",
      "For |−⟩ the amplitude for |1⟩ starts negative real. A counterclockwise quarter turn makes it negative imaginary, giving |−i⟩.",
    ],
  },
  equation: String.raw`\begin{gathered}i^2=-1\\[3pt]S\ket{+}=\frac{\ket0+i\ket1}{\sqrt2}\end{gathered}`,
  solution: "qc.s(0)",
  cases: [0, 1].map((b) =>
    state(1, [["s", 0]], b, [["h", 0]], b ? "|−⟩" : "|+⟩"),
  ),
} satisfies Problem;
