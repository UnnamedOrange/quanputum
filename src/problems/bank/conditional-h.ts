import { gateLesson, transform, type Problem } from "../model.ts";

export default {
  id: "conditional-h",
  chapter: "branches",
  order: 40,
  ...gateLesson(["ch", 0, 1]),
  review: "low-superposition",
  level: "简单",
  title: "CH 门 · 条件叠加",
  tags: ["受控 H"],
  goal: "仅在选定的控制分支中对目标位施加 H。",
  task: "用右位控制左位。对 |00⟩ 和 |10⟩ 保持原态，对 |01⟩ 和 |11⟩ 分别把左位变成 |+⟩ 和 |−⟩。",
  concept: {
    question: "能只让满足条件的输入产生叠加吗？",
    context:
      "从 |00⟩ 和 |01⟩ 出发，左位都是 0。若直接对左位做 H，两种输入都会产生两项。现在只想让右位是 1 的那种输入分开。",
    idea: "让右位控制 H，就得到 CH。触发时仍遵循完整的 H 规则，左位为 0 产生两个同号振幅，左位为 1 产生两个异号振幅。控制条件不成立的项直接通过。",
    experiment:
      "先比较 |00⟩ 与 |01⟩ 的输出行数，再比较 |01⟩ 与 |11⟩ 的振幅符号。前一组检验条件，后一组检验 H。",
  },
  check: {
    question: "输入 |11⟩ 时，哪个分量会带负号？",
    answer: "|11⟩ 项。左位从 |1⟩ 经 H 变成 |−⟩，右位始终为 1。",
  },
  hints: [
    "对比 |01⟩ 与 |10⟩ 两个输入，只有前者应该出现两个测量结果。",
    "第 0 位为控制位，第 1 位为 H 的目标位。",
  ],
  explanation: [
    "右位为 0 时，两个基态直接通过。右位为 1 时只对左位使用 H 的两条变换规则。",
    "若两个控制分支都存在，仍然要在同一个量子态中相加。下一题会观察一个分支保持、另一个分支分开的结果。",
  ],
  en: {
    title: "CH gate · Conditional superposition",
    tags: ["Controlled H"],
    goal: "Apply H to the target only in the selected control branch.",
    task: "Use the right qubit to control the left. Keep |00⟩ and |10⟩ unchanged. For |01⟩ and |11⟩ take the left bit to |+⟩ and |−⟩ respectively.",
    concept: {
      question: "Can we create a superposition only when a condition holds?",
      context:
        "On |00⟩ and |01⟩ the left digit is 0. An H on the left would split either input into two terms. We want that split only when the right digit is 1.",
      idea: "Use the right digit to control H, giving CH. When enabled, H follows its full rule. A left 0 yields matching signs and a left 1 yields opposite signs. Terms outside the condition pass through.",
      experiment:
        "Compare row counts for |00⟩ and |01⟩, then amplitude signs for |01⟩ and |11⟩. The first comparison tests the control and the second tests H.",
    },
    check: {
      question: "Which term is negative for input |11⟩?",
      answer:
        "The |11⟩ term. H turns the left |1⟩ into |−⟩ while the right bit stays 1.",
    },
    hints: [
      "Compare inputs |01⟩ and |10⟩. Only the first should produce two possible outcomes.",
      "Use qubit 0 as the control and qubit 1 as the target of H.",
    ],
    explanation: [
      "Both basis states with right bit 0 pass through unchanged. With right bit 1, apply the two rules of H to the left qubit.",
      "When both control branches are present, they remain parts of one state. The next exercise keeps one branch intact and splits the other.",
    ],
  },
  equation: String.raw`\mathrm{CH}\ket{01}=\frac{\ket{01}+\ket{11}}{\sqrt2}`,
  starter: "qc.ch(1, 0)",
  solution: "qc.ch(0, 1)",
  cases: transform(2, [["ch", 0, 1]]),
} satisfies Problem;
