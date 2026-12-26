import { gateLesson, state, type Problem } from "../model.ts";

export default {
  id: "phase-p",
  chapter: "angles",
  order: 10,
  ...gateLesson(["p", Math.PI / 3, 0]),
  review: "phase-t",
  level: "简单",
  title: "P 门 · 任意相位",
  tags: ["连续相位"],
  goal: "指定任意角度，单独旋转 |1⟩ 的振幅。",
  task: "用一个 P 门，让 |1⟩ 分量相对 |0⟩ 增加 π/3，也就是 60° 的相位。两个输入的起始相位不同。",
  concept: {
    question: "想精确地转过 60°，固定角度的门够用吗？",
    context:
      "S 每次转 90°，T 每次转 45°。只把这些门和逆门串在一起，总角度总是 45° 的整数倍。60° 不在这些角度里。",
    idea: String.raw`把角度本身作为参数，得到相位门 P。它保留 |0⟩ 的振幅，给 |1⟩ 的振幅乘 $e^{i\theta}$。一整圈是 2π，60° 占六分之一圈，所以角度取 π/3。`,
    experiment:
      "分别把 P(π/3) 作用于加态和减态。|1⟩ 的相位应分别从 0° 变到 60°、从 180° 变到 240°，两者始终相差半圈。",
  },
  check: {
    question: "P 取什么角度时与 Z 完全相同？",
    answer:
      "π。此时 |1⟩ 的振幅乘以 −1，|0⟩ 的振幅不变。再多转一整圈也得到同一结果。",
  },
  hints: [
    "比较 60° 与整圈 360°。需要整圈的六分之一。",
    "一整圈是 2π，所需角度为 `pi / 3`，写在目标位之前。",
  ],
  explanation: [
    "输入 |+⟩ 时，|1⟩ 的振幅原来沿正实轴，施加 P 后相位变为 π/3。",
    "在 |−⟩ 输入上，原来的相位是 π，增加同样的 π/3 后得到 4π/3。改变的是相位增量。",
  ],
  en: {
    title: "P gate · Arbitrary phase",
    tags: ["Continuous phase"],
    goal: "Choose any angle to rotate the amplitude of |1⟩ alone.",
    task: "Use one P gate to add π/3, or 60°, to the phase of |1⟩ relative to |0⟩. The two inputs have different starting phases.",
    concept: {
      question: "Can fixed phase steps give us exactly 60°?",
      context:
        "S turns by 90° and T by 45°. A sequence made only of these phase gates and their inverses always turns through a multiple of 45°. That misses 60°.",
      idea: String.raw`Make the angle a parameter. The phase gate P keeps the |0⟩ amplitude and multiplies the |1⟩ amplitude by $e^{i\theta}$. A full turn is 2π. A sixth of a turn, 60°, is π/3.`,
      experiment:
        "Apply P(π/3) to plus and minus separately. The phase of |1⟩ should move from 0° to 60° for plus and from 180° to 240° for minus, staying half a turn apart.",
    },
    check: {
      question: "At what angle does P exactly equal Z?",
      answer:
        "At π. The amplitude for |1⟩ picks up a factor of −1 and the amplitude for |0⟩ stays fixed. An extra full turn gives the same result.",
    },
    hints: [
      "Compare 60° with a full 360° turn. You need one sixth of a turn.",
      "A full turn is 2π. Use `pi / 3` before the target index.",
    ],
    explanation: [
      "For |+⟩ the amplitude for |1⟩ starts on the positive real axis and ends with phase π/3.",
      "For |−⟩ the initial phase is π. Adding π/3 gives 4π/3. The gate supplies the same increment in both cases.",
    ],
  },
  equation: String.raw`P(\theta)=\operatorname{diag}(1,e^{i\theta})`,
  starter: "qc.p(pi / 2, 0)",
  solution: "qc.p(pi / 3, 0)",
  cases: [
    state(1, [["p", Math.PI / 3, 0]], 0, [["h", 0]], "|+⟩"),
    state(1, [["p", Math.PI / 3, 0]], 1, [["h", 0]], "|−⟩"),
  ],
} satisfies Problem;
