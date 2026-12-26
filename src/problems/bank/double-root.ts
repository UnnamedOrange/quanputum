import { transform, type Problem } from "../model.ts";

export default {
  id: "double-root",
  explore: {
    inputs: ["|0⟩", "|1⟩", "|+⟩"],
    options: [
      { label: "√X", ops: [["sx", 0]] },
      {
        label: "√X → √X†",
        ops: [
          ["sx", 0],
          ["sxdg", 0],
        ],
      },
      {
        label: "√X → √X",
        ops: [
          ["sx", 0],
          ["sx", 0],
        ],
      },
    ],
    focus: [
      "从 |0⟩ 出发做一次 √X，再分别接 √X 或 √X†。哪一种会翻转到 |1⟩，哪一种会恢复 |0⟩？",
      "Apply √X to |0⟩, then follow it with either √X or √X†. Which sequence gives |1⟩ and which restores |0⟩?",
    ],
  },
  chapter: "roots",
  order: 70,
  review: "undo-root",
  level: "简单",
  allowed: ["sx", "sxdg"],
  budget: 2,
  title: "两次半翻转",
  tags: ["逆门", "干涉"],
  goal: "区分累积两个半翻转与撤销一次半翻转。",
  task: "用 √X 或 √X† 合成 X。初始电路让输入原样返回，改动其中一个门，使两个基态互换且 |+⟩ 不变。",
  concept: {
    question: "两个半翻转怎样配对才会得到完整的 X？",
    context:
      "把 √X 和它的逆门接在一起，前一步建立的相位差会被后一步撤销。要得到完整翻转，就得让两步朝同一方向累积。",
    idea: "两个正向半翻转按定义得到 X。两个反向半翻转得到 X 的逆，而翻转本身可以撤销翻转，所以反向走两步也有效。",
    experiment:
      "对 |0⟩ 观察第二步。回到 |0⟩ 说明两步相互撤销，落在 |1⟩ 说明完成了翻转。最后检查 |+⟩ 是否保持原样。",
  },
  check: {
    question: "同一位上接连做四次 √X，整个过程相当于什么？",
    answer:
      "每两次组成一个 X，四次就组成两个 X。它们相互撤销，等效于恒等变换。",
  },
  hints: [
    "当前电路中两步方向相反。跟踪第一个输入的中间态和最终态。",
    "保留第一步，把第二步换成同方向的 √X。",
  ],
  explanation: [
    "连续两次 √X 合成 X，因此 |0⟩ 最终到达 |1⟩，|1⟩ 最终到达 |0⟩。",
    "两个门各自保持 |+⟩。单步执行可以看到，中间一度分散的概率怎样在第二步重新集中。",
  ],
  en: {
    title: "Combine two half flips",
    tags: ["Inverse gates", "Interference"],
    goal: "Tell two accumulating half flips from a flip followed by its inverse.",
    task: "Build X with √X or √X†. The starter restores the input. Change one gate so that the basis states exchange and |+⟩ stays fixed.",
    concept: {
      question: "Which pair of half flips completes an X?",
      context:
        "Putting √X next to its inverse undoes the phase difference built in the first step. To complete the flip, the two steps must accumulate in the same direction.",
      idea: "Two forward half flips give X by definition. Two backward half flips give the inverse of X. A flip is its own inverse, so two backward steps also work.",
      experiment:
        "Watch the second step on |0⟩. Returning to |0⟩ means the steps canceled. Reaching |1⟩ means the flip completed. Finally check that |+⟩ stays intact.",
    },
    check: {
      question: "What do four consecutive √X gates on one qubit do?",
      answer:
        "Each pair makes X. Two X gates cancel, so the four gates together perform the identity.",
    },
    hints: [
      "The starter uses opposite directions. Compare the intermediate and final states on the first input.",
      "Keep the first gate and replace the second with another forward √X.",
    ],
    explanation: [
      "Two consecutive √X gates give X. This sends |0⟩ to |1⟩ and |1⟩ to |0⟩.",
      "Each gate preserves |+⟩. Step through a basis input to see the spread of probability concentrate again after the second gate.",
    ],
  },
  equation: String.raw`(\sqrt X)^2=X,\qquad X^{-1}=X`,
  starter: "qc.sx(0)\nqc.sxdg(0)",
  solution: "qc.sx(0)\nqc.sx(0)",
  cases: transform(1, [["x", 0]]),
} satisfies Problem;
