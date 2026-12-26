import { gateLesson, state, type Problem } from "../model.ts";

export default {
  id: "phase-flip",
  chapter: "interference",
  order: 10,
  ...gateLesson(["z", 0]),
  review: "plus",
  level: "简单",
  title: "Z 门 · 相位翻转",
  tags: ["相对相位"],
  goal: "保持测量概率，改变两个振幅之间的符号。",
  task: "将 |+⟩ 与 |−⟩ 互换。输入 |1⟩ 时，测得 1 的概率仍应为 100%。观察振幅的符号。",
  concept: {
    question: "保持两个概率不变，能只改变加态里的加号吗？",
    context:
      "把 |0⟩ 和 |1⟩ 前的振幅分别记作 α 和 β。把非零振幅画成箭头，长度的平方决定概率，方向角叫相位。从正数变成负数，箭头转了半圈，长度没变。",
    idea: "把两个振幅都转过同样的角度，夹角不会变。要把 |+⟩ 变成 |−⟩，只需让 |1⟩ 的振幅转半圈。Z 门保持 |0⟩ 的振幅 α 不变，把 |1⟩ 的振幅 β 变成 −β。两个振幅的相位差叫相对相位。",
    experiment:
      "给 |+⟩ 做一次 Z。比较 |0⟩ 和 |1⟩ 的振幅，只有 |1⟩ 的振幅变号。为什么直接测量时两种读数仍然各占一半？",
  },
  check: {
    question: "给 |1⟩ 加 Z 得到 −|1⟩，为什么这一次负号不影响判定？",
    answer:
      "这里只有一个非零分量。给整个状态乘同一个相位称为整体相位，它不改变任何测量的概率。",
  },
  hints: [
    "先看 |+⟩。两个振幅都是正数，只需要改变 |1⟩ 的振幅符号。",
    "在第 0 位添加 Z，比较两个叠加输入的振幅列。",
  ],
  explanation: [
    "对 |+⟩ 施加 Z 后，|1⟩ 的振幅变成负数，得到 |−⟩。再做一次 Z 就会恢复 |+⟩。",
    "两个叠加态在计算基中的概率都为一半。比较振幅能看到区别，后面还可以用 H 将差别变成确定的测量结果。",
  ],
  en: {
    title: "Z gate · Phase flip",
    tags: ["Relative phase"],
    goal: "Change the relative sign of two amplitudes while keeping their measurement probabilities.",
    task: "Exchange |+⟩ and |−⟩. On input |1⟩ the probability of measuring 1 should remain 100%. Inspect the signs of the amplitudes.",
    concept: {
      question:
        "How can we change the plus sign while keeping both probabilities?",
      context:
        "Call the amplitudes of |0⟩ and |1⟩ α and β. Draw each nonzero amplitude as an arrow. Its length squared gives the probability. Its angle is the phase. Changing a positive number to a negative one turns the arrow halfway around without changing its length.",
      idea: "Turning both amplitudes through the same angle leaves their separation unchanged. To turn |+⟩ into |−⟩, rotate the amplitude for |1⟩ by half a turn. Z keeps the amplitude α for |0⟩ and negates the amplitude β for |1⟩. The difference in their angles is the relative phase.",
      experiment:
        "Apply Z to |+⟩. Compare the amplitudes for |0⟩ and |1⟩. Only the latter changes sign. Why are both outcomes still equally likely in a direct measurement?",
    },
    check: {
      question:
        "Z takes |1⟩ to −|1⟩. Why does the minus sign make no difference to this verdict?",
      answer:
        "Only one component is nonzero. Multiplying the entire state by a common phase gives a global phase, which leaves every measurement probability unchanged.",
    },
    hints: [
      "In |+⟩ both amplitudes are positive. Only the amplitude for |1⟩ should change sign.",
      "Apply Z to qubit 0 and compare the amplitude columns for the two superpositions.",
    ],
    explanation: [
      "On input |+⟩, Z negates the amplitude for |1⟩ to produce |−⟩. Applying Z again restores |+⟩.",
      "Both superpositions give two equal computational basis probabilities. The amplitudes reveal their difference. H can turn this difference into a definite outcome.",
    ],
  },
  equation: String.raw`Z(\alpha\ket0+\beta\ket1)=\alpha\ket0-\beta\ket1`,
  solution: "qc.z(0)",
  cases: [
    state(1, [["z", 0]], 0, [["h", 0]], "|+⟩"),
    state(1, [["z", 0]], 1, [["h", 0]], "|−⟩"),
    state(1, [["z", 0]], 1),
  ],
} satisfies Problem;
