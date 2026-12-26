import { transform, type Problem } from "../model.ts";

export default {
  id: "mark-zero",
  explore: {
    inputs: ["|++⟩"],
    options: [
      { label: "CZ", ops: [["cz", 0, 1]] },
      {
        label: ["翻转后标记", "Flip then mark"],
        ops: [
          ["x", 0],
          ["x", 1],
          ["cz", 0, 1],
        ],
      },
      {
        label: ["再恢复位序", "Undo both flips"],
        ops: [
          ["x", 0],
          ["x", 1],
          ["cz", 0, 1],
          ["x", 0],
          ["x", 1],
        ],
      },
    ],
    focus: [
      "四行的概率一直相同。观察唯一的负号，在哪一步才移到 00？",
      "All probabilities stay equal. At which step does the single minus sign reach 00?",
    ],
  },
  chapter: "algorithms",
  order: 10,
  review: "phase-tag",
  level: "简单",
  allowed: ["x", "cz"],
  budget: 5,
  title: "标记全零分量",
  tags: ["相位标记", "反射"],
  goal: "在不改变基态位置的前提下，只翻转一个振幅的符号。",
  task: "对两位寄存器中的 |00⟩ 项施加负号，其余三个分量不变。检查 |++⟩ 上的四个振幅。",
  concept: {
    question: "怎样给一个候选做标记，又不改变各候选的概率？",
    context:
      "把目标振幅直接改大，会牵动其他项的概率。可以先只留一个符号差别。振幅 a 变成 −a，大小不变，后面再让各项干涉，就有机会读出这个标记。",
    idea: String.raw`想只标记 00，先把它移到 CZ 能选中的 11，变号后还原。公式里 $\ket{00}\!\bra{00}$ 取出 00 这一项。用原态减去它的两倍，目标振幅变成 $a-2a=-a$，其他项原样保留。`,
    experiment:
      "以 |++⟩ 为输入，四个振幅都从 0.5 开始。只有 |00⟩ 的振幅应变为 −0.5。测量时四种结果是否仍然等可能？",
  },
  check: {
    question: "反复执行这个相位标记两次，测量概率和振幅会有什么变化？",
    answer: "振幅全部恢复原值。|00⟩ 连续两次变号，其他项始终不变。",
  },
  hints: [
    "CZ 能直接给 |11⟩ 变号。要让原来的 |00⟩ 进入这个位置，需要翻转两位。",
    "先翻转两位，再做 CZ，最后把两位翻回去。",
  ],
  explanation: [
    "前两个 X 完成 |00⟩ 与 |11⟩ 的对调，同时交换另外两个位置。CZ 只标记此刻位于 |11⟩ 的分量。",
    "后两个 X 恢复所有位置。对均匀输入，结果为 (−1, 1, 1, 1)/2，概率分布依旧均匀。",
  ],
  en: {
    title: "Mark the all-zero term",
    tags: ["Phase marking", "Reflection"],
    goal: "Negate one amplitude without moving any basis position.",
    task: "Negate the |00⟩ term of a two-qubit register and keep the other three terms unchanged. Inspect all four amplitudes on |++⟩.",
    concept: {
      question:
        "How can we mark a candidate without changing the probabilities?",
      context:
        "Making the target amplitude larger would require redistributing probability. Instead, first record a difference in sign. Changing a to −a preserves its magnitude. Later interference can reveal this mark.",
      idea: String.raw`To mark only 00, move it to 11 where CZ can select it, negate it and move it back. In the formula $\ket{00}\!\bra{00}$ extracts the 00 term. Subtract twice that term from the state and its amplitude becomes $a-2a=-a$. Every other term stays intact.`,
      experiment:
        "For input |++⟩, the four amplitudes start at 0.5. Only the amplitude for |00⟩ should become −0.5. Are the four outcomes still equally likely?",
    },
    check: {
      question:
        "What happens to the probabilities and amplitudes if you apply this mark twice?",
      answer:
        "Every amplitude returns to its original value. The |00⟩ sign flips twice while all other terms stay fixed.",
    },
    hints: [
      "CZ directly negates |11⟩. To put the original |00⟩ at that position, flip both qubits.",
      "Flip both wires, apply CZ, then flip both back.",
    ],
    explanation: [
      "The first two X gates exchange |00⟩ with |11⟩ and also exchange the other pair. CZ marks only the term now at |11⟩.",
      "The last two X gates restore the positions. On the uniform input the result is (−1, 1, 1, 1)/2 with uniform probabilities.",
    ],
  },
  equation: String.raw`M_{00}=I-2\ket{00}\!\bra{00}`,
  starter: "qc.cz(0, 1)",
  solution: "qc.x([0, 1])\nqc.cz(0, 1)\nqc.x([0, 1])",
  cases: transform(2, [
    ["x", 0],
    ["x", 1],
    ["cz", 0, 1],
    ["x", 0],
    ["x", 1],
  ]),
} satisfies Problem;
