import { gateLesson, transform, type Problem } from "../model.ts";

export default {
  id: "rx-i",
  chapter: "rotation",
  order: 60,
  ...gateLesson(["rx", Math.PI / 2, 0]),
  review: "root-x",
  level: "简单",
  title: "RX 门 · 绕 X 轴旋转",
  tags: ["布洛赫球", "复振幅"],
  goal: "比较绕 X 轴和 Y 轴旋转相同角度的结果。",
  task: "用 RX 沿正方向旋转 π/2。将 |0⟩ 变为 |−i⟩，将 |1⟩ 变为与 |+i⟩ 等价的态，并保持 |+⟩ 的相对相位。",
  concept: {
    question: "同样转到赤道，怎样让 |1⟩ 的振幅指向虚轴？",
    context:
      "从 |0⟩ 出发，无论 RY 转多远，两个振幅都是实数。要得到 |−i⟩，除了等长，还要让 |1⟩ 的振幅相对 |0⟩ 的振幅顺时针转过四分之一圈。需要换一条经过赤道的路线。",
    idea: "绕 X 轴旋转，半角仍决定长度，但 RX 给正弦项多乘一个 −i。取正的四分之一圈时，两项等长，|1⟩ 的振幅指向负虚轴。",
    experiment:
      "对 |0⟩ 分别做 RX(π/2) 和 RX(−π/2)。两种输出都给出各半的概率，|1⟩ 的振幅却分别为 −i/√2 和 +i/√2。",
  },
  check: {
    question: "把 π/2 改成 −π/2 后，|0⟩ 的测量概率或相位有哪些变化？",
    answer: "概率仍各为一半。|1⟩ 的振幅从负虚数变为正虚数，得到 |+i⟩。",
  },
  hints: [
    "先对 |0⟩ 操作。输出中 |1⟩ 的振幅应指向负虚轴，角度的正负会直接改变它。",
    "给第 0 位施加角度为 π/2 的 RX。输入为 |+⟩ 时，两个输出振幅是否同相？",
  ],
  explanation: [
    "正的 π/2 给出 1/√2 与 −i/√2 两个振幅，形成 |−i⟩。",
    "|+⟩ 对应布洛赫球的正 X 轴方向。绕这条轴旋转只会带来整体相位，两个振幅仍相等。",
  ],
  en: {
    title: "RX gate · Rotate about X",
    tags: ["Bloch sphere", "Complex amplitudes"],
    goal: "Compare rotations through the same angle about the X and Y axes.",
    task: "Use RX for a positive π/2 turn. Take |0⟩ to |−i⟩ and |1⟩ to |+i⟩ up to global phase. Preserve the relative phase of |+⟩.",
    concept: {
      question:
        "How can we reach the equator with an imaginary amplitude for |1⟩?",
      context:
        "Starting at |0⟩, RY always leaves both amplitudes real. For |−i⟩ they must have equal lengths with the amplitude for |1⟩ a quarter turn clockwise from that for |0⟩. We need a different route to the equator.",
      idea: "Rotate about X. The half-angle still sets the lengths, but RX multiplies the sine term by −i. A positive quarter turn makes the lengths equal and points the amplitude for |1⟩ down the imaginary axis.",
      experiment:
        "Apply RX(π/2) and RX(−π/2) separately to |0⟩. Both give equal probabilities, but the amplitudes for |1⟩ are −i/√2 and +i/√2 respectively.",
    },
    check: {
      question:
        "What changes in the probabilities and phase for input |0⟩ if π/2 becomes −π/2?",
      answer:
        "The probabilities remain one half each. The amplitude for |1⟩ changes from negative imaginary to positive imaginary, producing |+i⟩.",
    },
    hints: [
      "Test the input |0⟩ first. The output amplitude for |1⟩ should point down the imaginary axis. The sign of the angle determines the direction.",
      "Apply RX with angle π/2 to qubit 0. For input |+⟩, do the two output amplitudes have the same phase?",
    ],
    explanation: [
      "Positive π/2 gives amplitudes 1/√2 and −i/√2, producing |−i⟩.",
      "The state |+⟩ lies along the positive X axis of the Bloch sphere. Rotating about that axis adds only global phase. Both amplitudes remain equal.",
    ],
  },
  equation: String.raw`\begin{aligned}R_x(\theta)\ket0&=\cos\frac{\theta}2\ket0\\&\quad-i\sin\frac{\theta}2\ket1\end{aligned}`,
  starter: "qc.rx(-pi / 2, 0)",
  solution: "qc.rx(pi / 2, 0)",
  cases: transform(1, [["rx", Math.PI / 2, 0]]),
} satisfies Problem;
