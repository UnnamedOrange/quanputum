import { gateLesson, state, type Problem } from "../model.ts";

export default {
  id: "mirror-ends",
  chapter: "registers",
  order: 50,
  ...gateLesson(["swap", 0, 2]),
  review: "low-bit",
  level: "简单",
  title: "SWAP 门 · 交换量子态",
  tags: ["交换"],
  goal: "交换两端的量子态，保持中间位不变。",
  task: "用一个 SWAP 交换三位寄存器的两端。输入 |001⟩ 应得到 |100⟩，输入 |101⟩ 应保持原样。",
  concept: {
    question: "把两端都翻转，能代替交换吗？",
    context:
      "输入 |001⟩ 时，两端各翻一次就得到 |100⟩，看起来正好交换了。试想输入 |101⟩。两端原本相同，交换后应当不动，翻转却会把它们都改成 0。",
    idea: "真正的交换要把每一端的原状态交给另一端。SWAP 接收两条线，互换它们的状态，其余线不受影响。两端相同时，交换前后的读数自然相同。",
    experiment:
      "输入 |001⟩ 时，唯一的 1 应移到另一端。输入 |101⟩ 时，两个 1 都应保留。为什么只验证第一种输入还不能排除同时翻转两端的做法？",
  },
  check: {
    question:
      "对 |011⟩ 交换两端会得到 |110⟩。如果把门的两个参数调换，结果会怎样？",
    answer: "仍是 |110⟩。SWAP 的两条线地位相同，参数次序不会改变操作。",
  },
  hints: [
    "用 |001⟩ 检查作用位置。若输出 |010⟩，说明把最右位换到了中间。",
    "两端编号是 0 和 2，作为 SWAP 的两个位置参数。",
  ],
  explanation: [
    "`qc.swap(0, 2)` 把最右位的状态移到最左位，同时把最左位的状态移回最右位。",
    "对 |101⟩，交换后的结果仍为 |101⟩。若把两端都翻转，就会错误地产生 |000⟩。",
  ],
  en: {
    title: "SWAP gate · Exchange states",
    tags: ["Exchange"],
    goal: "Exchange the two end qubits and leave the middle wire alone.",
    task: "Use one SWAP to exchange the ends of a three-qubit register. Take |001⟩ to |100⟩ and leave |101⟩ unchanged.",
    concept: {
      question: "Can two flips stand in for a swap?",
      context:
        "On |001⟩, flipping both ends gives |100⟩, just as a swap would. Now try |101⟩. Equal ends should stay equal to their original values, yet flipping turns both ones into zeros.",
      idea: "A true exchange sends each original state to the other wire. SWAP takes two wires and trades their states, leaving all other wires alone. Equal ends naturally look unchanged.",
      experiment:
        "For |001⟩, the single 1 should move to the other end. For |101⟩, both ones should stay in place. Why would the first input alone fail to rule out flipping both ends?",
    },
    check: {
      question:
        "The exchange takes |011⟩ to |110⟩. What if you reverse the two gate arguments?",
      answer:
        "The result is still |110⟩. SWAP treats both wires symmetrically.",
    },
    hints: [
      "Check the placement with |001⟩. If the output is |010⟩, the rightmost bit moved to the middle.",
      "Use the two end indices, 0 and 2, as the arguments to SWAP.",
    ],
    explanation: [
      "`qc.swap(0, 2)` moves the rightmost state to the left end while moving the leftmost state to the right end.",
      "For |101⟩ the output stays |101⟩. Flipping both ends would incorrectly produce |000⟩.",
    ],
  },
  equation: String.raw`\mathrm{SWAP}_{0,2}\ket{abc}=\ket{cba}`,
  starter: "qc.swap(0, 1)",
  solution: "qc.swap(0, 2)",
  cases: [1, 4, 3, 6, 5, 2].map((basis) => state(3, [["swap", 0, 2]], basis)),
} satisfies Problem;
