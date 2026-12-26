import { gateLesson, state, type Problem } from "../model.ts";

export default {
  id: "undo-root",
  chapter: "roots",
  order: 60,
  ...gateLesson(["sxdg", 0]),
  review: "root-x",
  level: "简单",
  title: "√X† 门 · 撤销半次翻转",
  tags: ["SXdg", "逆门"],
  goal: "用逆门恢复经过 √X 的两个基态。",
  task: "两个输入分别由 |0⟩、|1⟩ 经过一次 √X 得到。用同一个逆操作还原各自的基态。",
  concept: {
    question: "经历半次翻转后，还能找回原来的基态吗？",
    context:
      "从 0 和 1 出发，各做一次 √X 后概率都是一半。两个输入的复振幅排列却不同，原来的信息仍在。再做同一个门会完成翻转，离起点更远了。",
    idea: "要沿原路返回，用 √X 的逆门。它把两项重新合并，让通向错误基态的贡献抵消。这个过程对两种输入都成立，无须先测出是哪一种。",
    experiment:
      "分别对 √X|0⟩ 和 √X|1⟩ 施加同一个逆门。操作前两种读数的概率相等，操作后应当分别确定地读到 0 和 1。",
  },
  check: {
    question: "若再用一次正向 √X，第一个输入最终是 |0⟩ 还是 |1⟩？",
    answer: "是 |1⟩。两次正向 √X 实现 X，恰好翻转原本的 |0⟩。",
  },
  hints: [
    "把输入制备的 √X 和你添加的门连起来看，整个过程应为恒等变换。",
    "√X 的逆门叫作 `sxdg`。不要额外准备输入。",
  ],
  explanation: [
    "第一个用例中，√X† 让通往 |1⟩ 的两项振幅相消，全部概率回到 |0⟩。",
    "第二个用例中，相消发生在另一个输出上。相同的逆操作恢复了 |1⟩。",
  ],
  en: {
    title: "√X† gate · Undo half a flip",
    tags: ["SXdg", "Inverse gate"],
    goal: "Restore two basis states after a square root of X.",
    task: "The inputs were prepared by applying √X to |0⟩ and |1⟩ respectively. Recover each original state with the same inverse operation.",
    concept: {
      question: "Can we recover the original basis state after half a flip?",
      context:
        "Starting from either 0 or 1, one √X gives equal probabilities. The complex amplitudes appear in different orders, so the original information survives. Repeating the gate would complete the flip.",
      idea: "Retrace the operation with the inverse of √X. It recombines the amplitudes so contributions to the wrong basis state cancel. This works for either input without first measuring which one it is.",
      experiment:
        "Apply the same inverse gate to √X|0⟩ and √X|1⟩. Both inputs give equal odds before the gate. The outputs should give 0 and 1 respectively with certainty.",
    },
    check: {
      question:
        "If you apply forward √X again, will the first case end at |0⟩ or |1⟩?",
      answer:
        "It ends at |1⟩. Two forward square roots implement X and flip the original |0⟩.",
    },
    hints: [
      "Consider the preparation and your gate together. Their overall action should be the identity.",
      "The inverse of √X is named `sxdg`. The input is already prepared.",
    ],
    explanation: [
      "For the first case √X† cancels the contributions to |1⟩, returning all probability to |0⟩.",
      "In the second case cancellation occurs at the other output. The same inverse operation restores |1⟩.",
    ],
  },
  equation: String.raw`(\sqrt X)^\dagger\sqrt X=I`,
  solution: "qc.sxdg(0)",
  cases: [0, 1].map((b) =>
    state(1, [["sxdg", 0]], b, [["sx", 0]], b ? "√X|1⟩" : "√X|0⟩"),
  ),
} satisfies Problem;
