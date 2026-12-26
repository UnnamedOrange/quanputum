import { state, type Problem } from "../model.ts";

export default {
  id: "read-bell",
  explore: {
    inputs: ["Φ⁺", "Φ⁻"],
    options: [
      { label: "H(q₀)", ops: [["h", 0]] },
      { label: "CX", ops: [["cx", 0, 1]] },
      {
        label: "CX → H(q₀)",
        ops: [
          ["cx", 0, 1],
          ["h", 0],
        ],
      },
    ],
    focus: [
      "先用 CX 把相对符号集中到一位，再比较 H 前后的两组概率。哪一步让符号成为确定的读数？",
      "Use CX to place the relative sign on one wire. Compare the odds before and after H. When does the sign become a definite reading?",
    ],
  },
  chapter: "entanglement",
  order: 50,
  review: "untangle",
  level: "简单",
  allowed: ["h", "cx"],
  budget: 2,
  title: "读出 Bell 态的符号",
  tags: ["Bell 基", "干涉"],
  goal: "把联合态中的相位差转成确定的测量结果。",
  task: "输入 Φ⁺ 时输出 |00⟩，输入 Φ⁻ 时输出 |01⟩。两种输入原本的计算基概率完全相同。",
  concept: {
    question: "只会测到 00 和 11，怎样知道 Bell 态的符号？",
    context:
      "直接测量 Φ⁺ 或 Φ⁻，两行概率完全相同。想让两项干涉，可以先消去两位间的关联，把它们变成只差右位的 00 和 01。",
    idea: "用 CX 把左位固定为 0，符号就落在右位的加态或减态上。现在问题已经变成区分 |+⟩ 和 |−⟩，再用 H 把相对符号读成一个确定的数字。",
    experiment:
      "比较 Φ⁺ 和 Φ⁻ 经过 CX 后 |01⟩ 振幅的符号。再做一次 H，哪一个输入会得到 01？",
  },
  check: {
    question: "如果只执行第一步，能否用右位的测量结果区分两个输入？",
    answer: "不能。右位处于 |+⟩ 或 |−⟩，此时两者都以一半概率给出 1。",
  },
  hints: [
    "保留初始的 CX，查看它将哪一位恢复成了 0。",
    "对仍有两个非零振幅的右位施加 H。",
  ],
  explanation: [
    "CX 把输入分别送到 |0+⟩ 和 |0−⟩。原本跨越两条线的相位信息已经集中到第 0 位。",
    "第 0 位上的 H 使同相分量得到 0，反相分量得到 1。左位保留为 0。",
  ],
  en: {
    title: "Read a Bell pair’s sign",
    tags: ["Bell basis", "Interference"],
    goal: "Convert the relative phase of a joint state to a definite measurement.",
    task: "Output |00⟩ on Φ⁺ and |01⟩ on Φ⁻. Both inputs originally have identical probabilities in the computational basis.",
    concept: {
      question:
        "How do we read a Bell sign when both inputs give only 00 and 11?",
      context:
        "Direct measurements of Φ⁺ and Φ⁻ give identical probabilities. To make the terms interfere, first remove the correlation so their labels become 00 and 01, differing only on the right.",
      idea: "CX fixes the left digit at 0. The sign is now carried by a plus or minus state on the right. That reduces the task to distinguishing |+⟩ from |−⟩, which H converts to a definite bit.",
      experiment:
        "Compare the signs of the |01⟩ amplitude after applying CX to Φ⁺ and Φ⁻. Which input gives 01 after the final H?",
    },
    check: {
      question:
        "Can a measurement of the right bit distinguish the inputs after only the first step?",
      answer:
        "No. The right qubit is in |+⟩ or |−⟩. Each gives 1 with probability one half.",
    },
    hints: [
      "Keep the starter CX. Which wire does it restore to 0?",
      "Apply H to the right qubit, which still has two nonzero amplitudes.",
    ],
    explanation: [
      "CX takes the inputs to |0+⟩ and |0−⟩. The phase information once shared by two wires is now on qubit 0.",
      "H on qubit 0 maps matching signs to 0 and opposing signs to 1. The left bit remains 0.",
    ],
  },
  equation: String.raw`\begin{aligned}\ket{\Phi^+}&\to\ket{00}\\\ket{\Phi^-}&\to\ket{01}\end{aligned}`,
  starter: "qc.cx(0, 1)",
  solution: "qc.cx(0, 1)\nqc.h(0)",
  cases: [0, 1].map((b) =>
    state(
      2,
      [
        ["cx", 0, 1],
        ["h", 0],
      ],
      b,
      [
        ["h", 0],
        ["cx", 0, 1],
      ],
      b ? "Φ⁻" : "Φ⁺",
    ),
  ),
} satisfies Problem;
