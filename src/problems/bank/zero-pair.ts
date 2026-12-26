import { transform, type Problem } from "../model.ts";

export default {
  id: "zero-pair",
  explore: {
    inputs: ["|001⟩", "|011⟩", "|000⟩", "|101⟩"],
    options: [
      { label: ["直接 CCX", "CCX"], ops: [["ccx", 0, 1, 2]] },
      {
        label: ["翻 q₁ 再还原", "Wrap q₁"],
        ops: [
          ["x", 1],
          ["ccx", 0, 1, 2],
          ["x", 1],
        ],
      },
      {
        label: ["翻 q₀ 再还原", "Wrap q₀"],
        ops: [
          ["x", 0],
          ["ccx", 0, 1, 2],
          ["x", 0],
        ],
      },
    ],
    focus: [
      "只比较右两位。要让 01 临时变成 11，应当把哪一位的 0 翻过来？",
      "Inspect the two digits on the right. Which one turns 01 temporarily into 11?",
    ],
  },
  chapter: "three-wires",
  order: 20,
  review: "open-control",
  level: "简单",
  allowed: ["x", "ccx"],
  budget: 3,
  title: "匹配控制模式 01",
  tags: ["条件匹配"],
  goal: "把零控制与双重控制组合成指定的两位条件。",
  task: "仅当第 1 位为 0 且第 0 位为 1 时，翻转最左位。两个控制位的输出都要等于各自输入。",
  concept: {
    question: "两个控制位要匹配 01，如何沿用只认 11 的门？",
    context:
      "把指定的 01 和 CCX 检查的 11 按位对齐。最右位要求相同，中间位的要求恰好相反。只要临时翻转中间位，目标模式就能被识别。",
    idea: "先把要求为 0 的控制位换成正向条件，执行双重控制，再撤销临时翻转。这样只改动目标位，而且原来的 11 会避开触发条件。",
    experiment:
      "用 |001⟩ 检查目标是否变成 1，再用 |011⟩ 验证旧的触发模式已失效。逐步看中间位是否恢复。",
  },
  check: {
    question: "仅在 CCX 之前加 X，为什么不够？",
    answer:
      "中间位会在所有输入上被永久翻转。即使左位满足要求，控制寄存器也会出错。",
  },
  hints: [
    "先将右两位写成第 1 位、第 0 位。目标模式要求哪一位为 0？",
    "在 CCX 前后各给第 1 位添加一个 X。",
  ],
  explanation: [
    "第 1 位翻转后，原来右端为 01 的分支变成 11。CCX 只在该分支翻转目标位。",
    "最后的 X 恢复第 1 位。因此仅 |001⟩ 和 |101⟩ 互换，其余基态全部保留。",
  ],
  en: {
    title: "Match the control pattern 01",
    tags: ["Pattern matching"],
    goal: "Combine open and double controls to select a two-bit pattern.",
    task: "Flip the leftmost bit only when qubit 1 is 0 and qubit 0 is 1. Both controls must keep their input values.",
    concept: {
      question: "How can a gate that checks for 11 match 01 instead?",
      context:
        "Align the desired 01 with the 11 checked by CCX. The right digit already matches, but the middle condition is reversed. A temporary flip of the middle digit maps the desired pattern to 11.",
      idea: "Convert the zero condition into a positive control, apply the doubly controlled operation and undo the temporary flip. This changes only the target and makes the original 11 miss the trigger.",
      experiment:
        "Use |001⟩ to check that the target becomes 1. Try |011⟩ to check that the old trigger is inactive. Step through the circuit to see the middle digit restored.",
    },
    check: {
      question: "Why is an X only before CCX insufficient?",
      answer:
        "It permanently flips the middle bit on every input. The control register would be wrong even if the target were correct.",
    },
    hints: [
      "Write the right pair in order as qubits 1 and 0. Which one needs to be zero?",
      "Place X on qubit 1 both before and after CCX.",
    ],
    explanation: [
      "Flipping qubit 1 temporarily turns an original 01 into 11. CCX flips the target only on that branch.",
      "The final X restores qubit 1. Only |001⟩ and |101⟩ exchange. Every other basis state stays fixed.",
    ],
  },
  equation: String.raw`\ket{001}\leftrightarrow\ket{101}`,
  starter: "qc.ccx(0, 1, 2)",
  solution: "qc.x(1)\nqc.ccx(0, 1, 2)\nqc.x(1)",
  cases: transform(3, [
    ["x", 1],
    ["ccx", 0, 1, 2],
    ["x", 1],
  ]),
} satisfies Problem;
