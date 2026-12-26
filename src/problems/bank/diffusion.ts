import { transform, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Move the all-zero reflection to the direction of the uniform superposition.",
    check: {
      question:
        "The amplitude for |00⟩ is −1/2 and the other three are +1/2. What is their mean?",
      answer:
        "The mean is 1/4. Reflecting about this mean takes the amplitude for |00⟩ from −1/2 to 1 and every other term to 0.",
    },
    title: "Inversion about the mean",
    tags: ["Amplitude amplification", "Reflection"],
    task: String.raw`Implement $D=2\ket{s}\bra{s}-I$ on two qubits, where $\ket{s}=\tfrac12\sum_{x=0}^{3}\ket{x}$. A global sign is allowed.`,
    concept: {
      question:
        "How can a minus sign turn into a larger measurement probability?",
      context:
        "Put −0.5, 0.5, 0.5 and 0.5 on a number line. Their mean is 0.25. Move each number the same distance to the other side of the mean. The −0.5 becomes 1 and the other three become 0. This is inversion about the mean.",
      idea: "Reflection keeps the mean and reverses each deviation from it. The direction with four equal amplitudes is the uniform state |s⟩. An H on each qubit takes that direction to |00⟩, so we can reuse the previous sign change.",
      experiment:
        "Start with |00⟩, whose amplitudes are 1, 0, 0 and 0. After reflection all magnitudes should be 0.5, with the amplitude for |00⟩ opposite in sign to the other three. A common sign change is allowed.",
    },
    hints: [
      String.raw`Build a sign flip on $\ket{00}$ in the computational basis.`,
      String.raw`Use X gates to map $\ket{00}$ to $\ket{11}$, apply CZ and undo the mapping. Surround this with $H\otimes H$.`,
    ],
    explanation: [
      String.raw`Let $\bar a$ be the mean of the four amplitudes. Write each amplitude as $\bar a+(a-\bar a)$. Keep the mean and reverse the deviation to get $\bar a-(a-\bar a)=2\bar a-a$.`,
      String.raw`Each amplitude of the uniform state equals 1/2. The inner product with $\bra{s}$ gives half the sum of the amplitudes. Multiplying by $\ket{s}$ divides it by two again in every row. Thus $\ket{s}\bra{s}$ extracts the mean part.`,
      String.raw`To realize $2\ket{s}\bra{s}-I$, map the uniform state to $\ket{00}$, apply the previous mark and map back. Both changes of basis use H on each wire.`,
      String.raw`The mark negates just the selected direction, so this circuit implements $I-2\ket{s}\bra{s}=-D$. The difference from D is a global sign.`,
    ],
  },
  id: "diffusion",
  explore: {
    inputs: ["|++⟩"],
    options: [
      { label: ["标记 11", "Mark 11"], ops: [["cz", 0, 1]] },
      {
        label: ["转到均值方向", "Change basis"],
        ops: [
          ["cz", 0, 1],
          ["h", 0],
          ["h", 1],
        ],
      },
      {
        label: ["扩散后", "After diffusion"],
        ops: [
          ["cz", 0, 1],
          ["h", 0],
          ["h", 1],
          ["x", 0],
          ["x", 1],
          ["cz", 0, 1],
          ["x", 0],
          ["x", 1],
          ["h", 0],
          ["h", 1],
        ],
      },
    ],
    focus: [
      "先把 11 的振幅改成 −1/2。扩散前的四个振幅平均值是多少？比较最后哪些行相消了。",
      "Mark 11 with amplitude −1/2. Find the mean of the four amplitudes before diffusion. Which rows finally cancel?",
    ],
  },
  chapter: "algorithms",
  order: 20,
  goal: "把全零态的相位标记换到均匀叠加态所在的方向。",
  check: {
    question:
      "|00⟩ 的振幅是 −1/2，其余三个振幅都是 +1/2。四个振幅的平均值是多少？",
    answer:
      "平均值为 1/4。关于这个平均值反射，|00⟩ 的振幅从 −1/2 变为 1，其余三项都变为 0。",
  },
  review: "mark-zero",
  starter: "qc.x([0, 1])\nqc.cz(0, 1)\nqc.x([0, 1])",
  title: "均值反演",
  level: "中等",
  tags: ["振幅放大", "反射"],
  allowed: ["h", "x", "cz"],
  budget: 9,
  task: String.raw`在两个比特上实现 $D=2\ket{s}\bra{s}-I$，其中 $\ket{s}=\tfrac12\sum_{x=0}^{3}\ket{x}$。允许整体负号。`,
  concept: {
    question: "一个负号怎样变成更大的测量概率？",
    context:
      "试着把 −0.5、0.5、0.5、0.5 画到数轴上。平均值是 0.25。把每个数移到平均值的另一侧并保持距离，−0.5 会变成 1，另外三个数都变成 0。这个操作叫均值反演。",
    idea: "反演保留平均值，改变每一项相对平均值的偏差方向。四项都相等的方向正是均匀态 |s⟩。两位各做 H 能把这个方向换到 |00⟩，这就能借用上一题的变号操作。",
    experiment:
      "输入 |00⟩，原振幅为 1、0、0、0。反演后四项大小都应为 0.5，|00⟩ 的振幅符号与其余三个相反。整体变号也成立。",
  },
  hints: [
    String.raw`在计算基中构造仅给 $\ket{00}$ 变号的操作。`,
    String.raw`用两个 X 将 $\ket{00}$ 映到 $\ket{11}$，做 CZ 后还原。前后再包一层 $H\otimes H$。`,
  ],
  explanation: [
    String.raw`记四个振幅的平均值为 $\bar a$。任意一项可以写成 $\bar a+(a-\bar a)$。保留均值，反转括号里的偏差，就得到 $\bar a-(a-\bar a)=2\bar a-a$。`,
    String.raw`均匀态的四个振幅都是 1/2。先用 $\bra{s}$ 取内积得到四个振幅之和的一半，再乘 $\ket{s}$，每一行就都变成总和的四分之一。因此 $\ket{s}\bra{s}$ 提取的是均值部分。`,
    String.raw`要实现 $2\ket{s}\bra{s}-I$，先把均匀态换到 $\ket{00}$，再用上一题的标记，最后换回来。两次换基都是在每一位上做 H。`,
    String.raw`标记只对选中的方向变号，所以这段电路实际实现 $I-2\ket{s}\bra{s}=-D$。它和 D 只差一个整体负号。`,
  ],
  equation: String.raw`\begin{aligned}\ket{s}&=\frac12\sum_{x=0}^3\ket{x}\\[3pt]D&=2\ket{s}\!\bra{s}-I\end{aligned}`,
  solution:
    "qc.h([0, 1])\nqc.x([0, 1])\nqc.cz(0, 1)\nqc.x([0, 1])\nqc.h([0, 1])",
  cases: transform(2, [
    ["h", 0],
    ["h", 1],
    ["x", 0],
    ["x", 1],
    ["cz", 1, 0],
    ["x", 0],
    ["x", 1],
    ["h", 0],
    ["h", 1],
  ]),
} satisfies Problem;
