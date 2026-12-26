import { gateLesson, transform, type Problem } from "../model.ts";

export default {
  id: "turn-z",
  chapter: "angles",
  order: 30,
  ...gateLesson(["rz", Math.PI / 3, 0]),
  review: "phase-p",
  level: "简单",
  title: "RZ 门 · 绕 Z 轴旋转",
  tags: ["整体相位", "Z 轴"],
  goal: "把相对转角拆成方向相反的两个半角。",
  task: "用 RZ 让 |1⟩ 相对 |0⟩ 的相位增加 π/3。对于输入 |+⟩，比较 RZ 和 P 在相同角度下的两个输出振幅。",
  concept: {
    question: "想让两个振幅的相位相差 60°，一定要让 |0⟩ 的振幅保持不动吗？",
    context:
      "P 把整个角度都加到 |1⟩ 的振幅上。相对相位只取决于两个角度之差。让 |0⟩ 的振幅后退 30°，让 |1⟩ 的振幅前进 30°，相对相位也会增加 60°。",
    idea: "这正是绕 Z 轴旋转的 RZ。给定角度 θ，两个振幅分别转 −θ/2 和 +θ/2。把结果与 P(θ) 对照，所有振幅只是一起多转了 −θ/2，属于整体相位。",
    experiment:
      "把 RZ(π/3) 作用于 |+⟩。两个振幅的相位应分别为 −30° 和 +30°。它们的虚部等大反号，读数 0 和 1 的概率仍然各占一半。",
  },
  check: {
    question: "从 |+⟩ 出发，RZ(π/3) 与 P(π/3) 的两个振幅逐项完全相同吗？",
    answer:
      "逐项相差共同因子 $e^{-i\\pi/6}$。单独使用时，这个整体相位不会改变判定。",
  },
  hints: [
    "写下 −π/6 与 π/6，计算它们的差。",
    "门的参数是两个分量最终增加的相对角度，给 RZ 传入 π/3。",
  ],
  explanation: [
    "输入 |+⟩ 时，|0⟩ 和 |1⟩ 的振幅相位分别为 −π/6 和 π/6。两个振幅的大小都不变。",
    "从 RZ 两个对角元中提出 $e^{-i\\theta/2}$ 后，剩下 1 和 $e^{i\\theta}$，恰好是 P 门。",
  ],
  en: {
    title: "RZ gate · Rotate about Z",
    tags: ["Global phase", "Z axis"],
    goal: "Split a relative rotation into two opposite half angles.",
    task: "Use RZ to increase the phase of |1⟩ relative to |0⟩ by π/3. For input |+⟩, compare the output amplitudes of RZ and P at the same angle.",
    concept: {
      question:
        "Must the phase of |0⟩ stay fixed to create a 60° relative phase?",
      context:
        "P adds the entire angle to the phase of |1⟩. Only the difference between the two phases matters here. Turning the amplitude for |0⟩ back by 30° and that for |1⟩ forward by 30° also increases the difference by 60°.",
      idea: "That symmetric change is the Z-axis rotation RZ. For angle θ the two amplitudes turn by −θ/2 and +θ/2. Compared with P(θ), all amplitudes have an extra common turn of −θ/2, a global phase.",
      experiment:
        "Apply RZ(π/3) to |+⟩. The phases should be −30° and +30°. The imaginary parts are equal and opposite, and both outcomes remain equally likely.",
    },
    check: {
      question:
        "Starting at |+⟩, are the amplitudes after RZ(π/3) and P(π/3) identical term by term?",
      answer:
        "They differ by a common factor $e^{-i\\pi/6}$. As a standalone operation this global phase leaves the verdict unchanged.",
    },
    hints: [
      "Write down −π/6 and π/6 and calculate their difference.",
      "Pass the full relative angle π/3 to RZ.",
    ],
    explanation: [
      "For input |+⟩ the phases of the amplitudes for |0⟩ and |1⟩ end at −π/6 and π/6 respectively. Their magnitudes stay fixed.",
      "Factoring $e^{-i\\theta/2}$ out of both diagonal entries of RZ leaves 1 and $e^{i\\theta}$, precisely the entries of P.",
    ],
  },
  equation: String.raw`R_z(\theta)=\operatorname{diag}(e^{-i\theta/2},e^{i\theta/2})`,
  starter: "qc.rz(pi / 2, 0)",
  solution: "qc.rz(pi / 3, 0)",
  cases: transform(1, [["rz", Math.PI / 3, 0]]),
} satisfies Problem;
