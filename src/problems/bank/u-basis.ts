import { transform, type Problem } from "../model.ts";

export default {
  id: "u-basis",
  explore: {
    inputs: ["|+⟩", "|0⟩", "|1⟩"],
    options: [
      { label: "λ = 0", ops: [["u", Math.PI / 2, 0, 0, 0]] },
      { label: "λ = 180°", ops: [["u", Math.PI / 2, 0, Math.PI, 0]] },
    ],
    focus: [
      "固定 θ 为 90°、φ 为 0。先看两个极点，再看加态。哪一种输入能检验 λ？",
      "With θ at 90° and φ at zero, try the two poles and then plus. Which input distinguishes the two values of λ?",
    ],
  },
  chapter: "angles",
  order: 80,
  review: "general-u",
  level: "简单",
  allowed: ["u"],
  budget: 1,
  title: "用 U 完整实现 H",
  tags: ["门合成", "相对相位"],
  goal: "区分制备一个态和实现一个完整的门。",
  task: "用一次 U 实现 H。初始电路可以正确处理两个基态，却会在 |+⟩ 输入上失败。修正它的第三个角。",
  concept: {
    question: "两个基态都能通过，为什么仍然没有实现 H？",
    context:
      "初始旋转把 |0⟩ 送到 |+⟩，把 |1⟩ 送到 −|−⟩。单独测试第二种输入时，前面的负号是整体相位。在加态里，它却只乘到其中一项，改变了干涉结果。",
    idea: "混合之前先抵消这个多余的负号。U 的第三个角 λ 作用在输入的 |1⟩ 项上。让它先变号，就能修正第二条路径，同时保持第一条路径不变。",
    experiment:
      "用 |+⟩ 找出差别。初始电路测得 1 的概率为 100%，真正的 H 应当让这个输入一定回到 0。再确认两个基态仍通过。",
  },
  check: {
    question: "若给整个输出都乘 −1，能修正这个错误吗？",
    answer:
      "不能。两项一起变号，彼此的相对符号依然错误。需要只改变从 |1⟩ 来的那部分。",
  },
  hints: [
    "先在旋转前改变 |1⟩ 的符号，同时保持 |0⟩。",
    "用最先作用的 P(λ) 实现 Z，令 λ 为 π。",
  ],
  explanation: [
    "P(π) 先将第二个输入分量变号。随后 RY(π/2) 抵消多余的负号，两个基态的输出相位都与 H 一致。",
    "因此三个参数依次是 π/2、0、π。对于 |+⟩，两个输出分量在 |1⟩ 上相消，只留下 |0⟩。",
  ],
  en: {
    title: "Implement the full H with U",
    tags: ["Gate synthesis", "Relative phase"],
    goal: "Distinguish preparing one state from implementing an entire gate.",
    task: "Implement H with one U. The starter succeeds on both basis inputs but fails on |+⟩. Correct the third angle.",
    concept: {
      question:
        "Why can both basis tests pass while the gate still differs from H?",
      context:
        "The starting rotation sends |0⟩ to |+⟩ and |1⟩ to −|−⟩. For the second input alone the leading minus is a global phase. In a superposition it affects only one term, changing the interference.",
      idea: "Cancel the extra sign before mixing. The third angle λ of U acts on the input |1⟩ term. Negating it in advance corrects that path while leaving the first path untouched.",
      experiment:
        "Try |+⟩ to expose the difference. The starter gives 1 with certainty, while H must return this input to 0. Recheck both basis inputs afterwards.",
    },
    check: {
      question:
        "Would multiplying the entire output by −1 correct the problem?",
      answer:
        "No. Changing both signs keeps their relative sign wrong. Correct only the part from |1⟩.",
    },
    hints: [
      "Change the sign of |1⟩ before the rotation while preserving |0⟩.",
      "Make the initial P(λ) act as Z by setting λ to π.",
    ],
    explanation: [
      "P(π) first negates the second input component. RY(π/2) cancels its extra minus sign, aligning both basis outputs with H.",
      "The three angles are π/2, 0 and π. On |+⟩, the contributions to |1⟩ cancel and only |0⟩ remains.",
    ],
  },
  equation: String.raw`\begin{aligned}H\ket0&=\ket{+}\\ H\ket1&=\ket{-}\\ H\ket{+}&=\ket0\end{aligned}`,
  starter: "qc.u(pi / 2, 0, 0, 0)",
  solution: "qc.u(pi / 2, 0, pi, 0)",
  cases: transform(1, [["h", 0]]),
} satisfies Problem;
