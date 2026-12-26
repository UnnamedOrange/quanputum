import { state, type Problem } from "../model.ts";

export default {
  id: "toggle-input",
  explore: {
    inputs: ["|000⟩", "|010⟩", "|011⟩", "|101⟩", "|111⟩"],
    options: [
      {
        label: ["右两位", "Right pair"],
        ops: [
          ["x", 0],
          ["x", 1],
        ],
      },
      {
        label: ["首尾", "Outer pair"],
        ops: [
          ["x", 0],
          ["x", 2],
        ],
      },
    ],
    focus: [
      "对不同输入做相同的翻转操作。怎样让中间位始终保留原值？",
      "Apply the same flips to different inputs. Which pattern always preserves the middle bit?",
    ],
  },
  chapter: "registers",
  order: 30,
  review: "two-ones",
  level: "简单",
  allowed: ["x"],
  budget: 2,
  title: "只翻转两端",
  tags: ["位序", "寄存器"],
  goal: "在三位寄存器中保护中间位。",
  task: "翻转最左与最右两位，保持中间位不变。例如 |000⟩ 应变为 |101⟩，|011⟩ 应变为 |110⟩。",
  concept: {
    question: "怎样让同一段电路处理五种不同的输入？",
    context:
      "只看 |000⟩ 变成 |101⟩，很容易把目标记成一个固定的串。再对照 |011⟩ 变成 |110⟩，会发现两次输出不同，变化的位置却完全相同。",
    idea: "把输入和输出按位对齐。两端的数字各自取反，中间的数字原样保留。用 X 标出要改变的位置，这个规则就和输入的具体数值无关了。",
    experiment:
      "比较 |000⟩ 和 |010⟩。它们只差中间一位，经过同一条电路后，两个输出也应当只差中间一位。",
  },
  check: {
    question: "|111⟩ 和 |101⟩ 的输出分别是什么？",
    answer:
      "分别是 |010⟩ 和 |000⟩。中间位原来是 1 就保留 1，原来是 0 就保留 0。",
  },
  hints: [
    "在 |000⟩ 上运行初始电路。若得到 |011⟩，说明误动了中间位。",
    "三位从左向右编号为 2、1、0。将第二个 X 移到第 2 位。",
  ],
  explanation: [
    "第 0 位和第 2 位各接收一个 X。中间位没有门作用，所以它的值在整个电路中保持不变。",
    "在 |011⟩ 上先翻右端得到 |010⟩，再翻左端得到 |110⟩。同一组门也能处理两端原本相同的输入。",
  ],
  en: {
    title: "Flip only the ends",
    tags: ["Bit order", "Register"],
    goal: "Protect the middle qubit of a three-qubit register.",
    task: "Flip the leftmost and rightmost bits while leaving the middle one intact. For example, take |000⟩ to |101⟩ and |011⟩ to |110⟩.",
    concept: {
      question: "How can the same circuit handle five different inputs?",
      context:
        "Seeing |000⟩ become |101⟩ might suggest one fixed target string. Compare |011⟩ becoming |110⟩. The outputs differ, but the positions that change are identical.",
      idea: "Line up the input and output digits. Each end flips, while the middle passes through. Put X on the positions that change and the rule works independently of the input values.",
      experiment:
        "Compare |000⟩ and |010⟩. They differ only in the middle bit. After the same circuit their outputs should still differ only in that bit.",
    },
    check: {
      question: "What should |111⟩ and |101⟩ become?",
      answer:
        "They become |010⟩ and |000⟩ respectively. The middle bit retains its input value in each case.",
    },
    hints: [
      "Run the starter on |000⟩. If you see |011⟩, the middle bit changed by mistake.",
      "The indices from left to right are 2, 1 and 0. Move the second X to qubit 2.",
    ],
    explanation: [
      "Qubits 0 and 2 each receive one X. No gate touches the middle qubit, so its value is preserved.",
      "For |011⟩, flipping the right end gives |010⟩. Flipping the left end gives |110⟩. The same pair works when the end bits start equal.",
    ],
  },
  equation: String.raw`\begin{aligned}\ket{000}&\to\ket{101}\\\ket{011}&\to\ket{110}\end{aligned}`,
  starter: "qc.x(0)\nqc.x(1)",
  solution: "qc.x(0)\nqc.x(2)",
  cases: [0, 2, 3, 5, 7].map((basis) =>
    state(
      3,
      [
        ["x", 0],
        ["x", 2],
      ],
      basis,
    ),
  ),
} satisfies Problem;
