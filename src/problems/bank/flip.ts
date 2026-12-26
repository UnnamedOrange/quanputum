import { transform, type Problem } from "../model.ts";

export default {
  id: "flip",
  explore: {
    inputs: ["|0⟩", "|1⟩", "|+⟩"],
    options: [
      { label: "X", ops: [["x", 0]] },
      { label: "Y", ops: [["y", 0]] },
    ],
    focus: [
      "先在两个极点比较 X 和 Y，再换成加态。哪次比较可以区分两根旋转轴？",
      "Compare X and Y at the poles, then try plus. Which input reveals the different axes?",
    ],
  },
  chapter: "complex",
  order: 70,
  review: "pauli-y",
  level: "简单",
  allowed: ["x", "y", "z", "h"],
  budget: 1,
  title: "只交换振幅",
  tags: ["Pauli-X", "相对相位"],
  goal: "用叠加输入区分会翻转基态的两种门。",
  task: "实现一次保留相对符号的翻转。对 |0⟩ 和 |1⟩ 交换位置，对任意叠加态只交换两个振幅。",
  concept: {
    question: "怎样检验一次翻转有没有悄悄改掉相对相位？",
    context:
      "分别输入 |0⟩ 和 |1⟩ 时，每次都只有一个非零振幅。X 和 Y 都能把它移到另一行。单看这两个输入，无法比较两条路径的相位。",
    idea: "让两条路径同时出现。|+⟩ 的两个振幅相等且同向，纯交换之后还应同向。若它们变为反向，操作就在搬运振幅时额外引入了相对负号。",
    experiment:
      "分别把 X 和 Y 作用于 |+⟩。两个输出的直接测量概率都是各半。比较两个振幅的相位，哪一个门能让它们保持同相？",
  },
  check: {
    question: "哪种门能让前两个用例通过，却在第三个用例失败？",
    answer: "Y。它引入两个方向相反的相位，|+⟩ 在忽略整体相位后会变为 |−⟩。",
  },
  hints: [
    "先排除不会交换两个基态的 H 和 Z，再检查剩下两种门的相位。",
    "比较 X 与 Y 作用在 |+⟩ 上的振幅，选择让相等的振幅仍相等的门。",
  ],
  explanation: [
    "X 把 |0⟩ 的振幅送到 |1⟩，把 |1⟩ 的振幅送回 |0⟩，途中没有附加相位。",
    "因此它对两个基态都完成翻转，又保持 |+⟩ 不变。Y 在最后一个用例中给出正交的输出，保真度为零。",
  ],
  en: {
    title: "Exchange amplitudes only",
    tags: ["Pauli-X", "Relative phase"],
    goal: "Use a superposition to tell two basis-flipping gates apart.",
    task: "Implement a flip that preserves relative signs. Exchange |0⟩ with |1⟩ and simply swap the two amplitudes of any superposition.",
    concept: {
      question: "How can we detect a hidden phase change during a flip?",
      context:
        "Each basis input, |0⟩ or |1⟩, has only one nonzero amplitude. Both X and Y move it to the other row. Separate basis tests cannot compare the phases of the two paths.",
      idea: "Put both paths in the same state. The amplitudes in |+⟩ are equal and aligned, so a pure exchange must keep them aligned. Opposite directions reveal an extra relative minus sign.",
      experiment:
        "Apply X and Y separately to |+⟩. Both outputs give equal direct probabilities. Which gate keeps the two amplitudes in phase?",
    },
    check: {
      question: "Which gate passes the first two cases but fails the third?",
      answer:
        "Y. It attaches opposite phase factors and sends |+⟩ to |−⟩ up to global phase.",
    },
    hints: [
      "Rule out H and Z because they do not exchange both basis states. Then examine the phases of the remaining two choices.",
      "Compare X and Y on |+⟩. Choose the gate that keeps equal amplitudes equal.",
    ],
    explanation: [
      "X moves the amplitude of |0⟩ to |1⟩ and vice versa without any extra phase factors.",
      "It flips both basis states and preserves |+⟩. Y gives an orthogonal output in the last case, with zero fidelity.",
    ],
  },
  equation: String.raw`\alpha\ket0+\beta\ket1\longmapsto\beta\ket0+\alpha\ket1`,
  solution: "qc.x(0)",
  cases: transform(1, [["x", 0]]),
} satisfies Problem;
