import { transform, type Problem } from "../model.ts";

export default {
  id: "qft2",
  explore: {
    inputs: ["|01⟩", "|00⟩", "|10⟩", "|11⟩"],
    options: [
      {
        label: ["只做 H", "H only"],
        ops: [
          ["h", 1],
          ["h", 0],
          ["swap", 0, 1],
        ],
      },
      {
        label: ["加入 CP", "Include CP"],
        ops: [
          ["h", 1],
          ["cp", Math.PI / 2, 0, 1],
          ["h", 0],
          ["swap", 0, 1],
        ],
      },
    ],
    focus: [
      "输入 01 时，从 00 往下看每个振幅的方向。加入受控相位后，相邻两行相差多少度？",
      "On 01, follow the amplitudes from 00 down. After adding the controlled phase, what angle separates adjacent rows?",
    ],
  },
  chapter: "algorithms",
  order: 40,
  review: "controlled-p",
  level: "中等",
  allowed: ["h", "cp", "swap"],
  budget: 4,
  title: "两位傅里叶变换",
  tags: ["QFT", "相位梯度"],
  goal: "在两个 H 之间加入受控相位，把输入编号转成相位步长。",
  task: "对输入编号 x，产生四个振幅 (1, iˣ, i²ˣ, i³ˣ)/2。初始电路已有两次 H 和末尾的位序交换，在恰当位置补一个 CP。",
  concept: {
    question: "四行概率完全一样时，怎样保留原来的编号？",
    context:
      "前面用振幅的正负号区分了两个等概率的态。现在要区分四个编号。把四行振幅都画成等长箭头，让相邻箭头每次转过同样的角度。编号 0、1、2、3 分别用 0°、90°、180°、270° 的步长。",
    idea: "这就是四点量子傅里叶变换。把输入写成两个数字，左位为 1 给步长贡献 180°，右位为 1 贡献 90°。H 能产生半圈的符号差，缺少的四分之一圈可以由还没做 H 的右位控制。",
    experiment:
      "输入 |01⟩ 时，00、01、10、11 的振幅应依次为 0.5、0.5i、−0.5、−0.5i。输入 |10⟩ 时相位步长翻倍，相邻振幅应正负交替。",
  },
  check: {
    question: "把输入换成 |11⟩，输出中 |01⟩ 的振幅相对 |00⟩ 的振幅转过多少？",
    answer:
      "输入编号为 3，每一步乘 i 的三次方，也就是 −i。等价于顺时针转 90°，|01⟩ 的振幅是 −0.5i。",
  },
  hints: [
    "先对第 1 位施加 H。此时第 0 位还保留原始低位，能控制一次额外的相位调整。",
    "在两次 H 之间加入 `qc.cp(pi / 2, 0, 1)`，保留末尾 SWAP。",
  ],
  explanation: [
    "把输入写成 $x=2a+b$，其中 a 是高位，b 是低位。相邻输出的振幅相差因子 $i^x=(-1)^a i^b$。",
    "先做 H(1)，高位原本是 1 时就会产生负号，给出第一部分。此时低位还保存着 b，可以控制 CP(π/2)，在 b 为 1 时补上 i。",
    "第 0 位再做 H，产生 $(-1)^b=i^{2x}$。这个因子对应输出编号增加 2，应该放在高位。交换两位后，从低到高分别提供 $i^x$ 和 $i^{2x}$。两位都为 1 时相乘就是 $i^{3x}$。",
  ],
  en: {
    title: "Two-qubit Fourier transform",
    tags: ["QFT", "Phase gradient"],
    goal: "Insert a controlled phase between two H gates to encode the input as a phase step.",
    task: "For input index x, produce amplitudes (1, iˣ, i²ˣ, i³ˣ)/2. The starter includes both H gates and the final bit reversal. Insert one CP in the correct position.",
    concept: {
      question: "How can four equal probabilities preserve the original index?",
      context:
        "Earlier, signs distinguished two states with equal probabilities. We now have four indices. Draw four arrows of equal length and give each consecutive pair the same angular step. Use steps of 0°, 90°, 180° and 270° for indices 0, 1, 2 and 3.",
      idea: "This is the four-point quantum Fourier transform. In a two-bit index, a left 1 contributes 180° to the step and a right 1 contributes 90°. H can supply the half-turn sign. The right bit, still in its original basis, can control the missing quarter turn.",
      experiment:
        "For |01⟩, the amplitudes for 00, 01, 10 and 11 should be 0.5, 0.5i, −0.5 and −0.5i. For |10⟩ the phase step doubles, so consecutive amplitudes should alternate in sign.",
    },
    check: {
      question:
        "For input |11⟩, how far does the output amplitude for |01⟩ turn relative to that for |00⟩?",
      answer:
        "The input index is 3, so each step multiplies by i cubed, or −i. This is a clockwise quarter turn. The amplitude for |01⟩ is −0.5i.",
    },
    hints: [
      "Apply H to qubit 1 first. Qubit 0 still holds the original low bit and can control a phase correction.",
      "Insert `qc.cp(pi / 2, 0, 1)` between the two H gates. Keep the final SWAP.",
    ],
    explanation: [
      "Write the input as $x=2a+b$ with high digit a and low digit b. Successive amplitudes differ by the factor $i^x=(-1)^a i^b$.",
      "Apply H(1) first. A high input of 1 provides the minus sign. The low bit still holds b, so it can control CP(π/2) and supply i when b is 1.",
      "H on qubit 0 gives $(-1)^b=i^{2x}$. That factor corresponds to an output index increase of 2, so it belongs on the high wire. Swap the wires to put $i^x$ on the low bit and $i^{2x}$ on the high bit. When both digits are 1 the factors multiply to $i^{3x}$.",
    ],
  },
  equation: String.raw`F_4\ket{x}=\frac12\sum_{y=0}^3 i^{xy}\ket{y}`,
  starter: "qc.h(1)\nqc.h(0)\nqc.swap(0, 1)",
  solution: "qc.h(1)\nqc.cp(pi / 2, 0, 1)\nqc.h(0)\nqc.swap(0, 1)",
  cases: transform(2, [
    ["h", 1],
    ["cp", Math.PI / 2, 0, 1],
    ["h", 0],
    ["swap", 0, 1],
  ]),
} satisfies Problem;
