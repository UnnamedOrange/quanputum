import { transform, type Problem } from "../model.ts";

export default {
  id: "compare-cx",
  explore: {
    inputs: ["|++⟩", "|01⟩", "|11⟩"],
    options: [
      { label: "CRX(π)", ops: [["crx", Math.PI, 0, 1]] },
      {
        label: "CRX → S(q₀)",
        ops: [
          ["crx", Math.PI, 0, 1],
          ["s", 0],
        ],
      },
      {
        label: "CRX → S(q₁)",
        ops: [
          ["crx", Math.PI, 0, 1],
          ["s", 1],
        ],
      },
    ],
    focus: [
      "在等幅输入上找到带 −i 的两行。两行共同的那一位是哪一位？只在那里补相位试试。",
      "Find the two rows with a factor of −i on equal input. Which bit do they have in common? Try compensating there.",
    ],
  },
  chapter: "controlled-angles",
  order: 30,
  review: "controlled-rx",
  level: "简单",
  allowed: ["crx", "s"],
  budget: 2,
  title: "补偿受控翻转的相位",
  tags: ["分支相位", "门合成"],
  goal: "利用控制位上的相位门同时校正一整组分量。",
  task: "初始电路使用 CRX(π) 翻转第 1 位。增加一个 S，使它在所有输入上等价于第 0 位控制第 1 位的 CX。",
  concept: {
    question: "怎样一次消掉受控翻转留下的两个 −i？",
    context:
      "CRX(π) 已把需要交换的两行放对了位置。偏差集中在 01 和 11，它们的左位不同，右位却都是 1。只给这一组乘一个 i，就能抵消 −i。",
    idea: "用共同的那一位选择要补偿的分量。把 S 放在控制线上，右位为 1 的两项都会得到 i，另两项完全不动。补偿后就只剩 CX 的交换作用。",
    experiment:
      "用 |++⟩ 在 S 前后各看一次。负虚数应变回正实数。再输入 |01⟩，检查补相位没有撤销翻转。",
  },
  check: {
    question: "若在目标位使用 S，哪些输出位置会被改动？",
    answer:
      "|10⟩ 和 |11⟩。需要补偿的其实是 |01⟩ 和 |11⟩，选错位置会遗漏一项并误改一项。",
  },
  hints: [
    "找出能把 −i 变为 1 的因子。",
    "S 会给所选位置为 1 的所有分量乘 i。把它放在控制位上。",
  ],
  explanation: [
    "CRX(π) 对两条激活分支执行 −iX。第 0 位上的 S 给它们同时乘 i。",
    "两个因子相消，剩下的作用正好是 X。控制为 0 的分支始终保持原样。",
  ],
  en: {
    title: "Correct a controlled flip",
    tags: ["Branch phase", "Synthesis"],
    goal: "Use one phase gate on the control to correct an entire branch.",
    task: "The starter uses CRX(π) to flip qubit 1. Add one S so the circuit matches CX from 0 to 1 on every input.",
    concept: {
      question: "How can one operation cancel both factors of −i?",
      context:
        "CRX(π) already exchanges the right pair. The error is confined to 01 and 11, which differ on the left but share a 1 on the right. Multiplying just that group by i cancels −i.",
      idea: "Use the common digit to select the terms to correct. S on the control wire adds i to both terms ending in 1 and leaves the other two alone. This leaves precisely the exchange performed by CX.",
      experiment:
        "Compare |++⟩ before and after S. The negative imaginary entries should become positive real. Try |01⟩ too and verify the correction preserved the flip.",
    },
    check: {
      question: "Which output positions would an S on the target change?",
      answer:
        "It would change |10⟩ and |11⟩. The needed pair is |01⟩ and |11⟩. The wrong wire misses one term and alters an unrelated one.",
    },
    hints: [
      "Find the factor that takes −i to 1.",
      "S multiplies all terms with a 1 on the selected wire by i. Put it on the control.",
    ],
    explanation: [
      "CRX(π) acts as −iX on the active branch. S on qubit 0 multiplies both affected terms by i.",
      "The two factors cancel and leave exactly X. The control-0 branch remains unchanged.",
    ],
  },
  equation: String.raw`i\cdot(-i)=1`,
  starter: "qc.crx(pi, 0, 1)",
  solution: "qc.crx(pi, 0, 1)\nqc.s(0)",
  cases: transform(2, [["cx", 0, 1]]),
} satisfies Problem;
