import { transform, type Problem } from "../model.ts";

export default {
  id: "cx-basis",
  explore: {
    inputs: ["|01⟩", "|00⟩", "|11⟩", "|10⟩"],
    options: [
      { label: ["直接 CZ", "CZ"], ops: [["cz", 0, 1]] },
      {
        label: ["先做 H", "H then CZ"],
        ops: [
          ["h", 1],
          ["cz", 0, 1],
        ],
      },
      {
        label: ["再做 H", "Add final H"],
        ops: [
          ["h", 1],
          ["cz", 0, 1],
          ["h", 1],
        ],
      },
    ],
    focus: [
      "H 只加在 q₁。比较 q₀ 为 0 和 1 时的相对符号，再看第二个 H 读出了什么。",
      "Both H gates act on q₁. Compare the sign for q₀ equal to 0 and 1, then see what the second H reads.",
    ],
  },
  chapter: "branches",
  order: 60,
  review: "interference",
  level: "简单",
  allowed: ["h", "cz"],
  budget: 3,
  title: "把 CZ 转成 CX",
  tags: ["基变换", "受控门"],
  goal: "把单比特换基方法应用到受控操作。",
  task: "仅用 H 和 CZ 实现由第 0 位控制、第 1 位翻转的 CX。所有基态和叠加输入都必须正确。",
  concept: {
    question: "只有受控变号，怎样实现受控翻转？",
    context:
      "把右位的两种取值分开考虑。它是 0 时左位要保持原样，是 1 时左位要做 X。CZ 已能选择正确的条件，只差把条件内的 Z 改成 X。",
    idea: "在目标位上借用 HZH = X。条件成立时两个 H 夹住 Z，条件不成立时中间没有动作，两个 H 自己抵消。两种情况下控制位都不参与换基。",
    experiment:
      "对比 |00⟩ 和 |01⟩。第一个 H 后左位都是加态，CZ 后只有第二例变成减态。最后一个 H 将差别还原为 0 或 1。",
  },
  check: {
    question: "若两个 H 都放在第 0 位，会实现哪个方向的 CX？",
    answer:
      "会变为第 1 位控制第 0 位。CZ 本身对称，两侧的 H 决定了哪个位置变成翻转目标。",
  },
  hints: [
    "分别讨论第 0 位为 0 和 1 的分支。前者的两个 H 应互相抵消。",
    "把 CZ 放在两个 H 之间，两个 H 都选第 1 位。",
  ],
  explanation: [
    "控制为 0 时，目标上执行 HH，等效于恒等门。控制为 1 时，执行 HZH，等效于 X。",
    "两个分支都没有额外相位，因此在控制位处于叠加态时也与 CX 完全等价。",
  ],
  en: {
    title: "Turn CZ into CX",
    tags: ["Basis change", "Controlled gates"],
    goal: "Apply a one-qubit change of basis to a controlled operation.",
    task: "Implement CX from qubit 0 to qubit 1 with only H and CZ. Match every basis input and their superposition.",
    concept: {
      question: "How can a controlled sign change become a controlled flip?",
      context:
        "Consider the right digit separately. A 0 requires the identity on the left and a 1 requires X. CZ already checks the desired condition. We only need to turn Z into X when enabled.",
      idea: "Use HZH = X on the target. With the condition enabled, Z acts between the two H gates. With it disabled, the H gates cancel each other. The control stays in its original basis throughout.",
      experiment:
        "Compare |00⟩ and |01⟩. Both left qubits are plus after the first H. Only the second becomes minus after CZ. The last H reads that difference as 0 or 1.",
    },
    check: {
      question:
        "Which direction would CX take if both H gates acted on qubit 0?",
      answer:
        "Qubit 1 would control qubit 0. CZ is symmetric and the surrounding H gates select the target.",
    },
    hints: [
      "Consider qubit 0 equal to 0 and to 1 separately. In the first branch the H gates should cancel.",
      "Put CZ between two H gates on qubit 1.",
    ],
    explanation: [
      "With control 0 the target sees HH, the identity. With control 1 it sees HZH, which equals X.",
      "Neither branch acquires an extra phase, so the construction also matches CX when the control is in superposition.",
    ],
  },
  equation: String.raw`H_1\,\mathrm{CZ}_{0,1}\,H_1=\mathrm{CX}_{0,1}`,
  starter: "qc.cz(0, 1)",
  solution: "qc.h(1)\nqc.cz(0, 1)\nqc.h(1)",
  cases: transform(2, [["cx", 0, 1]]),
} satisfies Problem;
