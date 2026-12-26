import { state, type Problem } from "../model.ts";

export default {
  id: "bell-odd",
  explore: {
    inputs: ["Φ⁺"],
    options: [
      { label: "X(q₀)", ops: [["x", 0]] },
      { label: "X(q₁)", ops: [["x", 1]] },
      {
        label: ["两位都翻", "Flip both"],
        ops: [
          ["x", 0],
          ["x", 1],
        ],
      },
    ],
    focus: [
      "比较翻一位和翻两位。哪些非零行里的两个数字始终不同？",
      "Compare flipping one wire with flipping both. Which nonzero rows contain opposite digits?",
    ],
  },
  chapter: "entanglement",
  order: 20,
  review: "bell",
  level: "简单",
  allowed: ["x", "cx"],
  budget: 1,
  title: "从相同到相反",
  tags: ["Bell 态", "反关联"],
  goal: "只操作一个量子比特，改变一对测量结果的关联。",
  task: "输入是已制备好的 Φ⁺。只用一个门，让两位测量结果总是相反，得到同相的 Ψ⁺。",
  concept: {
    question: "怎样把“总是相同”变成“总是相反”？",
    context:
      "Φ⁺ 里只有 00 和 11。若把两位一起翻转，这两行只是互换位置，两位仍然相同。要破坏相等关系，每对数字中只应有一个改变。",
    idea: "在两项上翻转同一个位置。以右位为例，00 变成 01，11 变成 10。X 搬动振幅时保留符号，于是两项仍然同相，得到的 Bell 态记作 Ψ⁺。",
    experiment:
      "检查非零行是否恰好是 01 和 10。分别看任一位置，测得 1 的概率仍是 50%，改变的是两位的关系。",
  },
  check: {
    question: "翻转左位和翻转右位，对这个输入会得到不同结果吗？",
    answer: "不会。两种做法只交换了 |01⟩ 和 |10⟩ 的来源，而它们的振幅相同。",
  },
  hints: [
    "从 |00⟩ 和 |11⟩ 两项中各改动一位。输入已经包含纠缠。",
    "在任意一条线上加一次 X。",
  ],
  explanation: [
    "翻转第 0 位把 |00⟩ 变为 |01⟩，把 |11⟩ 变为 |10⟩。",
    "X 保持这两项的相对符号，得到 Ψ⁺。单独看每一位的分布，观察不到联合关联的改变。",
  ],
  en: {
    title: "From matching to opposite bits",
    tags: ["Bell state", "Anticorrelation"],
    goal: "Change a joint correlation by acting on one qubit.",
    task: "The input is a prepared Φ⁺. Use one gate to make the outcomes always disagree, producing the in-phase state Ψ⁺.",
    concept: {
      question: "How can an always-matching pair always disagree instead?",
      context:
        "Φ⁺ contains only 00 and 11. Flipping both bits exchanges those rows and leaves the digits equal. To break the equality, exactly one digit in each pair must change.",
      idea: "Flip the same position in both terms. Each string now contains a single 1. X moves the amplitudes with their signs intact, so the terms remain in phase. This Bell state is called Ψ⁺.",
      experiment:
        "Check that only 01 and 10 remain. At either position the chance of a 1 is still 50%. What changed is the relationship between the bits.",
    },
    check: {
      question:
        "Does flipping the left qubit give a different state from flipping the right one here?",
      answer:
        "No. The two choices exchange the origins of |01⟩ and |10⟩, which have equal amplitudes.",
    },
    hints: [
      "Change one digit of each term |00⟩ and |11⟩. The input is already entangled.",
      "Apply X on either wire.",
    ],
    explanation: [
      "Flipping qubit 0 takes |00⟩ to |01⟩ and |11⟩ to |10⟩.",
      "X preserves the relative sign, giving Ψ⁺. The change in joint correlation is invisible in either individual distribution.",
    ],
  },
  equation: String.raw`\ket{\Phi^+}\longmapsto\ket{\Psi^+}=\frac{\ket{01}+\ket{10}}{\sqrt2}`,
  solution: "qc.x(0)",
  cases: [
    state(
      2,
      [["x", 1]],
      0,
      [
        ["h", 0],
        ["cx", 0, 1],
      ],
      "Φ⁺",
    ),
  ],
} satisfies Problem;
