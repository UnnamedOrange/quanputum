import { gateLesson, state, type Problem } from "../model.ts";

export default {
  id: "undo-t",
  chapter: "roots",
  order: 20,
  ...gateLesson(["tdg", 0]),
  review: "phase-t",
  level: "简单",
  title: "T† 门 · 减去 π/4",
  tags: ["逆门", "Tdg"],
  goal: "从两个不同的初始方向减去相同的相位角。",
  task: "第一个输入的相对相位是 π/4，第二个是 π/2。用一个 T† 把它们分别变成 0 和 π/4。",
  concept: {
    question: "两个起点不同的相位，怎样同时退回 45°？",
    context:
      "观察 |1⟩ 的振幅。第一个用例需要从 45° 回到 0°，另一个用例需要从 90° 回到 45°。目标方向不同，要减去的角度却相同。",
    idea: "选择 T 的逆门 T†。它给 |1⟩ 项乘上角度为 −π/4 的单位复数。这样每个输入的相对相位都减去 π/4，两个用例之间原有的角度差得以保留。",
    experiment:
      "比较两个输入下 |1⟩ 的振幅。第一例的虚部应该消失，第二例的实部与虚部应相等且为正。",
  },
  check: {
    question: "T† 作用在 |+⟩ 上，|1⟩ 的振幅虚部是正还是负？",
    answer: "为负。从正实轴顺时针转 π/4，振幅落在第四象限。",
  },
  hints: [
    "对于第一个输入，目标是精确撤销制备中的 T。",
    "T 的逆门名为 `tdg`。第二个用例的输出仍应带有虚部。",
  ],
  explanation: [
    "第一个输入的相位角为 π/4，加上 −π/4 得到零，恢复 |+⟩。",
    "第二个输入的相位角为 π/2，减去 π/4 以后，|1⟩ 的振幅是 (1+i)/2。",
  ],
  en: {
    title: "T† gate · Subtract π/4",
    tags: ["Inverse gate", "Tdg"],
    goal: "Subtract the same phase angle from two different starting points.",
    task: "The first input has relative phase π/4 and the second has π/2. Use one T† to bring them to 0 and π/4 respectively.",
    concept: {
      question: "How do we move two different phases back by 45°?",
      context:
        "The first case needs to go from 45° to 0°, the second from 90° to 45°. Although the destinations differ, the required change is identical.",
      idea: "Choose T†, the inverse of T. It multiplies the |1⟩ term by a unit complex number at −π/4. Each relative phase decreases by π/4, preserving the angle between the cases.",
      experiment:
        "Compare the amplitudes for |1⟩ across the two inputs. Its imaginary part should vanish in the first case. In the second the real and imaginary parts should be equal and positive.",
    },
    check: {
      question:
        "After T† on |+⟩, is the imaginary part of the amplitude for |1⟩ positive or negative?",
      answer:
        "Negative. Turning clockwise by π/4 from the positive real axis takes the amplitude into the fourth quadrant.",
    },
    hints: [
      "For the first input, undo the T in its preparation exactly.",
      "The inverse of T is named `tdg`. The second case should still have an imaginary component.",
    ],
    explanation: [
      "The first input has phase π/4. Adding −π/4 restores zero phase and gives |+⟩.",
      "The second input starts at π/2. Subtracting π/4 leaves the amplitude for |1⟩ at (1+i)/2.",
    ],
  },
  equation: String.raw`T^\dagger=\operatorname{diag}(1,e^{-i\pi/4})`,
  solution: "qc.tdg(0)",
  cases: [
    state(
      1,
      [["tdg", 0]],
      0,
      [
        ["h", 0],
        ["t", 0],
      ],
      "T|+⟩",
    ),
    state(
      1,
      [["tdg", 0]],
      0,
      [
        ["h", 0],
        ["s", 0],
      ],
      "|+i⟩",
    ),
  ],
} satisfies Problem;
