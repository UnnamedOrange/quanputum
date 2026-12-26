import { state, type Problem } from "../model.ts";

export default {
  id: "untangle",
  explore: {
    inputs: ["Φ⁻", "Φ⁺"],
    options: [
      { label: "q₀ → q₁", ops: [["cx", 0, 1]] },
      { label: "q₁ → q₀", ops: [["cx", 1, 0]] },
    ],
    focus: [
      "比较 Φ⁺ 和 Φ⁻ 经过相同电路后的输出。哪一个量子比特总读到 0？负号保留在哪一项上？",
      "Compare the outputs of the same circuit for Φ⁺ and Φ⁻. Which qubit always reads 0, and which term retains the minus sign?",
    ],
  },
  chapter: "entanglement",
  order: 40,
  review: "bell",
  level: "简单",
  allowed: ["h", "cx"],
  budget: 1,
  title: "解开一对纠缠",
  tags: ["解纠缠", "张量积"],
  goal: "把两位共享的相位信息集中到右位。",
  task: "输入 Φ⁺ 或 Φ⁻。让左位恢复 |0⟩，右位分别变为 |+⟩ 或 |−⟩。只用一个门。",
  concept: {
    question: "两位携带同一个读数，怎样腾出一位并保留符号？",
    context:
      "在 00 和 11 里，左位与右位相同。若用右位去异或左位，相同的两位总会得到 0。这样可以把左位固定下来，又不必先测量右位。",
    idea: "让 CX 对两项分别执行这个异或。两项都以 0 开头，原来的相对符号全留给右位。此时能把整体写成两个独立状态的组合，符号 ⊗ 就表示这种组合。",
    experiment:
      "对 Φ⁺ 和 Φ⁻ 各运行一次。两次都只剩 00 和 01。后一个输入的 |01⟩ 振幅应带负号。",
  },
  check: {
    question: "若 CX 的方向反了，哪一位会恢复为 0？",
    answer: "右位。用左位作控制会把 |11⟩ 变为 |10⟩，唯一可能变化的就只剩左位。",
  },
  hints: [
    "考虑如何保持 |00⟩ 并把 |11⟩ 送到 |01⟩。",
    "撤销制备 Bell 态的最后一步。用第 0 位控制第 1 位。",
  ],
  explanation: [
    "CX 使两个分量的左位都变成 0，同时保留它们原来的相对符号。",
    "输出可以写成 |0⟩ 与 |+⟩ 或 |−⟩ 的张量积。两位不再纠缠，右位保存了正负号。",
  ],
  en: {
    title: "Disentangle a pair",
    tags: ["Disentangling", "Tensor product"],
    goal: "Concentrate a shared relative sign on the right qubit.",
    task: "Given Φ⁺ or Φ⁻, restore the left qubit to |0⟩ and leave the right one in |+⟩ or |−⟩ respectively. Use one gate.",
    concept: {
      question: "How can we free one of two matching bits and keep the sign?",
      context:
        "In 00 and 11, the left digit equals the right digit. XORing the right into the left gives 0 in both cases. This fixes the left bit without measuring the right one.",
      idea: "CX performs this XOR on each term. Both labels now start with 0, leaving the original relative sign on the right qubit. We can write the whole state as a product of independent states. The symbol ⊗ denotes that product.",
      experiment:
        "Run Φ⁺ and Φ⁻ separately. Only 00 and 01 should remain for both. The amplitude on |01⟩ should be negative for the second input.",
    },
    check: {
      question: "Which bit returns to 0 if the CX direction is reversed?",
      answer:
        "The right bit. Controlling from the left takes |11⟩ to |10⟩, so only the left bit can vary.",
    },
    hints: [
      "Keep |00⟩ unchanged while taking |11⟩ to |01⟩.",
      "Undo the last step of Bell preparation. Use qubit 0 to control qubit 1.",
    ],
    explanation: [
      "CX makes the left digit 0 in both components and preserves their relative sign.",
      "The output factors into |0⟩ and either |+⟩ or |−⟩. Entanglement is gone and the right qubit holds the sign.",
    ],
  },
  equation: String.raw`\ket{\Phi^\pm}\longmapsto\ket0\otimes\ket{\pm}`,
  solution: "qc.cx(0, 1)",
  cases: [0, 1].map((b) =>
    state(
      2,
      [["cx", 0, 1]],
      b,
      [
        ["h", 0],
        ["cx", 0, 1],
      ],
      b ? "Φ⁻" : "Φ⁺",
    ),
  ),
} satisfies Problem;
