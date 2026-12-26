import { state, type Problem } from "../model.ts";

export default {
  id: "u-plus",
  explore: {
    inputs: ["|0⟩"],
    options: [
      { label: "φ = 0", ops: [["u", Math.PI / 3, 0, 0, 0]] },
      { label: "φ = 90°", ops: [["u", Math.PI / 3, Math.PI / 2, 0, 0]] },
      {
        label: "φ = λ = 90°",
        ops: [["u", Math.PI / 3, Math.PI / 2, Math.PI / 2, 0]],
      },
    ],
    focus: [
      "固定 θ 为 60°，先改 φ 再改 λ。输入在北极，最先绕竖轴转动会留下痕迹吗？",
      "Keep θ at 60°. Change φ, then λ. Can a first turn around the vertical axis change an input at the north pole?",
    ],
  },
  chapter: "angles",
  order: 70,
  review: "bias",
  level: "简单",
  allowed: ["u"],
  budget: 1,
  title: "同时设置概率和相位",
  tags: ["态制备", "U"],
  goal: "把目标态拆成概率条件与相位条件。",
  task: "从 |0⟩ 出发，只用一个 U 门使测得 1 的概率为 1/4，同时让 |1⟩ 的振幅相对 |0⟩ 的振幅超前 π/2。",
  concept: {
    question: "一个门有三个角，制备这个态需要确定几个？",
    context:
      "起点是 |0⟩，|1⟩ 的振幅仍为 0。作用在最前面的 P(λ) 只会转动这一项，因而 λ 可以先取 0。余下两个条件恰好是概率和相对相位。",
    idea: "先由 1/4 的概率得到 1/2 的振幅，用 θ 让半角正弦达到 1/2。再让 φ 把这个振幅从正实轴转到正虚轴。最后的转动不会改变刚调好的长度。",
    experiment:
      "比较初始电路和修改后的 |1⟩ 行。振幅应从 0.5 变成 0.5i，概率应始终为 25%。",
  },
  check: {
    question: "把第二个角 φ 从 π/2 改成 −π/2，原来 25% 的概率会变吗？",
    answer: "不会。|1⟩ 的振幅从 0.5i 变成 −0.5i，方向反转，长度未变。",
  },
  hints: [
    "初始电路已经得到所需概率。保留 θ，改变混合之后的角度。",
    "令 φ = π/2，使 |1⟩ 的振幅从正实数变为正虚数。",
  ],
  explanation: [
    "θ = π/3 给出 √3/2 与 1/2，二者平方分别为 3/4 和 1/4。",
    "φ = π/2 只把 |1⟩ 的振幅乘以 i，λ 可取 0。合并后恰好得到目标态。",
  ],
  en: {
    title: "Set weight and phase together",
    tags: ["State preparation", "U"],
    goal: "Separate the probability and phase requirements of a target state.",
    task: "From |0⟩, use one U to give outcome 1 probability 1/4 and make the amplitude for |1⟩ lead that for |0⟩ by π/2.",
    concept: {
      question: "How many of the three angles matter for this preparation?",
      context:
        "The input is |0⟩. The amplitude for |1⟩ is zero, so the initial P(λ) has nothing to turn. We can set λ to zero. That leaves two conditions, the probability and the relative phase.",
      idea: "Turn the probability 1/4 into an amplitude of 1/2. Choose θ so its half-angle sine is 1/2. Then use φ to turn this amplitude from the positive real to the positive imaginary axis. The last turn preserves the length just set.",
      experiment:
        "Compare the |1⟩ row before and after your change. The amplitude should go from 0.5 to 0.5i and the probability should stay at 25%.",
    },
    check: {
      question:
        "If φ changes from π/2 to −π/2, does the 25% probability change?",
      answer:
        "No. The amplitude for |1⟩ goes from 0.5i to −0.5i. Its direction reverses while its length stays the same.",
    },
    hints: [
      "The starter already gives the required probabilities. Keep θ and adjust the angle applied after mixing.",
      "Set φ to π/2 to rotate the amplitude for |1⟩ from positive real to positive imaginary.",
    ],
    explanation: [
      "With θ = π/3 the amplitudes are √3/2 and 1/2. Their squares are 3/4 and 1/4.",
      "The angle φ = π/2 multiplies only the amplitude for |1⟩ by i. Choosing λ = 0 completes the target state.",
    ],
  },
  equation: String.raw`\frac{\sqrt3}{2}\ket0+\frac{i}{2}\ket1`,
  starter: "qc.u(pi / 3, 0, 0, 0)",
  solution: "qc.u(pi / 3, pi / 2, 0, 0)",
  cases: [
    state(1, [
      ["ry", Math.PI / 3, 0],
      ["s", 0],
    ]),
  ],
} satisfies Problem;
