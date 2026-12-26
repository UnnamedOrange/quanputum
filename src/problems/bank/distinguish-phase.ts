import { transform, type Problem } from "../model.ts";

export default {
  id: "distinguish-phase",
  explore: {
    inputs: ["|++⟩", "|01⟩", "|11⟩"],
    options: [
      { label: "CRZ(90°)", ops: [["crz", Math.PI / 2, 0, 1]] },
      {
        label: ["补 45°", "Add 45°"],
        ops: [
          ["crz", Math.PI / 2, 0, 1],
          ["p", Math.PI / 4, 0],
        ],
      },
      {
        label: ["补 90°", "Add 90°"],
        ops: [
          ["crz", Math.PI / 2, 0, 1],
          ["p", Math.PI / 2, 0],
        ],
      },
    ],
    focus: [
      "把补偿放在控制位 q₀ 上。比较 01 和 11 两行，哪种补偿让 01 回到实轴正方向？",
      "Compensate on control q₀. Compare 01 and 11. Which angle brings 01 back to the positive real axis?",
    ],
  },
  chapter: "controlled-angles",
  order: 70,
  review: "controlled-rz",
  level: "简单",
  allowed: ["p", "crz"],
  budget: 2,
  title: "从 CRZ 得到 CP",
  tags: ["条件相位", "相位补偿"],
  goal: "给激活分支整体加上一个半角。",
  task: "已有一个由第 0 位控制的 CRZ(π/2)。只增加一个 P，让完整电路实现 CP(π/2)。",
  concept: {
    question: "CRZ 已经转对了相对角度，为什么还差一个门？",
    context:
      "在右位为 1 的分支内，CRZ 让 01、11 分别转 −45°、45°。CP 要求 0°、90°。两组都相差 90°，但整条受控分支相对未触发分支慢了 45°。",
    idea: "逐行计算还差的角度。01 和 11 都需要补 45°，00 和 10 无需补偿。给它们共有的控制位施加一次 P，就可以把同一个偏移加到这两项上。",
    experiment:
      "用 |++⟩ 对照补偿前后。01 应回到正实轴，11 应转到正虚轴，四项的概率都保持 25%。",
  },
  check: {
    question: "如果只看激活分支内部的相位差，能区分 CRZ 和 CP 吗？",
    answer:
      "不能。两者在这个分支内部的相位差相同。还要和未激活分支比较，才能看出共同偏移。",
  },
  hints: ["找出 |01⟩ 和 |11⟩ 共同为 1 的那一位。", "在第 0 位加上 P(π/4)。"],
  explanation: [
    "补偿后 |01⟩ 的相位角为 −π/4 + π/4 = 0，|11⟩ 为 π/4 + π/4 = π/2。",
    "第 0 位为 0 的分量没有经过任何相位调整。最终只有 |11⟩ 得到 i，等价于 CP(π/2)。",
  ],
  en: {
    title: "Convert CRZ to CP",
    tags: ["Conditional phase", "Compensation"],
    goal: "Add a shared half angle to the active branch.",
    task: "The starter applies CRZ(π/2) controlled by qubit 0. Add just one P to implement CP(π/2).",
    concept: {
      question:
        "Why does CRZ need another gate if the relative angle is right?",
      context:
        "Within the enabled branch CRZ turns 01 and 11 by −45° and 45°. CP requires 0° and 90°. Both pairs are 90° apart, but the entire enabled branch lags the untouched branch by 45°.",
      idea: "Compute the missing angle in each row. Both 01 and 11 need 45° while 00 and 10 need nothing. One P on their shared control applies precisely that offset to both terms.",
      experiment:
        "Compare |++⟩ before and after correction. Row 01 should return to the positive real axis and 11 should reach the positive imaginary axis. All four probabilities stay at 25%.",
    },
    check: {
      question:
        "Can you distinguish CRZ from CP by comparing only phases within the active branch?",
      answer:
        "No. The two gates give the same phase difference inside that branch. Compare with the inactive branch to reveal the common offset.",
    },
    hints: [
      "Find the wire that is 1 in both |01⟩ and |11⟩.",
      "Add P(π/4) on qubit 0.",
    ],
    explanation: [
      "After correction the phase on |01⟩ is −π/4 + π/4 = 0. The phase on |11⟩ is π/4 + π/4 = π/2.",
      "Terms with qubit 0 equal to 0 acquire no phase. Only |11⟩ receives i, which is exactly CP(π/2).",
    ],
  },
  equation: String.raw`\mathrm{CP}(\theta)=P_0(\theta/2)\,\mathrm{CRZ}_{0,1}(\theta)`,
  starter: "qc.crz(pi / 2, 0, 1)",
  solution: "qc.crz(pi / 2, 0, 1)\nqc.p(pi / 4, 0)",
  cases: transform(2, [["cp", Math.PI / 2, 0, 1]]),
} satisfies Problem;
