import { gateLesson, transform, type Problem } from "../model.ts";

export default {
  id: "both-set",
  chapter: "three-wires",
  order: 10,
  ...gateLesson(["ccx", 0, 1, 2]),
  review: "controlled-bit",
  level: "简单",
  title: "CCX 门 · 双重控制",
  tags: ["Toffoli", "与运算"],
  goal: "让两个条件同时满足时才翻转目标。",
  task: "仅当第 0、1 位都为 1 时，翻转第 2 位。保留两个控制位。输入中目标位既可能是 0，也可能是 1。",
  concept: {
    question: "只在两个条件同时满足时翻转，两个 CX 够吗？",
    context:
      "两个 CX 分别检查条件，遇到一个 1 会翻一次，遇到两个 1 反而翻两次回到原处。这给出异或。现在只想让两个 1 同时出现的那种输入触发。",
    idea: "对只取 0 和 1 的 a、b，乘积 ab 正好表示逻辑与。CCX 又叫 Toffoli 门，用 ab 控制一次翻转。两个控制值保留，目标 t 变为 t ⊕ ab。",
    experiment:
      "比较 |001⟩、|010⟩ 和 |011⟩。前两者应不变，最后一例才翻转最左位。再用 |111⟩ 检查目标能否从 1 翻回 0。",
  },
  check: {
    question:
      "用第 0、1 位同时控制第 2 位，若再把两个控制参数调换，输出会变吗？",
    answer: "不会。两个条件要同时成立，ab 和 ba 取值相同。目标位仍需放在最后。",
  },
  hints: [
    "先检查 |011⟩ 和 |111⟩。这两个基态需要互换，其余六个基态不动。",
    "把第 0、1 位写在两个控制位置，最后给出目标位 2。",
  ],
  explanation: [
    "第 0、1 位有任意一位为 0 时，乘积为零，目标不变。",
    "两位都为 1 时，CCX 在第 2 位施加一次 X。目标从 0 到 1 或从 1 到 0，整个操作可逆。",
  ],
  en: {
    title: "CCX gate · Two controls",
    tags: ["Toffoli", "Logical AND"],
    goal: "Flip a target only when two conditions hold together.",
    task: "Flip qubit 2 only when qubits 0 and 1 are both 1. Preserve both controls. The target can start at either 0 or 1.",
    concept: {
      question:
        "Can two CX gates flip a target only when both conditions hold?",
      context:
        "Separate CX gates flip once for one active control and twice for two, undoing the change. That computes XOR. Here only a pair of ones should trigger the flip.",
      idea: "For bits a and b, the product ab is exactly logical AND. CCX, also called the Toffoli gate, uses that product to control one flip. Both controls survive and the target t becomes t ⊕ ab.",
      experiment:
        "Compare |001⟩, |010⟩ and |011⟩. Only the last should flip its left digit. Try |111⟩ as well to check a target starting at 1.",
    },
    check: {
      question:
        "Does exchanging the first two arguments of CCX change the result?",
      answer:
        "No. Both controls must be set, and ab equals ba. The target must still be the last argument.",
    },
    hints: [
      "Check |011⟩ and |111⟩ first. These two basis states must exchange while the other six remain fixed.",
      "Give wires 0 and 1 as the two controls and wire 2 as the final target.",
    ],
    explanation: [
      "If either of the first two qubits is 0, the product is zero and the target stays put.",
      "With both controls at 1, CCX applies X once on qubit 2. It toggles the target in either direction, keeping the operation reversible.",
    ],
  },
  equation: String.raw`\ket{t\,b\,a}\longmapsto\ket{(t\oplus ab)\,b\,a}`,
  starter: "qc.ccx(2, 1, 0)",
  solution: "qc.ccx(0, 1, 2)",
  cases: transform(3, [["ccx", 0, 1, 2]]),
} satisfies Problem;
