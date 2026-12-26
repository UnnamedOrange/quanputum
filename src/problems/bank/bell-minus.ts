import { state, type Problem } from "../model.ts";

export default {
  id: "bell-minus",
  explore: {
    inputs: ["Φ⁺"],
    options: [
      { label: "X(q₀)", ops: [["x", 0]] },
      { label: "Z(q₀)", ops: [["z", 0]] },
      { label: "Z(q₁)", ops: [["z", 1]] },
    ],
    focus: [
      "对照 11 行的振幅方向和概率。哪两个操作只改相对符号，保留非零行？",
      "Compare the direction and probability on row 11. Which two operations change only the relative sign, leaving the occupied rows in place?",
    ],
  },
  chapter: "entanglement",
  order: 30,
  review: "phase-flip",
  level: "简单",
  allowed: ["x", "z"],
  budget: 1,
  title: "让 Bell 态带负号",
  tags: ["Bell 态", "相对相位"],
  goal: "对单个位置施加相位门，改变联合态中的相对符号。",
  task: "把 Φ⁺ 变为 Φ⁻。保留 00 和 11 的概率，只改变 |11⟩ 项的符号。",
  concept: {
    question: "能只改 |11⟩ 的符号，保留原来的两个结果吗？",
    context:
      "在 Φ⁺ 里，非零的只有 |00⟩ 和 |11⟩。这两项在每一位都不同，单看任一位置就能区分它们。",
    idea: "Z 只让指定位置为 1 的项变号。选任一条线，|11⟩ 都会被选中，|00⟩ 都不会。得到的 Φ⁻ 和 Φ⁺ 有相同的测量概率，区别在两项的相对符号。",
    experiment:
      "运行后对照 |00⟩ 和 |11⟩ 的振幅。两行应一正一负。若在两位各用一次 Z，|11⟩ 会变号两次。",
  },
  check: {
    question: "把同一个 Z 用在 Ψ⁺ 的左位上，这次变号的是哪一行？",
    answer: "Ψ⁺ 只有 01 和 10 两项。左位为 1 的是 10，所以变号的是这一行。",
  },
  hints: [
    "找出 |00⟩ 与 |11⟩ 取值不同的位置。",
    "任选一位施加一次 Z，检查振幅列。",
  ],
  explanation: [
    "在第 1 位加 Z。|00⟩ 的左位是 0，所以它的振幅不变。",
    "|11⟩ 的左位是 1，所以它的振幅变负。两个振幅的大小都没有变化，测量概率依旧相同。",
  ],
  en: {
    title: "Change a Bell pair’s sign",
    tags: ["Bell state", "Relative phase"],
    goal: "Change the relative sign of a joint state with one local phase gate.",
    task: "Turn Φ⁺ into Φ⁻. Keep the probabilities of 00 and 11 and negate only the |11⟩ term.",
    concept: {
      question: "Can we negate just |11⟩ without changing either outcome?",
      context:
        "The only nonzero terms of Φ⁺ are |00⟩ and |11⟩. They differ in every position. Looking at either position suffices to distinguish the two terms.",
      idea: "Z negates terms with a 1 at its chosen position. Either wire selects |11⟩ and leaves |00⟩ alone. The resulting Φ⁻ has the same measurement probabilities as Φ⁺ and a different relative sign.",
      experiment:
        "Compare the amplitudes on |00⟩ and |11⟩. They should have opposite signs. A Z on each wire would negate |11⟩ twice.",
    },
    check: {
      question:
        "If Z acts on the left wire of Ψ⁺ instead, which row changes sign?",
      answer:
        "Ψ⁺ occupies 01 and 10. Only 10 has a 1 on the left, so its amplitude changes sign.",
    },
    hints: [
      "Find a position where |00⟩ and |11⟩ differ.",
      "Apply Z on either qubit and inspect the amplitudes.",
    ],
    explanation: [
      "With Z on qubit 1, the left bit of |00⟩ is zero, so its amplitude stays fixed.",
      "The left bit of |11⟩ is one and its term changes sign. The magnitudes and measurement histogram remain unchanged.",
    ],
  },
  equation: String.raw`\ket{\Phi^-}=\frac{\ket{00}-\ket{11}}{\sqrt2}`,
  solution: "qc.z(1)",
  cases: [
    state(
      2,
      [["z", 0]],
      0,
      [
        ["h", 0],
        ["cx", 0, 1],
      ],
      "Φ⁺",
    ),
  ],
} satisfies Problem;
