import { transform, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Replace SWAP with three alternating CX gates.",
    check: {
      question:
        "The two starter gates already send |01⟩ to |10⟩. What is missing?",
      answer:
        "On |10⟩ they give |11⟩. The high bit still holds an extra XOR contribution. One more forward CX removes it.",
    },
    title: "Swap with three CNOTs",
    tags: ["SWAP", "Decomposition"],
    task: String.raw`Exchange two qubits with CX. Each $\ket{ba}$ becomes $\ket{ab}$ and superpositions must be preserved.`,
    concept: {
      question: "How can we exchange two values with no spare register?",
      context:
        "Overwriting the left b with the right a would lose b. We need a temporary value that lets us recover either original given the other. XOR works because two occurrences of the same value cancel.",
      idea: "Replace the left digit by a ⊕ b, keeping a on the right. Use the left to control the right, giving a ⊕ (a ⊕ b) = b. The left still contains b, so use the right to cancel it there. Each operation moves amplitudes intact.",
      experiment:
        "Trace |01⟩ through the three labels 11, 10 and 10. Then try |10⟩ and see why dropping the last step fails.",
    },
    hints: [
      String.raw`Store $a\oplus b$ in $q_1$. Combined with a it recovers b.`,
      "Reverse the second CX, then repeat the first.",
    ],
    explanation: [
      String.raw`Write the pair in $(q_0,q_1)$ order. The first gate gives $(a,a\oplus b)$ and the second gives $(b,a\oplus b)$. The last gate cancels $b$ in the second wire, leaving $(b,a)$.`,
      "No phases are introduced. This also works on qubits entangled with a third system.",
    ],
  },
  id: "swap",
  explore: {
    inputs: ["|01⟩", "|10⟩", "|11⟩", "|00⟩"],
    options: [
      { label: "CX × 1", ops: [["cx", 0, 1]] },
      {
        label: "CX × 2",
        ops: [
          ["cx", 0, 1],
          ["cx", 1, 0],
        ],
      },
      {
        label: "CX × 3",
        ops: [
          ["cx", 0, 1],
          ["cx", 1, 0],
          ["cx", 0, 1],
        ],
      },
    ],
    focus: [
      "控制方向每次反过来。只做前两步，哪一位已经就位，另一位储存了什么？",
      "Reverse the direction at each step. After two gates, which bit is in place and what does the other hold?",
    ],
  },
  chapter: "reversible",
  order: 10,
  goal: "用三个方向交替的 CX 替代一个 SWAP。",
  check: {
    question: "初始两步用在 |01⟩ 上已经给出 |10⟩，还缺什么？",
    answer:
      "对 |10⟩，两步后会得到 |11⟩，高位中还留有多余的异或。再做一次正向 CX 才能清掉。",
  },
  review: "xor",
  starter: "qc.cx(0, 1)\nqc.cx(1, 0)",
  title: "三次异或交换",
  level: "简单",
  tags: ["SWAP", "门分解"],
  allowed: ["cx"],
  budget: 3,
  task: String.raw`用 CX 交换两个比特的量子态。对每个 $\ket{ba}$，输出 $\ket{ab}$，且保留任意叠加。`,
  concept: {
    question: "没有临时寄存器，怎样交换两位而不丢掉原值？",
    context:
      "直接把右位的 a 写到左位，会丢失左位原来的 b。我们需要一个中间值，配合任意一个原值都能反推出另一个。异或正合适，因为同一个值出现两次就抵消。",
    idea: "把左位换成 a ⊕ b，右位仍为 a。用左位控制右位，右位得到 a ⊕ (a ⊕ b) = b。现在左位还混着 b，借右位再消掉一次 b，交换就完成了。每一步都保留振幅。",
    experiment:
      "从 |01⟩ 看三步的标签，依次应是 11、10、10。再换成 |10⟩，看看为什么少掉最后一步会失败。",
  },
  hints: [
    String.raw`先把 $a\oplus b$ 暂存在 $q_1$。利用这个值和 a，可以还原 b。`,
    "第二个 CX 与第一个方向相反，第三个和第一个方向相同。",
  ],
  explanation: [
    String.raw`按 $(q_0,q_1)$ 的顺序记录。第一步得到 $(a,a\oplus b)$，第二步得到 $(b,a\oplus b)$。第三步消去第二位中的 $b$，得到 $(b,a)$。`,
    "全部操作都是无相位的基态置换，因此这一过程也能交换与其他系统纠缠的比特。",
  ],
  equation: String.raw`\operatorname{SWAP}\ket{b\,a}=\ket{a\,b}`,
  solution: "qc.cx(0, 1)\nqc.cx(1, 0)\nqc.cx(0, 1)",
  cases: transform(2, [["swap", 0, 1]]),
} satisfies Problem;
