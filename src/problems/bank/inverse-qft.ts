import { transform, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Reverse the gate order and negate each phase angle to undo a Fourier transform.",
    check: {
      question:
        "Can we keep the previous forward circuit in standard bit order and just negate every CP angle?",
      answer:
        "Yes. H and SWAP are real. Negating the CP angles complex-conjugates the whole circuit matrix. The Fourier matrix here is symmetric, so transposing it changes nothing and conjugation alone gives the inverse. For a general circuit, reverse the order and invert each gate.",
    },
    title: "Inverse Fourier transform",
    tags: ["QFT", "Inverse circuits"],
    task: String.raw`Implement the inverse three-qubit QFT. For input $\ket{x}$, the amplitude of output $\ket{y}$ must be $e^{-2\pi ixy/8}/\sqrt{8}$.`,
    concept: {
      question: "How do we recover the original index from a phase step?",
      context:
        "The forward transform assigns different phase steps to different indices. To test one index, cancel its expected phase progression. A matching step aligns all contributions. For a different step the arrows spread around a circle and sum to zero.",
      idea: "The general construction is to undo the forward circuit step by step. Undo its final bit reversal, then work from low to high. Subtract the controlled phases and use H to recombine the aligned amplitudes. This reverses the sign of the exponent in the formula.",
      experiment:
        "Apply the inverse transform to |001⟩. The phase of the 001 amplitude relative to 000 should be −45°. For |+++⟩, all amplitudes start in phase. Does the inverse transform give 000 with certainty?",
    },
    hints: [
      "First undo the final wire reversal of the forward QFT.",
      "Process wires from low to high, applying the negative controlled phases before each H.",
    ],
    explanation: [
      "Start with the general inverse construction. The forward circuit ends by swapping the outer wires, so the inverse starts there. H and SWAP undo themselves. CP needs the opposite angle.",
      String.raw`Apply H(0). On wire 1 subtract $\pi/2$ controlled by wire 0, then apply H(1). On wire 2 subtract $\pi/4$ and $\pi/2$ controlled by wires 0 and 1 respectively, then finish with H(2).`,
      String.raw`A second construction follows from the formula. Interchanging x and y leaves xy unchanged, so the standard-order Fourier matrix satisfies $F^T=F$. Its inverse is the conjugate transpose, giving $F^{-1}=F^\dagger=\overline F$.`,
      "Keep the forward order and conjugate each gate. This conjugates the product entry by entry. H and SWAP stay unchanged while each CP angle changes sign. This explains why both orders pass this exercise.",
    ],
  },
  id: "inverse-qft",
  explore: {
    inputs: ["|+++⟩", "|001⟩", "|010⟩"],
    options: [
      {
        label: ["先合并一位", "Combine one"],
        ops: [
          ["swap", 0, 2],
          ["h", 0],
        ],
      },
      {
        label: ["合并两位", "Combine two"],
        ops: [
          ["swap", 0, 2],
          ["h", 0],
          ["cp", -Math.PI / 2, 0, 1],
          ["h", 1],
        ],
      },
      {
        label: ["合并三位", "Combine three"],
        ops: [
          ["swap", 0, 2],
          ["h", 0],
          ["cp", -Math.PI / 2, 0, 1],
          ["h", 1],
          ["cp", -Math.PI / 4, 0, 2],
          ["cp", -Math.PI / 2, 1, 2],
          ["h", 2],
        ],
      },
    ],
    focus: [
      "对 |+++⟩ 做逆变换时，有非零振幅的基态数量如何变化？对 |001⟩ 做逆变换后，比较 000 和 001 对应振幅的相位。",
      "How many basis states retain nonzero amplitude as the inverse transform acts on |+++⟩? For |001⟩, compare the final phases of the 000 and 001 amplitudes.",
    ],
  },
  chapter: "algorithms",
  order: 60,
  goal: "逆转门序并翻转每个相位角的符号，恢复傅里叶变换前的态。",
  check: {
    question:
      "保留上一题标准位序的正向电路，只把所有 CP 角度取反，也能得到逆变换吗？",
    answer:
      "能。H 与 SWAP 没有虚部，把 CP 的角度取反会把整条电路的振幅变换取复共轭。这里的傅里叶矩阵关于对角线对称，交换行列不改变它，所以只取复共轭就等于求逆。一般电路仍需倒序逐门求逆。",
  },
  review: "qft",
  starter: "qc.swap(0, 2)\nqc.h(0)",
  title: "逆量子傅里叶变换",
  level: "困难",
  tags: ["QFT", "逆电路"],
  allowed: ["h", "cp", "swap"],
  budget: 7,
  task: String.raw`实现三比特 QFT 的逆。输入 $\ket{x}$，输出振幅为 $e^{-2\pi ixy/8}/\sqrt{8}$，其中 y 是输出基态的整数编号。`,
  concept: {
    question: "相位步长已经写进振幅，怎样还原原来的编号？",
    context:
      "正向变换把不同编号写成不同步长。想读出某个编号，可以先抵消它应有的相位变化。步长匹配时，所有贡献同向相加。其他步长的箭头绕圈分布，合起来为零。",
    idea: "把正向电路逐步倒过来是通用做法。先撤销最后的位序交换，再从低位向高位，逐个减掉受控相位，用 H 合并刚对齐的振幅。逆变换的公式里，指数的符号因此反过来。",
    experiment:
      "给 |001⟩ 做逆变换。001 的振幅相对于 000 的振幅应有 −45° 的相位差。再给 |+++⟩ 做逆变换，验证这个没有相位差的输入是否一定产生 000。",
  },
  hints: [
    "先撤销正向 QFT 最后的位序交换。",
    "从低位向高位扫描，每一位先加负的受控相位，再执行 H。",
  ],
  explanation: [
    "按通用方法求逆。正向的最后一步是交换两端，逆向就从这次交换开始。H 和 SWAP 自逆，CP 只需把转角取反。",
    String.raw`先做 H(0)。第 1 位要撤销来自第 0 位的 $\pi/2$，再做 H(1)。第 2 位要撤销来自第 0、1 位的 $\pi/4$ 和 $\pi/2$，最后做 H(2)。`,
    String.raw`另一种做法来自公式本身。交换 x 和 y 不改变乘积 xy，所以标准位序的傅里叶矩阵满足 $F^T=F$。逆矩阵是共轭转置，故 $F^{-1}=F^\dagger=\overline F$。`,
    "保留正向电路顺序，对每个门取复共轭，乘积也就逐项取了复共轭。H、SWAP 保持不变，CP 把角度取反。这解释了为什么两种门序都能通过本题。",
  ],
  equation: String.raw`F_8^\dagger\ket{x}=\frac1{\sqrt8}\sum_{y=0}^{7} e^{-2\pi i x y/8}\ket{y}`,
  solution:
    "qc.swap(0, 2)\nfor j in range(n):\n    for k in range(j):\n        qc.cp(-pi / 2 ** (j - k), k, j)\n    qc.h(j)",
  cases: transform(3, [
    ["swap", 0, 2],
    ["h", 0],
    ["cp", -Math.PI / 2, 0, 1],
    ["h", 1],
    ["cp", -Math.PI / 4, 0, 2],
    ["cp", -Math.PI / 2, 1, 2],
    ["h", 2],
  ]),
} satisfies Problem;
