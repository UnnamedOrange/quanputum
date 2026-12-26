import { transform, type Problem } from "../model.ts";

export default {
  id: "phase-tag",
  explore: {
    inputs: ["|++⟩"],
    options: [
      { label: ["直接 CZ", "CZ"], ops: [["cz", 0, 1]] },
      {
        label: ["翻左位再还原", "Wrap left"],
        ops: [
          ["x", 1],
          ["cz", 0, 1],
          ["x", 1],
        ],
      },
      {
        label: ["翻右位再还原", "Wrap right"],
        ops: [
          ["x", 0],
          ["cz", 0, 1],
          ["x", 0],
        ],
      },
    ],
    focus: [
      "在 CZ 前后翻转同一位。分别用 q0 和 q1 做这两次翻转，哪个基态的振幅会变号？",
      "Flip the same qubit before and after CZ. Compare using q0 with using q1. Which basis amplitude changes sign in each case?",
    ],
  },
  chapter: "branches",
  order: 20,
  review: "open-control",
  level: "简单",
  allowed: ["x", "cz"],
  budget: 3,
  title: "把负号移到 01",
  tags: ["状态标记", "零控制"],
  goal: "用临时翻转改变 CZ 匹配的基态。",
  task: "只给 |01⟩ 项乘 −1，保持所有分量原来的位置。任意叠加输入都要满足这个规则。",
  concept: {
    question: "CZ 只标记 11，怎样让负号落在 01 上？",
    context:
      "目标 01 和触发条件 11 只差左位。先翻转左位，原来的 01 就成了新的 11。由于翻转可逆，别的输入不会同时占据这一行。",
    idea: "在临时编号下给 11 加负号，再把左位翻回去。还原位置会把振幅连同它的负号一起搬回 01，其余各项也回到原来的位置。",
    experiment:
      "以 |++⟩ 为输入，比较 CZ 之后和整个电路结束时的相对符号。负号应当先出现在 11 上，最后出现在 01 上。",
  },
  check: {
    question: "若临时翻转第 0 位，会标记哪个基态？",
    answer: "|10⟩。它在右位翻转后恰好变成 |11⟩。",
  },
  hints: [
    "比较 |01⟩ 和 |11⟩，只有最左位不同。",
    "先翻转第 1 位，在 CZ 之后把它翻回去。",
  ],
  explanation: [
    "第一个 X 将 |01⟩ 移到 |11⟩，又把原来的 |11⟩ 移开。CZ 因此只给原来的 |01⟩ 变号。",
    "第二个 X 恢复基态的位置。输入 |++⟩ 时，输出中 |01⟩ 的振幅应为 −1/2。",
  ],
  en: {
    title: "Move the minus sign to 01",
    tags: ["State marking", "Open control"],
    goal: "Change the state selected by CZ using a temporary flip.",
    task: "Negate only the |01⟩ term, keeping every component in its original position. The rule must hold for any superposition.",
    concept: {
      question: "How can a gate that marks 11 put a minus sign on 01?",
      context:
        "The desired label 01 differs from 11 only on the left. Flip that digit temporarily so the original 01 occupies row 11. Reversibility ensures no other input can occupy the same row.",
      idea: "Mark 11 in the temporary labeling, then reverse the flip. The amplitude carries its minus sign back to 01 and all other terms return to their original rows.",
      experiment:
        "For input |++⟩, compare the relative signs just after CZ and at the end of the circuit. The minus sign should first occur on 11 and finally on 01.",
    },
    check: {
      question: "Which state would be marked by temporarily flipping qubit 0?",
      answer: "|10⟩. Flipping its right bit takes it to |11⟩.",
    },
    hints: [
      "Compare |01⟩ with |11⟩. Only the left bit differs.",
      "Flip qubit 1 before CZ and flip it back afterward.",
    ],
    explanation: [
      "The first X moves |01⟩ into |11⟩ and moves the original |11⟩ away. CZ therefore negates only the original |01⟩.",
      "The second X restores the basis positions. For input |++⟩ the output amplitude for |01⟩ should now be −1/2.",
    ],
  },
  equation: String.raw`\operatorname{diag}(1,-1,1,1)`,
  starter: "qc.cz(0, 1)",
  solution: "qc.x(1)\nqc.cz(0, 1)\nqc.x(1)",
  cases: transform(2, [
    ["x", 1],
    ["cz", 0, 1],
    ["x", 1],
  ]),
} satisfies Problem;
