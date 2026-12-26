import { gateLesson, transform, type Problem } from "../model.ts";

export default {
  id: "controlled-swap",
  chapter: "three-wires",
  order: 30,
  ...gateLesson(["cswap", 0, 1, 2]),
  review: "mirror-ends",
  level: "简单",
  title: "CSWAP 门 · 条件交换",
  tags: ["Fredkin", "路由"],
  goal: "保留一条控制线，按条件互换其余两位。",
  task: "仅当最右位为 1 时，交换第 1、2 位。控制位与两条被交换的线必须分开。",
  concept: {
    question: "如何用一位决定两路数据是否交换？",
    context:
      "无条件 SWAP 会把所有输入的两路数据对调。现在要给同一对数据两种去向，控制为 0 时直通，为 1 时交叉。决定去向的那一位也必须保留。",
    idea: "给 SWAP 加一个独立控制位，得到 CSWAP，又叫 Fredkin 门。第一个参数提供控制条件，后两个指定被交换的线。互换这两条数据线的参数次序，效果不变。",
    experiment:
      "比较 |010⟩ 和 |011⟩。它们的数据相同，控制位不同。第一个输入应保持不变，第二个应变成 |101⟩。若两位数据相同，还能看出交换发生过吗？",
  },
  check: {
    question: "对 |101⟩ 连续使用两次相同的 CSWAP，最后会得到什么？",
    answer:
      "最右位始终为 1。第一次把 101 换成 011，第二次又交换回来，得到 101。",
  },
  hints: [
    "检查 |010⟩。控制位为 0 时它必须保持不变。",
    "把 0 放在第一个参数，1 和 2 放在后面。",
  ],
  explanation: [
    "右位为 0 的四个基态不变。右位为 1 时，|011⟩ 与 |101⟩ 互换。",
    "|001⟩ 和 |111⟩ 的数据位相等，交换不会改变它们。这解释了为何只测试全 1 输入不够。",
  ],
  en: {
    title: "CSWAP gate · Conditional exchange",
    tags: ["Fredkin", "Routing"],
    goal: "Use one control to exchange two other wires conditionally.",
    task: "Exchange qubits 1 and 2 only when the rightmost bit is 1. Keep the control distinct from both data wires.",
    concept: {
      question: "How can one bit decide whether two data wires trade places?",
      context:
        "An unconditional SWAP exchanges the data for every input. We need two routes for the same data, straight through on 0 and crossed on 1. The bit choosing the route must also survive.",
      idea: "Give SWAP a separate control to obtain CSWAP, the Fredkin gate. The first argument supplies the condition and the other two select the data wires. Interchanging those two data arguments leaves the operation unchanged.",
      experiment:
        "Compare |010⟩ with |011⟩. They have identical data and different control bits. The first should stay unchanged and the second should become |101⟩. Could identical data bits reveal whether a swap took place?",
    },
    check: {
      question: "What do two identical controlled swaps do to |101⟩?",
      answer:
        "The right digit stays 1. The first swap sends 101 to 011 and the second returns it to 101.",
    },
    hints: [
      "Check |010⟩. With control 0 it must stay unchanged.",
      "Place 0 first and list 1 and 2 afterward.",
    ],
    explanation: [
      "All four states with right bit 0 remain fixed. With right bit 1, |011⟩ and |101⟩ exchange.",
      "Both data bits match in |001⟩ and |111⟩, so exchanging them changes nothing. This is why testing only all ones is insufficient.",
    ],
  },
  equation: String.raw`\begin{aligned}\ket{ba0}&\to\ket{ba0}\\\ket{ba1}&\to\ket{ab1}\end{aligned}`,
  starter: "qc.cswap(2, 0, 1)",
  solution: "qc.cswap(0, 1, 2)",
  cases: transform(3, [["cswap", 0, 1, 2]]),
} satisfies Problem;
