import { gateLesson, transform, type Problem } from "../model.ts";

export default {
  id: "controlled-bit",
  chapter: "control",
  order: 10,
  ...gateLesson(["cx", 0, 1]),
  review: "first-gate",
  level: "简单",
  title: "CX 门 · 条件翻转",
  tags: ["CNOT", "控制位"],
  goal: "让一个量子比特决定另一个位置是否翻转。",
  task: "用第 0 位控制第 1 位。最右位为 1 时翻转左位，为 0 时两位都不动。检查四个基态输入。",
  concept: {
    question: "怎样让一位决定另一位要不要翻转？",
    context:
      "希望 |00⟩ 原样通过，|01⟩ 却变成 |11⟩。两次左位起初都是 0。直接在左位放 X 会把两次都翻转，需要把右位也纳入判断。",
    idea: "让右位做控制位 c，左位做目标位 t。CX 也叫 CNOT，只在 c 为 1 的分量上翻转 t，并保留 c。新目标值叫异或，写作 t ⊕ c。两位不同时结果为 1，相同时为 0。叠加态中的每一项都按这条规则变化。",
    experiment:
      "把 CX(0, 1) 分别作用于 |00⟩ 和 |01⟩。核对 q0 在两种情况下都保持原值，q1 只在 q0 为 1 时翻转。",
  },
  check: {
    question: "输入 |11⟩ 时，结果是 |01⟩ 还是 |10⟩？",
    answer: "|01⟩。右边的控制位为 1，左边的目标位由 1 变成 0。",
  },
  hints: [
    "输入为 |01⟩ 时，目标位应当翻转。若输出仍为 |01⟩，可能是把 q1 当成了控制位。",
    "CX 的第一个位置参数是控制位，第二个是目标位。使用 `qc.cx(0, 1)`。",
  ],
  explanation: [
    "把控制值相同的项放在一起看，每一组叫作一条分支。右位为 0 时，|00⟩ 和 |10⟩ 各自保持不变。右位为 1 时，|01⟩ 与 |11⟩ 互换。",
    "在 |++⟩ 上，门只是交换两项大小和符号都相同的振幅，最终状态不变。控制操作无需先测量控制位。",
  ],
  en: {
    title: "CX gate · Conditional flip",
    tags: ["CNOT", "Control"],
    goal: "Let one qubit determine whether another flips.",
    task: "Use qubit 0 to control qubit 1. Flip the left bit when the right bit is 1. Leave both untouched when it is 0. Check all four basis inputs.",
    concept: {
      question: "How can one bit decide whether another bit flips?",
      context:
        "We want |00⟩ to pass through and |01⟩ to become |11⟩. The left digit starts at 0 in both cases. An X on the left would flip both, so the operation also needs the right digit.",
      idea: "Use the right bit as control c and the left as target t. CX, also called CNOT, flips t only in terms where c is 1 and preserves c. The new target is the exclusive OR, written t ⊕ c. It is 1 for different bits and 0 for equal bits. The same rule acts on every term of a superposition.",
      experiment:
        "Apply CX(0, 1) to |00⟩ and |01⟩. Verify that q0 stays unchanged in both cases and q1 flips only when q0 is 1.",
    },
    check: {
      question: "Does |11⟩ become |01⟩ or |10⟩?",
      answer:
        "It becomes |01⟩. The right control is 1, so the left target flips from 1 to 0.",
    },
    hints: [
      "For input |01⟩, the target should flip. An unchanged |01⟩ can mean that q1 acted as the control.",
      "The first wire of CX is the control and the second is the target. Use `qc.cx(0, 1)`.",
    ],
    explanation: [
      "Group terms by their control value. Each group is a branch. With right bit 0, both |00⟩ and |10⟩ stay fixed. With right bit 1, |01⟩ and |11⟩ exchange places.",
      "On |++⟩ the gate swaps two equal amplitudes with matching signs, leaving the state unchanged. Control requires no measurement.",
    ],
  },
  equation: String.raw`\ket{t\,c}\longmapsto\ket{(t\oplus c)\,c}`,
  starter: "qc.cx(1, 0)",
  solution: "qc.cx(0, 1)",
  cases: transform(2, [["cx", 0, 1]]),
} satisfies Problem;
