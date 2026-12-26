import { state, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Transfer an unknown state with a Bell basis change and two coherent corrections.",
    check: {
      question:
        "Does qubit 0 keep a copy of the unknown state after the transfer?",
      answer:
        "No. Qubits 0 and 1 both end in |+⟩. Only qubit 2 retains the unknown amplitudes.",
    },
    title: "Coherent state transfer",
    tags: ["State transfer", "Coherent control"],
    task: String.raw`$q_0$ holds $\ket{\psi}$ and $q_1$, $q_2$ share $\ket{\Phi^+}$. Transfer $\ket{\psi}$ to $q_2$ and leave $q_0$ and $q_1$ in $\ket{+}$. Use only H, CX(0,1), CX(1,2) and CZ(0,2).`,
    concept: {
      question: "How can we transfer an unknown state without measuring it?",
      context:
        "The unknown state carries probabilities and relative phase. One direct measurement would give only a digit. The supplied entangled pair lets us use Bell decoding to keep the needed corrections on two control wires.",
      idea: "After decoding, group qubit 2 by the two controls. A 1 on qubit 1 flags an extra flip. A 1 on qubit 0 flags an extra sign change. Undo the flip and then the sign change. Qubit 2 now carries the same unknown state in every group.",
      experiment:
        "Try |1⟩ and check that all nonzero rows start with 1. Then use |+i⟩ to test phase. The first four amplitudes should be positive real and the last four positive imaginary, all with equal magnitudes.",
    },
    hints: [
      "Decode the Bell basis with CX(0,1) and H(0).",
      "Correct $q_2$ with X controlled by $q_1$, then Z controlled by $q_0$.",
    ],
    explanation: [
      String.raw`Write the input as $\ket{\psi}=\alpha\ket0+\beta\ket1$. Decode with CX(0,1) and H(0). Group the result by the right two digits $q_1q_0$. Each group carries a common factor of 1/2.`,
      String.raw`For 00 the left qubit is $\ket{\psi}$. For 01 it is $Z\ket{\psi}$, for 10 it is $X\ket{\psi}$, and for 11 it is $XZ\ket{\psi}$. On the last branch Z acted first and X acted last.`,
      "Use qubit 1 to control X and undo the flips on 10 and 11. Then use qubit 0 to control Z and undo the sign changes on 01 and 11. Reversing these corrections would add an unwanted minus sign to the 11 branch.",
      String.raw`All four branches now share $\ket{\psi}$, which factors out. The right two qubits have four equal amplitudes of 1/2 and form $\ket{++}$. Qubit 0 is now plus and the unknown state has moved to qubit 2.`,
    ],
  },
  id: "transfer",
  explore: {
    inputs: ["|1⟩ (q0)", "|0⟩ (q0)", "|+i⟩ (q0)", "|+⟩ (q0)"],
    options: [
      {
        label: ["变换前两位", "Decode q₀, q₁"],
        ops: [
          ["cx", 0, 1],
          ["h", 0],
        ],
      },
      {
        label: ["修正翻转", "Correct bit"],
        ops: [
          ["cx", 0, 1],
          ["h", 0],
          ["cx", 1, 2],
        ],
      },
      {
        label: ["再修正符号", "Correct phase too"],
        ops: [
          ["cx", 0, 1],
          ["h", 0],
          ["cx", 1, 2],
          ["cz", 0, 2],
        ],
      },
    ],
    focus: [
      "先用基态检查最高位。再用带 i 的输入，比较最高位为 0 和 1 的两组振幅，哪一步恢复了相对相位？",
      "Check the high bit on a basis input. Then use the input containing i. Compare the two groups of amplitudes for high bit 0 and 1. Which step restores the phase?",
    ],
  },
  chapter: "protocols",
  order: 50,
  goal: "用 Bell 基变换和两次相干校正把未知态转移到另一位。",
  check: {
    question: "完成传输后，第 0 位上还留着原始未知态的一份副本吗？",
    answer: "没有。原来的第 0、1 位都处于 |+⟩，未知振幅只保存在第 2 位上。",
  },
  review: "decode",
  starter: "qc.cx(0, 1)\nqc.h(0)",
  title: "相干量子态传输",
  level: "困难",
  tags: ["态传输", "相干控制"],
  allowed: ["h", "cx", "cz"],
  budget: 4,
  task: String.raw`输入为 $q_0$ 上的未知态 $\ket{\psi}$ 与 $q_1$、$q_2$ 共享的 $\ket{\Phi^+}$。输出要求 $q_2$ 为 $\ket{\psi}$，$q_0$、$q_1$ 均为 $\ket{+}$。只允许 CX(0,1)、CX(1,2)、CZ(0,2) 和单比特 H。`,
  concept: {
    question: "不测量未知态，怎样把它完整地送到另一端？",
    context:
      "未知态里既有两个结果的概率，也有振幅之间的相位。直接测一次只能得到一个数字。题目已经给了另一对纠缠的量子比特，可以借用 Bell 解码，把需要纠正的差别留在两条控制线上。",
    idea: "解码后按控制位分组看第 2 位。第 1 位为 1 表示它多了一次翻转，第 0 位为 1 表示它多了一次变号。依次撤销翻转和变号，四组中的第 2 位就会成为同一个未知态。",
    experiment:
      "先用 |1⟩ 检查所有非零行是否都以 1 开头。再用 |+i⟩ 检查相位。前四行应同为正实数，后四行应同为正虚数，大小全部相等。",
  },
  hints: [
    "先用 CX(0,1) 和 H(0) 做 Bell 基变换。",
    "按 $q_1$ 控制 X、$q_0$ 控制 Z 的顺序纠正 $q_2$。",
  ],
  explanation: [
    String.raw`令输入 $\ket{\psi}=\alpha\ket0+\beta\ket1$。先用 CX(0,1) 和 H(0) 解码。按最右两位 $q_1q_0$ 分组，每组都有共同系数 1/2。`,
    String.raw`右两位为 00 时，左位是 $\ket{\psi}$。为 01 时是 $Z\ket{\psi}$，为 10 时是 $X\ket{\psi}$，为 11 时是 $XZ\ket{\psi}$。最后一组中，Z 先作用，X 后作用。`,
    "用第 1 位控制 X，先撤销 10、11 两组的翻转。再用第 0 位控制 Z，撤销 01、11 两组的变号。顺序很重要，交换顺序会让 11 组额外变号。",
    String.raw`四组现在都是 $\ket{\psi}$，可以把它提出来。右边两位的四个振幅同为 1/2，合起来是 $\ket{++}$。原来的第 0 位已变为加态，未知态被转移到了第 2 位。`,
  ],
  equation: String.raw`\ket{\Phi^+}_{21}\ket{\psi}_0\longmapsto\ket{\psi}_2\ket{+}_1\ket{+}_0`,
  solution: "qc.cx(0, 1)\nqc.h(0)\nqc.cx(1, 2)\nqc.cz(0, 2)",
  connections: [
    ["cx", 0, 1],
    ["cx", 1, 2],
    ["cz", 0, 2],
  ],
  cases: (
    [
      [],
      [["x", 0]],
      [["h", 0]],
      [
        ["h", 0],
        ["s", 0],
      ],
      [
        ["ry", 1.23, 0],
        ["p", 0.82, 0],
      ],
    ] as const
  ).map((ops, i) =>
    state(
      3,
      [
        ["cx", 1, 2],
        ["h", 1],
        ["swap", 0, 2],
        ["h", 0],
        ["h", 1],
      ],
      0,
      [...ops, ["h", 1], ["cx", 1, 2]],
      ["|0⟩", "|1⟩", "|+⟩", "|+i⟩", "RY(1.23) → P(0.82)"][i] + " (q0)",
    ),
  ),
} satisfies Problem;
