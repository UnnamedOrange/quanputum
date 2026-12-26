import { transform, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Use a wire with an unknown initial value to relay a conditional flip and restore it.",
    check: {
      question:
        "With middle bit initially 0, do the first two gates update the target correctly?",
      answer:
        "Yes, but the middle bit now holds the control value and still needs restoration. With middle bit initially 1 the target would also receive an extra flip.",
    },
    title: "Remote CNOT",
    tags: ["Connectivity", "Uncomputation"],
    task: "Implement CX(0, 2) using adjacent forward CX gates only. The unknown middle qubit must be restored.",
    concept: {
      question: "How can an unknown middle bit relay a flip?",
      context:
        "Write the digits as c, b, a. Relaying twice from right to left gives the target c ⊕ b ⊕ a. The desired a arrived, but so did the original b, and the middle now holds b ⊕ a.",
      idea: "Use cancellation. XOR a into the middle once more to restore b. Sending the middle to the target again now delivers exactly the extra b. The two copies cancel, leaving c ⊕ a.",
      experiment:
        "Use |010⟩ to check that the middle 1 causes no stray target flip. Then use |011⟩ to confirm a real flip. The middle must return to 1 in both cases.",
    },
    hints: [
      String.raw`Apply $0\to 1$ then $1\to 2$. The target now includes the original $q_1$.`,
      "Restore $q_1$ and use it to cancel its contribution to $q_2$.",
    ],
    explanation: [
      String.raw`Let $(q_0,q_1,q_2)=(a,b,c)$. After two gates the wires hold $(a,b\oplus a,c\oplus b\oplus a)$.`,
      String.raw`Another $0\to 1$ restores b. The last $1\to 2$ removes b from the target, giving $(a,b,c\oplus a)$.`,
    ],
  },
  id: "remote",
  explore: {
    inputs: ["|011⟩", "|001⟩", "|010⟩", "|111⟩"],
    options: [
      {
        label: ["沿线一次", "One pass"],
        ops: [
          ["cx", 0, 1],
          ["cx", 1, 2],
        ],
      },
      {
        label: ["沿线两次", "Two passes"],
        ops: [
          ["cx", 0, 1],
          ["cx", 1, 2],
          ["cx", 0, 1],
          ["cx", 1, 2],
        ],
      },
    ],
    focus: [
      "q₁ 可能原本就是 1。跟踪它在第一轮的变化，再检查第二轮是否既恢复 q₁ 又只让 q₀ 控制 q₂。",
      "q₁ can start at 1. Follow the first pass and check whether the second restores q₁ while letting only q₀ control q₂.",
    ],
  },
  chapter: "reversible",
  order: 70,
  goal: "借用未知状态的中间位完成远端条件翻转，并恢复它。",
  check: {
    question: "中间位初始为 0 时，前两步对目标位的更新正确吗？",
    answer:
      "正确，但中间位变成了控制位的值，尚未恢复。初始值为 1 时目标还会多翻一次。",
  },
  review: "clean-ancilla",
  starter: "qc.cx(0, 1)\nqc.cx(1, 2)",
  title: "跨位 CNOT",
  level: "困难",
  tags: ["连通性", "消去"],
  allowed: ["cx"],
  budget: 4,
  task: "实现 CX(0, 2)。仅可使用相邻比特的 CX，且控制位索引必须小于目标位索引。中间位 $q_1$ 初态未知，结束时必须恢复。",
  concept: {
    question: "中间位原来的值未知，怎样借它传递一次翻转？",
    context:
      "把三位写成 c、b、a。先从右往左接力两次，目标得到 c ⊕ b ⊕ a。需要的 a 传到了，可中间位原来的 b 也一起传了过去，中间还留下 b ⊕ a。",
    idea: "利用异或的抵消性。再把 a 加到中间一次，恢复 b。此时从中间向目标再传一次，送过去的恰好只有多余的 b。两次 b 抵消，目标只留下 c ⊕ a。",
    experiment:
      "用 |010⟩ 检查中间的 1 没有误翻目标。再用 |011⟩ 检查目标确实翻转了，两个例子的中间位都应回到 1。",
  },
  hints: [
    String.raw`按 $0\to 1$、$1\to 2$ 传播一次。此时 $q_2$ 多了原来的 $q_1$。`,
    "恢复 $q_1$，再用它抵消 $q_2$ 中的额外项。",
  ],
  explanation: [
    String.raw`记 $(q_0,q_1,q_2)=(a,b,c)$。两次操作后为 $(a,b\oplus a,c\oplus b\oplus a)$。`,
    String.raw`第三次 $0\to 1$ 恢复 b，第四次 $1\to 2$ 抵消目标位上的 b。结果为 $(a,b,c\oplus a)$。`,
  ],
  equation: String.raw`\ket{c\,b\,a}\longmapsto\ket{(c\oplus a)\,b\,a}`,
  solution: "for _ in range(2):\n    qc.cx(0, 1)\n    qc.cx(1, 2)",
  connections: [
    ["cx", 0, 1],
    ["cx", 1, 2],
  ],
  cases: transform(3, [["cx", 0, 2]]),
} satisfies Problem;
