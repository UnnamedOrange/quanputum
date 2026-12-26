import { state, type Problem } from "../model.ts";

export default {
  id: "clean-ancilla",
  explore: {
    inputs: ["|0011⟩", "|0001⟩", "|1011⟩", "|00++⟩"],
    options: [
      { label: ["计算", "Compute"], ops: [["ccx", 0, 1, 2]] },
      {
        label: ["使用结果", "Use"],
        ops: [
          ["ccx", 0, 1, 2],
          ["cx", 2, 3],
        ],
      },
      {
        label: ["再撤销", "Uncompute"],
        ops: [
          ["ccx", 0, 1, 2],
          ["cx", 2, 3],
          ["ccx", 0, 1, 2],
        ],
      },
    ],
    focus: [
      "辅助位 q₂ 暂存的结果用完后，最后一步应把它恢复到 0。输入为叠加态时，每个分支都能恢复吗？",
      "The last step should return the temporary qubit q₂ to 0 after use. For a superposition, does it do so on every branch?",
    ],
  },
  chapter: "reversible",
  order: 40,
  review: "both-set",
  level: "中等",
  allowed: ["ccx", "cx"],
  budget: 3,
  connections: [
    ["ccx", 0, 1, 2],
    ["ccx", 1, 0, 2],
    ["cx", 2, 3],
  ],
  title: "清理辅助位",
  tags: ["反计算", "辅助位"],
  goal: "用过临时计算结果后，把辅助位完整归零。",
  task: "第 2 位是初始为 0 的辅助位。若第 0、1 位都为 1，就翻转第 3 位。只能用前两位控制第 2 位的 CCX，以及从第 2 位到第 3 位的 CX。结束时恢复辅助位。",
  concept: {
    question: "借来的一个量子比特用完以后，怎样干净地还回去？",
    context:
      "连线不允许两个输入直接控制目标。可以借一位初始为 0 的辅助位，把两个输入的与写进去，再用它控制目标。此时答案已送到，辅助位却还记着条件。",
    idea: "两个输入都还在，能重新算出同一个条件。把它再异或到辅助位，临时值便与自己抵消。这样逆向撤销临时计算叫反计算，也能解除辅助位与其他位的纠缠。",
    experiment:
      "对 |0011⟩ 逐步看第 2 位。它会从 0 变成 1，目标翻转后应回到 0，最终为 |1011⟩。再确认 |00++⟩ 的每一项也都归还了辅助位。",
  },
  check: {
    question: "第 3 位已经正确，为什么输入 |0011⟩ 仍会失败？",
    answer:
      "初始两步会得到 |1111⟩。目标为 |1011⟩，辅助位仍然记录着两个控制位的与。",
  },
  hints: [
    "第一个 CCX 把 ab 暂存在辅助位。CX 用它翻转目标后，a 和 b 仍在原位。",
    "再执行一次第一个 CCX。它不会触碰保存最终结果的第 3 位。",
  ],
  explanation: [
    "先计算 ab，再将它异或到 t。此时第 2 位仍为 ab。",
    "相同的 CCX 使辅助位变为 ab ⊕ ab = 0。所有分支都归零后，辅助位可以独立复用。",
  ],
  en: {
    title: "Clean a work qubit",
    tags: ["Uncomputation", "Ancilla"],
    goal: "Return temporary storage to zero after using its result.",
    task: "Qubit 2 is an ancilla initialized to 0. Flip qubit 3 when qubits 0 and 1 are both 1. Use only CCX from the first two qubits into qubit 2 and CX from 2 to 3. Restore the ancilla.",
    concept: {
      question: "How can we return a borrowed qubit in its original state?",
      context:
        "The connections prevent the two inputs from controlling the target directly. Borrow a qubit initialized to 0, compute the AND there and use it to control the target. The answer has arrived, yet the borrowed qubit still records the condition.",
      idea: "Both inputs survive, so the same condition can be computed again. XOR it into the borrowed qubit to cancel the temporary value. This reversal of temporary work is called uncomputation. It can also disentangle the borrowed qubit from the data.",
      experiment:
        "Trace qubit 2 on |0011⟩. It goes from 0 to 1 and should return to 0 after the target flips, giving |1011⟩. On |00++⟩ check that every term also returns the borrowed qubit.",
    },
    check: {
      question: "Qubit 3 is correct. Why does the starter fail on |0011⟩?",
      answer:
        "It gives |1111⟩. The target is |1011⟩. The ancilla still holds the AND of the controls.",
    },
    hints: [
      "The first CCX stores ab on the ancilla. After CX updates the target, a and b are still available.",
      "Repeat the first CCX. It leaves qubit 3 and its final result untouched.",
    ],
    explanation: [
      "First compute ab and XOR it into t. Qubit 2 still contains ab.",
      "The same CCX gives the ancilla ab ⊕ ab = 0. Returning it to zero on every branch makes it independently reusable.",
    ],
  },
  equation: String.raw`\ket{t\,0\,b\,a}\longmapsto\ket{(t\oplus ab)\,0\,b\,a}`,
  starter: "qc.ccx(0, 1, 2)\nqc.cx(2, 3)",
  solution: "qc.ccx(0, 1, 2)\nqc.cx(2, 3)\nqc.ccx(0, 1, 2)",
  cases: [
    ...[0, 1, 2, 3, 8, 9, 10, 11].map((b) => state(4, [["ccx", 0, 1, 3]], b)),
    state(
      4,
      [["ccx", 0, 1, 3]],
      0,
      [
        ["h", 0],
        ["h", 1],
      ],
      "|00++⟩",
    ),
  ],
} satisfies Problem;
