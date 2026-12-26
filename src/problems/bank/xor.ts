import { transform, type Problem } from "../model.ts";

export default {
  id: "xor",
  explore: {
    inputs: ["|011⟩", "|010⟩", "|001⟩", "|000⟩", "|111⟩"],
    options: [
      { label: "q₀ → q₂", ops: [["cx", 0, 2]] },
      {
        label: ["再用 q₁ 控制", "Then control on q₁"],
        ops: [
          ["cx", 0, 2],
          ["cx", 1, 2],
        ],
      },
    ],
    focus: [
      "右边两个 1 各触发一次翻转。比较 011 和 010 的最高位，再检查两位输入有没有被改动。",
      "Each 1 on the right triggers one flip. Compare the left bit of 011 and 010 and check that the two source bits survive.",
    ],
  },
  chapter: "control",
  order: 40,
  review: "controlled-bit",
  level: "简单",
  allowed: ["cx"],
  budget: 2,
  title: "把异或写入第三位",
  tags: ["异或", "可逆计算"],
  goal: "让两个控制位分别影响同一个目标位。",
  task: "保留第 0、1 位。它们不同时翻转第 2 位，相同时保持第 2 位不变。第 2 位初始可以是 0 或 1。",
  concept: {
    question: "怎样把“两位不同”写进第三位，又保留原来的信息？",
    context:
      "两位不同意味着恰好有一个 1。若每个 1 都让第三位翻转一次，那么两个 0 不触发，两个 1 触发两次又回到原值。",
    idea: "让两条输入线分别控制同一目标。目标位初始为 0 时直接得到异或。初始为 1 时得到相反的值。这样保留了两个输入，也能从输出推回第三位原来的值。",
    experiment:
      "对比 |001⟩ 和 |101⟩，它们最左位应各自翻转。再看 |011⟩，最左位经过两次翻转回到 0。",
  },
  check: {
    question: "输入 |111⟩ 的输出是什么？",
    answer: "仍为 |111⟩。目标位原来就是 1，两次翻转后仍是 1。",
  },
  hints: [
    "尝试输入 |010⟩，观察哪个控制位还没有影响目标。",
    "第 0 位和第 1 位各控制一次 CX，两次目标都选第 2 位。",
  ],
  explanation: [
    "第一个 CX 把目标变成 t ⊕ a，第二个 CX 再异或 b。",
    "两个输入被完整保留。即使只知道输出，也能用相同电路恢复原来的三个比特。",
  ],
  en: {
    title: "Write XOR into a third bit",
    tags: ["XOR", "Reversibility"],
    goal: "Make two controls contribute to a shared target.",
    task: "Preserve qubits 0 and 1. Flip qubit 2 if they differ and keep it if they agree. The target may start at either 0 or 1.",
    concept: {
      question:
        "How can a third bit record a difference without losing information?",
      context:
        "Different bits contain exactly one 1. If each 1 triggers a flip on the third bit, two zeros trigger none and two ones trigger a pair of flips that cancel.",
      idea: "Let both inputs control the same target in turn. Starting the target at 0 gives their XOR. Starting it at 1 gives the opposite. Both inputs survive, and the original target can be recovered from the output.",
      experiment:
        "Compare |001⟩ and |101⟩. Their left digits should each flip. Then follow |011⟩ as its left digit flips twice and returns to 0.",
    },
    check: {
      question: "What happens to |111⟩?",
      answer:
        "It stays |111⟩. The target starts at 1 and ends at 1 after two flips.",
    },
    hints: [
      "Try |010⟩ to see which control has yet to affect the target.",
      "Use qubits 0 and 1 as separate controls. Both CX gates target qubit 2.",
    ],
    explanation: [
      "The first CX changes the target to t ⊕ a. The second adds b by XOR.",
      "Both inputs remain available. Applying the same circuit to the output recovers all three original bits.",
    ],
  },
  equation: String.raw`\ket{t\,b\,a}\longmapsto\ket{(t\oplus a\oplus b)\,b\,a}`,
  starter: "qc.cx(0, 2)",
  solution: "qc.cx(0, 2)\nqc.cx(1, 2)",
  cases: transform(3, [
    ["cx", 0, 2],
    ["cx", 1, 2],
  ]),
} satisfies Problem;
