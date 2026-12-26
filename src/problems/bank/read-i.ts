import { state, type Problem } from "../model.ts";

export default {
  id: "read-i",
  explore: {
    inputs: ["|+i⟩", "|−i⟩"],
    options: [
      { label: "H", ops: [["h", 0]] },
      { label: "S†", ops: [["sdg", 0]] },
      {
        label: "S† → H",
        ops: [
          ["sdg", 0],
          ["h", 0],
        ],
      },
    ],
    focus: [
      "对 |+i⟩ 和 |−i⟩ 做相同的操作。怎样把赤道上相反的两个方向变成两个不同的极点？",
      "Apply the same operation to |+i⟩ and |−i⟩. How can the two opposite directions on the equator become opposite poles?",
    ],
  },
  chapter: "complex",
  order: 40,
  review: "undo-s",
  level: "简单",
  allowed: ["sdg", "s", "h"],
  budget: 2,
  title: "读出虚部方向",
  tags: ["Y 基", "换基"],
  goal: "把虚部方向不同的两个态转换为计算基态。",
  task: "把 |+i⟩ 映射到 |0⟩，把 |−i⟩ 映射到 |1⟩。两个输入必须使用相同的门序。",
  concept: {
    question: "怎样把向上和向下的差别读成 0 和 1？",
    context:
      "|+i⟩ 和 |−i⟩ 组成 Y 基。两种状态中，|1⟩ 的振幅一个向上，一个向下。直接测量只能看到长度的平方，而直接用 H 也无法让互相垂直的两支箭头抵消。",
    idea: "已经会用 H 区分加态和减态。先把 |1⟩ 的振幅顺时针转四分之一圈，向上变向右，向下变向左。两个输入就分别成了加态和减态，可以沿用原来的读出方法。",
    experiment:
      "比较两个用例的中间态。|1⟩ 的振幅应当分别为正实数和负实数。最后再做一次 H，每个用例都只剩一种可能的读数。",
  },
  check: {
    question: "若用 S 代替 S†，然后施加 H，|+i⟩ 会输出什么？",
    answer:
      "|1⟩。S 把 |+i⟩ 转为 |−⟩，H 再把它转为 |1⟩。两个输入的对应关系被颠倒了。",
  },
  hints: [
    "直接用 H 无法使实振幅和纯虚振幅完全相消。先让它们都落到实轴上。",
    "按顺序使用 S† 和 H。检查输出顺序是否对应题意。",
  ],
  explanation: [
    "S† 把 |1⟩ 的振幅乘以 −i，两个输入分别变为 |+⟩ 与 |−⟩。",
    "随后 H 将两者送到 |0⟩ 与 |1⟩。这也说明了为何只测原始概率会丢掉相位信息。",
  ],
  en: {
    title: "Read the imaginary sign",
    tags: ["Y basis", "Basis change"],
    goal: "Convert opposite imaginary phases into computational basis states.",
    task: "Map |+i⟩ to |0⟩ and |−i⟩ to |1⟩ with the same sequence of gates.",
    concept: {
      question: "How can we read up and down as 0 and 1?",
      context:
        "The Y basis consists of |+i⟩ and |−i⟩. The amplitude for |1⟩ points up in |+i⟩ and down in |−i⟩. A direct measurement sees only squared lengths, and H alone cannot make perpendicular arrows cancel.",
      idea: "We already know how H distinguishes plus from minus. Turn the amplitude for |1⟩ clockwise by a quarter turn first. Up becomes right and down becomes left. That gives plus and minus, ready for the familiar readout.",
      experiment:
        "Compare the intermediate states. The amplitude for |1⟩ should be a positive real number for one input and a negative real number for the other. After the final H, each case should give just one possible outcome.",
    },
    check: {
      question: "If you replace S† with S before H, what will |+i⟩ give?",
      answer:
        "It gives |1⟩. S takes |+i⟩ to |−⟩ and H sends that to |1⟩. The two labels are reversed.",
    },
    hints: [
      "A direct H cannot make a real amplitude and a purely imaginary one cancel. Bring both onto the real axis first.",
      "Apply S† followed by H. Check which input gives which result.",
    ],
    explanation: [
      "S† multiplies the amplitude for |1⟩ by −i, taking the inputs to |+⟩ and |−⟩ respectively.",
      "H then takes them to |0⟩ and |1⟩. Reading only the original probabilities would have lost the distinction.",
    ],
  },
  equation: String.raw`\begin{aligned}H S^\dagger\ket{+i}&=\ket0\\ H S^\dagger\ket{-i}&=\ket1\end{aligned}`,
  starter: "qc.h(0)",
  solution: "qc.sdg(0)\nqc.h(0)",
  cases: [0, 1].map((b) =>
    state(
      1,
      [
        ["sdg", 0],
        ["h", 0],
      ],
      b,
      [
        ["h", 0],
        ["s", 0],
      ],
      b ? "|−i⟩" : "|+i⟩",
    ),
  ),
} satisfies Problem;
