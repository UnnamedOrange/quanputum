import { gateLesson, transform, type Problem } from "../model.ts";

export default {
  id: "controlled-rz",
  chapter: "controlled-angles",
  order: 60,
  ...gateLesson(["crz", Math.PI / 2, 0, 1]),
  review: "turn-z",
  level: "简单",
  title: "CRZ 门 · 受控 Z 轴旋转",
  tags: ["受控旋转", "半角"],
  goal: "只在选定分支内让两个振幅沿相反方向旋转。",
  task: "用右位控制左位的 RZ，令 |01⟩ 项转过 −π/4，|11⟩ 项转过 π/4，其余分量保持不变。",
  concept: {
    question: "要让两项向相反方向各转 45°，角度应填多少？",
    context:
      "01 和 11 的右位都为 1，左位分别为 0 和 1。要保留 00 和 10，可以用右位筛选分支。分支内部，两项转角的差是 45° 减去 −45°，一共 90°。",
    idea: "让左位接受受控的 RZ。它把参数拆成一个负半角和一个正半角。门需要的是两者之差，单支箭头要转的角度只占一半。",
    experiment:
      "以 |++⟩ 为输入。01 和 11 的振幅应分别带有负虚部和正虚部，而 00 和 10 的振幅仍是实数。",
  },
  check: {
    question: "如果换成同角度的 CP，|01⟩ 的相位会增加多少？",
    answer:
      "零。CP 仅改变 |11⟩，而 CRZ 还会给激活分支中目标为 0 的项附加相位。",
  },
  hints: [
    "用 |++⟩ 输入观察四个振幅。目标的两个转角差是 π/2。",
    "传给 CRZ 的角度是两项之间的转角差，控制位和目标位依次为 0 和 1。",
  ],
  explanation: [
    "右位是 0 的 |00⟩、|10⟩ 两项不变。其余两项按目标位的取值获得相反的半角。",
    "θ = π/2 时，|01⟩ 获得 −π/4，|11⟩ 获得 π/4，正好满足要求。",
  ],
  en: {
    title: "CRZ gate · Controlled Z rotation",
    tags: ["Controlled rotation", "Half angles"],
    goal: "Rotate two amplitudes in opposite directions within a selected branch.",
    task: "Use the right wire to control RZ on the left. Rotate the |01⟩ term by −π/4 and the |11⟩ term by π/4, keeping all others fixed.",
    concept: {
      question: "Which angle turns two terms by 45° in opposite directions?",
      context:
        "Rows 01 and 11 share a right digit of 1 and have different left digits. Selecting that right digit leaves 00 and 10 alone. Within the branch the required angle difference is 45° minus −45°, a total of 90°.",
      idea: "Apply a controlled RZ to the left qubit. It splits its parameter into a negative and a positive half-angle. The parameter is the difference between the two turns, twice the angle of either arrow.",
      experiment:
        "For input |++⟩, the imaginary parts of the 01 and 11 amplitudes should be negative and positive respectively. The amplitudes for 00 and 10 should remain real.",
    },
    check: {
      question:
        "If CP used the same angle, how much phase would it add to |01⟩?",
      answer:
        "Zero. CP affects only |11⟩. CRZ also changes the active term with target 0.",
    },
    hints: [
      "Inspect all four amplitudes on |++⟩. The requested rotations differ by π/2.",
      "Pass the difference between those angles to CRZ, followed by control 0 and target 1.",
    ],
    explanation: [
      "The terms |00⟩ and |10⟩ have right bit 0 and stay unchanged. The others receive opposite half angles based on the target value.",
      "With θ = π/2 the |01⟩ term receives −π/4 and |11⟩ receives π/4, as required.",
    ],
  },
  equation: String.raw`\begin{aligned}\ket{01}&\to e^{-i\theta/2}\ket{01}\\\ket{11}&\to e^{i\theta/2}\ket{11}\end{aligned}`,
  starter: "qc.crz(pi, 0, 1)",
  solution: "qc.crz(pi / 2, 0, 1)",
  cases: transform(2, [["crz", Math.PI / 2, 0, 1]]),
} satisfies Problem;
