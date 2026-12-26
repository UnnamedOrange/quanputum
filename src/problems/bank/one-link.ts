import { state, type Problem } from "../model.ts";

export default {
  id: "one-link",
  explore: {
    inputs: ["|010⟩", "|000⟩"],
    options: [
      {
        label: ["连接相邻位", "Neighbor"],
        ops: [
          ["h", 0],
          ["cx", 0, 1],
        ],
      },
      {
        label: ["连接两端", "Ends"],
        ops: [
          ["h", 0],
          ["cx", 0, 2],
        ],
      },
    ],
    focus: [
      "分别让中间位从 0 和 1 出发。哪一种连接能让它在两个分支里都保持原值？",
      "Start the middle qubit at 0 or 1. Which connection preserves its value on both branches?",
    ],
  },
  chapter: "entanglement",
  order: 60,
  review: "bell",
  level: "简单",
  allowed: ["h", "cx"],
  budget: 2,
  title: "跨过中间位建立纠缠",
  tags: ["局域操作", "Bell 态"],
  goal: "在三位寄存器中只纠缠两端。",
  task: "两端初态都是 |0⟩，中间位是 |0⟩ 或 |1⟩。在最左位和最右位上制备 Φ⁺，中间位保持原样。",
  concept: {
    question: "怎样只关联两端，让中间那一位照常使用？",
    context:
      "把中间位写成 b。允许的两行分别是 0b0 和 1b1。它们只在两端不同，b 在两项中都应该沿用原值。",
    idea: "制备 Bell 态只需要一条线产生叠加，另一条线按条件翻转。本题允许直接连接两端。把这两个角色分给第 0、2 位，中间位就能独立于这一对量子比特。",
    experiment:
      "使用 |010⟩ 比较前后。应当只出现 010 和 111，各占一半。中间若出现 0，就检查受控门连到了哪里。",
  },
  check: {
    question: "如果给两端各加一个 H，中间位仍然保持原样，能通过吗？",
    answer:
      "不能。两端独立平分会出现不同的读数。以 |010⟩ 为例，011 和 110 也会出现，它们都不符合目标。",
  },
  hints: [
    "先用第一个输入检查初始电路。若看到 |011⟩，就把中间位卷入了纠缠。",
    "保留第 0 位上的 H，将 CX 的目标从 1 移到 2。",
  ],
  explanation: [
    "第 0 位上的 H 产生两个分支。控制为 1 时，第 2 位随之翻转，产生所需的远端关联。",
    "第 1 位没有参与任何门。两个分支都带着原来的中间位，且振幅相等。",
  ],
  en: {
    title: "Entangle only the ends",
    tags: ["Local gates", "Bell state"],
    goal: "Entangle the outer qubits of a three-qubit register.",
    task: "Both ends start at |0⟩. The middle bit starts at |0⟩ or |1⟩. Prepare Φ⁺ on the two ends while preserving the middle bit.",
    concept: {
      question:
        "How can the ends share a Bell pair while the middle stays independent?",
      context:
        "Call the middle bit b. The allowed labels are 0b0 and 1b1. They differ only at the ends, so both terms must keep the original b.",
      idea: "A Bell pair needs one wire to create a superposition and another to flip conditionally. Here the ends can connect directly. Assign those roles to qubits 0 and 2 and the middle stays independent of the pair.",
      experiment:
        "Try |010⟩. Only 010 and 111 should appear, with equal probability. If a middle 0 appears, check where the controlled gate is connected.",
    },
    check: {
      question: "Would an H on each end pass if the middle stayed unchanged?",
      answer:
        "No. Independent splits allow the end digits to differ. On |010⟩ the extra outcomes 011 and 110 would both violate the target.",
    },
    hints: [
      "Check the starter on the first input. Seeing |011⟩ means the middle bit was included in the pair.",
      "Keep H on qubit 0 and move the CX target from 1 to 2.",
    ],
    explanation: [
      "H on qubit 0 creates two branches. When that control is 1, qubit 2 flips with it to give the desired end-to-end correlation.",
      "No gate touches qubit 1. Both branches retain the original middle bit and have equal amplitudes.",
    ],
  },
  equation: String.raw`\ket{0b0}\longmapsto\frac{\ket{0b0}+\ket{1b1}}{\sqrt2}`,
  starter: "qc.h(0)\nqc.cx(0, 1)",
  solution: "qc.h(0)\nqc.cx(0, 2)",
  cases: [0, 2].map((b) =>
    state(
      3,
      [
        ["h", 2],
        ["cx", 2, 0],
      ],
      b,
    ),
  ),
} satisfies Problem;
