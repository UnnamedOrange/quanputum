import { transform, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Extend the two-qubit phase pattern to three qubits with standard output order.",
    check: {
      question: "What is the step between neighboring amplitudes for |010⟩?",
      answer:
        "The index is 2, so double the basic 45° step to get 90°. The directions repeat every four entries.",
    },
    title: "Quantum Fourier transform",
    tags: ["QFT", "Controlled phase"],
    task: String.raw`Implement the forward QFT for n = 2 and 3. For $N=2^n$ and input $\ket{x}$, output y has amplitude $e^{2\pi ixy/N}/\sqrt{N}$. Preserve standard bit order.`,
    concept: {
      question:
        "How do controlled phase angles change from four rows to eight?",
      context:
        "For input index 1, four rows divide a turn into steps of 90°. Eight rows need 45° instead. Index x multiplies that step by x. Advancing the output index y by 2 also doubles the angle traveled.",
      idea: "Use binary place values to split y into steps of 1, 2, 4 and so on. Adding angles multiplies phase factors. Each output bit can now handle one step size. H supplies the local half turn and lower bits supply successively halved angles.",
      experiment:
        "On |001⟩ expect 45° between the first two rows and 90° from row 0 to row 2. If the first step is 180°, check the final bit order. Compare the same pattern for the two-bit input |01⟩.",
    },
    hints: [
      String.raw`Process j from high to low. Apply H(j), then phase $\pi/2^{j-k}$ controlled by each k < j.`,
      "The result has reversed wires. Exchange the outer wires for these two sizes.",
    ],
    explanation: [
      String.raw`For three qubits write $x=4a+2b+c$. The step between adjacent amplitudes is $2\pi x/8=\pi a+(\pi/2)b+(\pi/4)c$. Each input bit decides whether to include its angle.`,
      "Process qubit 2 first. H(2) supplies the sign from a. Use qubit 1 to control π/2 and qubit 0 to control π/4 while both still hold their input values.",
      String.raw`Double the step for the next wire and drop whole turns. This leaves $\pi b+(\pi/2)c$. The last wire needs just $\pi c$. In general, when processing wire j, a lower bit k contributes $\pi/2^{j-k}$.`,
      "The high wire processed first holds the smallest phase step, so it belongs at the low end of the output. Reverse the bit order at the end. For two and three wires one swap of the ends suffices.",
    ],
  },
  id: "qft",
  explore: {
    inputs: ["|001⟩", "|010⟩", "|100⟩"],
    options: [
      {
        label: ["只看相邻位", "Adjacent only"],
        ops: [
          ["h", 2],
          ["cp", Math.PI / 2, 1, 2],
          ["h", 1],
          ["cp", Math.PI / 2, 0, 1],
          ["h", 0],
          ["swap", 0, 2],
        ],
      },
      {
        label: ["再连首尾", "Include outer pair"],
        ops: [
          ["h", 2],
          ["cp", Math.PI / 2, 1, 2],
          ["cp", Math.PI / 4, 0, 2],
          ["h", 1],
          ["cp", Math.PI / 2, 0, 1],
          ["h", 0],
          ["swap", 0, 2],
        ],
      },
    ],
    focus: [
      "输入 001 时，比较 000 和 001 两行的方向。最远的那一对量子比特补上了多少度？",
      "On input 001, compare the directions on rows 000 and 001. How many degrees does the longest connection add?",
    ],
  },
  chapter: "algorithms",
  order: 50,
  goal: "把两位的相位规律扩展到三位，保持标准输出位序。",
  check: {
    question: "三位输入为 |010⟩ 时，相邻振幅间的步长是多少？",
    answer:
      "编号为 2，基本步长 45° 要乘 2，得到 90°。所以每经过四项，方向就重复一次。",
  },
  review: "qft2",
  starter: "qc.h(1)\nqc.cp(pi / 2, 0, 1)\nqc.h(0)\nqc.swap(0, 1)",
  title: "量子傅里叶变换",
  level: "困难",
  tags: ["QFT", "受控相位"],
  allowed: ["h", "cp", "swap"],
  budget: 8,
  task: String.raw`实现 n = 2、3 的正向 QFT。令 $N=2^n$，对每个 $\ket{x}$，第 y 项的输出振幅应为 $e^{2\pi ixy/N}/\sqrt{N}$。保留标准位序。`,
  concept: {
    question: "从四行扩展到八行，怎样算每个受控相位的角度？",
    context:
      "输入编号为 1 时，四行要走完一圈，每行前进 90°。八行就只需每行走 45°。编号 x 表示把步长再乘 x。输出编号 y 增加 2，走过的角度也会翻倍。",
    idea: "利用二进制位权，把 y 拆成 1、2、4 等步长的和。相位角相加，对应的相位因子相乘。这样每个输出位只需负责一种步长。用 H 产生本位的半圈，再用低位补上逐次减半的角度。",
    experiment:
      "输入 |001⟩，前两行相差 45°，第 0 行到第 2 行相差 90°。如果第一步就转了 180°，检查末尾的位序。把同一规律用到两位输入 |01⟩。",
  },
  hints: [
    String.raw`从最高位 j 向下执行 H(j)，再让每个低位 k 控制相位 $\pi/2^{j-k}$ 作用于 j。`,
    "完成各位的相位设置后，寄存器顺序相反。两种规模都只需交换最高和最低位。",
  ],
  explanation: [
    String.raw`三位时写 $x=4a+2b+c$。相邻振幅需要相差 $2\pi x/8=\pi a+(\pi/2)b+(\pi/4)c$。每个输入位是否为 1，决定它的角度是否计入。`,
    "先处理第 2 位。H(2) 给出 a 对应的符号，随后用第 1 位控制 π/2，用第 0 位控制 π/4。这两位在提供条件时都还保存着原始值。",
    String.raw`下一位的步长翻倍，整圈可以略去。只剩 $\pi b+(\pi/2)c$。最后一位只需 $\pi c$。一般地，处理第 j 位时，低位 k 的贡献为 $\pi/2^{j-k}$。`,
    "最先处理的高位装的是最小的相位步长，应该成为输出的最低位。最后反转位序。两位和三位都只需交换两端。",
  ],
  equation: String.raw`F_N\ket{x}=\frac1{\sqrt N}\sum_{y=0}^{N-1}e^{2\pi i x y/N}\ket{y}`,
  solution:
    "for j in reversed(range(n)):\n    qc.h(j)\n    for k in range(j):\n        qc.cp(pi / 2 ** (j - k), k, j)\nqc.swap(0, n - 1)",
  cases: [
    ...transform(2, [
      ["h", 1],
      ["cp", Math.PI / 2, 0, 1],
      ["h", 0],
      ["swap", 0, 1],
    ]),
    ...transform(3, [
      ["h", 2],
      ["cp", Math.PI / 2, 1, 2],
      ["cp", Math.PI / 4, 0, 2],
      ["h", 1],
      ["cp", Math.PI / 2, 0, 1],
      ["h", 0],
      ["swap", 0, 2],
    ]),
  ],
} satisfies Problem;
