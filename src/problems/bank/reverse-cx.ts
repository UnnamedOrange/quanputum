import { transform, type Problem } from "../model.ts";

export default {
  id: "reverse-cx",
  explore: {
    inputs: ["|01⟩", "|10⟩", "|00⟩", "|11⟩"],
    options: [
      { label: "q₀ → q₁", ops: [["cx", 0, 1]] },
      { label: "q₁ → q₀", ops: [["cx", 1, 0]] },
    ],
    focus: [
      "箭头从控制位指向目标位。起点只有一个 1 时，哪种方向能触发翻转？",
      "The arrow points from control to target. When only one input bit is 1, which direction triggers a flip?",
    ],
  },
  chapter: "control",
  order: 20,
  review: "controlled-bit",
  level: "简单",
  allowed: ["cx"],
  budget: 1,
  title: "反向控制",
  tags: ["控制方向"],
  goal: "用一个能分辨控制方向的输入检查电路。",
  task: "这次只在左位为 1 时翻转右位。|00⟩ 与 |01⟩ 应保持不变，|10⟩ 和 |11⟩ 应互换。",
  concept: {
    question: "同样两条线，怎样把控制方向反过来？",
    context:
      "比较要互换的 |10⟩ 与 |11⟩。它们的左位都为 1，变化的是右位。把左位当作条件，才能只选中这两个输入。",
    idea: "CX 的两个参数分工不同。第一个指定条件来自哪条线，第二个指定在哪条线上翻转。按状态标签从右往左编号，再把控制位写在前面。",
    experiment:
      "用 |01⟩ 和 |10⟩ 分别运行。前者右位为 1 却不应触发，后者左位为 1 应变成 |11⟩。",
  },
  check: {
    question: "只测试 |00⟩ 能发现连接方向错误吗？",
    answer:
      "不能。两种方向的控制位都是 0，都不会触发翻转。|01⟩ 或 |10⟩ 更容易看出差异。",
  },
  hints: [
    "先找出题目要求始终不变的位。它就是控制位。",
    "左边是第 1 位，写在 CX 的第一个位置上。",
  ],
  explanation: [
    "第 1 位为 0 的两个基态不变，第 1 位为 1 时翻转第 0 位。",
    "|10⟩ 被送到 |11⟩，两条线上的角色可以据此确认。再次施加同向 CX 会还原输入。",
  ],
  en: {
    title: "Reverse the control",
    tags: ["Control direction"],
    goal: "Select an input that distinguishes the two control directions.",
    task: "Flip the right bit only when the left one is 1. Leave |00⟩ and |01⟩ fixed and exchange |10⟩ with |11⟩.",
    concept: {
      question: "How do we reverse control on the same two wires?",
      context:
        "Look at |10⟩ and |11⟩, the pair we want to exchange. Both have a 1 on the left, and only the right digit changes. Testing the left digit selects exactly that pair.",
      idea: "The CX arguments play different roles. The first selects the wire providing the condition and the second selects the wire to flip. Number the digits from the right, then put the control first.",
      experiment:
        "Run on |01⟩ and |10⟩ separately. A 1 on the right should leave the first unchanged. A 1 on the left should take the second to |11⟩.",
    },
    check: {
      question: "Can testing |00⟩ alone expose reversed wires?",
      answer:
        "No. The control is 0 in either direction. Try |01⟩ or |10⟩ to see the difference.",
    },
    hints: [
      "Identify the bit that must always remain unchanged. It is the control.",
      "The left bit is qubit 1. Give it as the first wire of CX.",
    ],
    explanation: [
      "Both states with qubit 1 equal to 0 stay fixed. When qubit 1 is 1, qubit 0 flips.",
      "The mapping |10⟩ to |11⟩ verifies the roles of the wires. Repeating this CX restores the input.",
    ],
  },
  equation: String.raw`\ket{10}\leftrightarrow\ket{11}`,
  starter: "qc.cx(0, 1)",
  solution: "qc.cx(1, 0)",
  cases: transform(2, [["cx", 1, 0]]),
} satisfies Problem;
