import { state, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Extract parity and relative sign as two bits from four Bell states.",
    check: {
      question:
        "Which basis state should the anticorrelated, negative-sign state Ψ⁻ decode to?",
      answer:
        "|11⟩. The left 1 indicates opposite bits and the right 1 indicates a negative relative sign.",
    },
    title: "Decode superdense coding",
    tags: ["Bell basis", "Dense coding"],
    task: String.raw`Map the Bell states $\ket{\Phi^+}$, $\ket{\Phi^-}$, $\ket{\Psi^+}$ and $\ket{\Psi^-}$ to $\ket{00}$, $\ket{01}$, $\ket{10}$ and $\ket{11}$ respectively.`,
    concept: {
      question:
        "Which two bits of information distinguish the four Bell states?",
      context:
        "One bit records matching or opposite readings, Φ or Ψ. The other records matching or opposite signs, the superscript + or −. Measuring both wires directly reveals the first bit and loses the second.",
      idea: "Separate the questions. CX records agreement or disagreement in the left bit and leaves plus or minus on the right. H then reads that sign. Each combination now has a unique two-bit label, the decoding step in superdense coding.",
      experiment:
        "Compare Φ⁺ with Ψ⁺. Only the left output digit should change. Then compare Ψ⁺ with Ψ⁻. Now only the right digit should change.",
    },
    hints: [
      "CX(0, 1) extracts parity onto $q_1$.",
      "H converts the phase information on $q_0$ to a computational basis bit.",
    ],
    explanation: [
      "Bell preparation applies H(0) then CX(0, 1). The inverse runs the same gates in reverse order.",
      "After decoding, $q_1$ gives parity and $q_0$ gives the sign. These two labels distinguish four orthogonal states.",
    ],
  },
  id: "decode",
  explore: {
    inputs: ["Φ⁺", "Φ⁻", "Ψ⁺", "Ψ⁻"],
    options: [
      { label: "CX", ops: [["cx", 0, 1]] },
      {
        label: "CX → H",
        ops: [
          ["cx", 0, 1],
          ["h", 0],
        ],
      },
    ],
    focus: [
      "比较 Φ⁺ 与 Ψ⁺ 的输出，再比较 Φ⁺ 与 Φ⁻ 的输出。哪个读数记录两位是否相同，哪个读数记录相对符号？",
      "Compare the outputs for Φ⁺ and Ψ⁺, then those for Φ⁺ and Φ⁻. Which bit records whether the inputs agree, and which records the relative sign?",
    ],
  },
  chapter: "protocols",
  order: 30,
  goal: "从四个 Bell 态提取奇偶性和相对符号两位信息。",
  check: {
    question: "Ψ⁻ 既反关联又带负号，解码后应该是哪一个基态？",
    answer: "|11⟩。左位的 1 表示反关联，右位的 1 表示相对符号为负。",
  },
  review: "read-bell",
  starter: "qc.cx(0, 1)",
  title: "超密编码解码",
  level: "中等",
  tags: ["Bell 基", "超密编码"],
  allowed: ["h", "cx"],
  budget: 2,
  task: String.raw`输入是四个 Bell 态之一。将 $\ket{\Phi^+}$、$\ket{\Phi^-}$、$\ket{\Psi^+}$、$\ket{\Psi^-}$ 依次映射到 $\ket{00}$、$\ket{01}$、$\ket{10}$、$\ket{11}$。`,
  concept: {
    question: "四个 Bell 态分别藏着哪两位信息？",
    context:
      "第一条信息是读数相同还是相反，分别对应 Φ 和 Ψ。第二条是两项振幅同号还是异号，对应上标 + 和 −。直接测量能看出第一条，却会丢失第二条。",
    idea: "把两个问题拆开。CX 把左右是否相同写到左位，右位留下加态或减态。接着用 H 读出符号。这样四种组合各有唯一的两位编号，这就是超密编码的解码步骤。",
    experiment:
      "先比较 Φ⁺ 与 Ψ⁺，只有输出左位应改变。再比较 Ψ⁺ 与 Ψ⁻，这一次应只有右位改变。",
  },
  hints: [
    "CX(0, 1) 把是否同位的信息提取到 $q_1$。",
    "用 H 把 $q_0$ 上的正负相位信息转化为计算基。",
  ],
  explanation: [
    "制备电路对基态先 H(0) 再 CX(0, 1)，其逆按相反顺序执行。",
    "解码后 $q_1$ 表示奇偶性，$q_0$ 表示相对符号，两个经典标签即可区分四个正交态。",
  ],
  equation: String.raw`\begin{aligned}\ket{\Phi^+}&\to\ket{00}\\\ket{\Phi^-}&\to\ket{01}\\\ket{\Psi^+}&\to\ket{10}\\\ket{\Psi^-}&\to\ket{11}\end{aligned}`,
  solution: "qc.cx(0, 1)\nqc.h(0)",
  cases: [0, 1, 2, 3].map((i) =>
    state(
      2,
      [
        ["cx", 0, 1],
        ["h", 0],
      ],
      i,
      [
        ["h", 0],
        ["cx", 0, 1],
      ],
      ["Φ⁺", "Φ⁻", "Ψ⁺", "Ψ⁻"][i],
    ),
  ),
} satisfies Problem;
