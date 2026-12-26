import { transform, type Problem } from "../model.ts";

export default {
  id: "open-control",
  explore: {
    inputs: ["|00⟩", "|01⟩", "|10⟩", "|11⟩"],
    options: [
      { label: "CX", ops: [["cx", 0, 1]] },
      {
        label: "X → CX",
        ops: [
          ["x", 0],
          ["cx", 0, 1],
        ],
      },
      {
        label: "X → CX → X",
        ops: [
          ["x", 0],
          ["cx", 0, 1],
          ["x", 0],
        ],
      },
    ],
    focus: [
      "两个 X 都作用在控制位 q₀。分别检查触发条件和最终控制位，最后一个 X 解决了什么？",
      "Both X gates act on the control q₀. Compare the trigger condition and the final control bit. What does the last X restore?",
    ],
  },
  chapter: "control",
  order: 30,
  review: "controlled-bit",
  level: "简单",
  allowed: ["cx", "x"],
  budget: 3,
  title: "当控制位为零时",
  tags: ["零控制"],
  goal: "在普通控制门两侧加 X 来改变触发条件。",
  task: "只在第 0 位为 0 时翻转第 1 位。无论是否触发，输出都要保留原来的控制位。",
  concept: {
    question: "CX 只认 1，怎样让它在遇到 0 时触发？",
    context:
      "要让原来的 0 通过条件检查，让原来的 1 跳过。X 恰好互换这两个值，先在控制线上用它，就可以继续使用普通的 CX。",
    idea: "控制位也属于输出。CX 不改变自己的控制位，所以用完这个临时条件后，可以再翻转一次，把原值恢复。目标位已经完成的变化会保留下来。",
    experiment:
      "运行初始电路，看看 |00⟩ 的最右位为何成了 1。补上恢复步骤后，确认 |00⟩ 变成 |10⟩，|01⟩ 保持原样。",
  },
  check: {
    question: "初始电路在 |00⟩ 上为什么得到 |11⟩？",
    answer:
      "第一个 X 把控制位从 0 改成 1，CX 正确翻转目标位，但控制位还没有被恢复。",
  },
  hints: [
    "沿着控制线跟踪它在 CX 前后的值。目标位正确并不代表整个寄存器正确。",
    "在 CX 后给第 0 位补一个 X。",
  ],
  explanation: [
    "当原控制位为 0，翻转后 CX 生效。原来为 1 时，翻转后 CX 跳过。",
    "最后的 X 复原控制位。整个电路只交换 |00⟩ 与 |10⟩ 两项。",
  ],
  en: {
    title: "Trigger on zero",
    tags: ["Open control"],
    goal: "Change a control condition by surrounding CX with X gates.",
    task: "Flip qubit 1 only when qubit 0 is 0. Preserve the original control value in either branch.",
    concept: {
      question: "How can CX fire on 0 when it expects 1?",
      context:
        "We need an original 0 to pass the test and an original 1 to skip it. X exchanges precisely those values. Applying it to the control lets an ordinary CX perform the test.",
      idea: "The control is part of the output too. CX leaves its control untouched, so one more flip can restore the original value after the temporary condition has served its purpose. The target keeps its change.",
      experiment:
        "Run the starter circuit and see why the right digit of |00⟩ ends up as 1. After restoring the control, verify that |00⟩ becomes |10⟩ and |01⟩ stays put.",
    },
    check: {
      question: "Why does the starter produce |11⟩ from |00⟩?",
      answer:
        "The first X makes the control 1. CX correctly flips the target, but the control has yet to be restored.",
    },
    hints: [
      "Track the control before and after CX. A correct target alone does not ensure a correct register.",
      "Add X on qubit 0 after the CX.",
    ],
    explanation: [
      "When the original control is 0, the first X enables CX. When it is 1, the first X disables CX.",
      "The last X restores the control. The whole circuit exchanges only |00⟩ and |10⟩.",
    ],
  },
  equation: String.raw`\begin{aligned}\ket{00}&\leftrightarrow\ket{10}\\\ket{01}&\to\ket{01}\\\ket{11}&\to\ket{11}\end{aligned}`,
  starter: "qc.x(0)\nqc.cx(0, 1)",
  solution: "qc.x(0)\nqc.cx(0, 1)\nqc.x(0)",
  cases: transform(2, [
    ["x", 0],
    ["cx", 0, 1],
    ["x", 0],
  ]),
} satisfies Problem;
