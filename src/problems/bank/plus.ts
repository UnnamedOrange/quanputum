import { gateLesson, state, type Problem } from "../model.ts";

export default {
  id: "plus",
  chapter: "superposition",
  order: 10,
  ...gateLesson(["h", 0]),
  review: "first-gate",
  level: "简单",
  title: "H 门 · 等幅叠加",
  tags: ["Hadamard", "测量概率"],
  goal: "让两种读数等可能，找出起点的信息留在了哪里。",
  task: "对一个量子比特施加 H 门。输入 |0⟩ 时得到加态 |+⟩，两个振幅都为正。输入 |1⟩ 时得到减态 |−⟩，此时 0 对应的振幅为正，1 对应的振幅为负。",
  concept: {
    question: "能让两种读数各占一半，又保留起点的区别吗？",
    context:
      "X 只能把北极和南极互换。从任一极点出发，一直翻转，读数始终确定。要让 0 和 1 各占一半，箭头得落在赤道上。每个振幅的大小都要是 1/√2，因为它的平方才是 1/2。",
    idea: "量子门的作用可以撤销。如果两个起点都到了同一个点，就找不回起点了。H 把北极的 |0⟩ 送到 X 轴正方向的加态 |+⟩，把南极的 |1⟩ 送到 X 轴负方向的减态 |−⟩。比较读数 1 对应的振幅，就能看出两个状态的区别。",
    experiment:
      "分别给 |0⟩ 和 |1⟩ 做一次 H。两种输出都在布洛赫球的赤道上，直接测量时两种读数的概率各为 50%。比较两种输出中 1 所对应的振幅符号。",
  },
  check: {
    question:
      "如果用同一电路反复制备 |+⟩ 并测量 100 次，是否一定得到 50 次 1？",
    answer: "不一定。每次测得 1 的概率都是一半，有限次采样的计数会波动。",
  },
  hints: [
    "两个输入都已经制备好。对 |1⟩ 也只需要一次 H，无需先做 X。",
    "在第 0 位调用 `qc.h(0)`。比较两种输入对应的输出，振幅和概率分别有什么异同？",
  ],
  explanation: [
    "要平分概率，先把 1 分成两个 1/2。每个振幅的大小就是 1/√2，约为 0.707。H 把 |0⟩ 变成加态，两个振幅都取正值。",
    "如果 H 把 |1⟩ 也送到同一个加态，反向操作就分不清输入了。H 让读数 1 对应的振幅带负号，得到减态。两种态的测量概率相同，符号却保留了输入的区别。",
    "一次测量只读到 0 或 1。下道题会先让两个振幅互相作用，再测量。到那时，正负号会决定哪个读数的概率变成 0。",
  ],
  en: {
    title: "H gate · Equal superposition",
    tags: ["Hadamard", "Measurement"],
    goal: "Make both readings equally likely and find where the input information survives.",
    task: "Apply H to one qubit. Starting from |0⟩, prepare the plus state |+⟩ with two positive amplitudes. Starting from |1⟩, prepare the minus state |−⟩ with a positive amplitude for 0 and a negative one for 1.",
    concept: {
      question:
        "Can both readings be equally likely while the two starting states stay distinct?",
      context:
        "X swaps the poles. Starting at a pole, any number of flips leaves a definite reading. Equal chances require an endpoint on the equator. Both amplitudes need magnitude 1/√2, since squaring this gives 1/2.",
      idea: "A quantum gate must be reversible. If the two starting states landed on the same point, we could never recover the input. H takes |0⟩ at the north pole to plus |+⟩ on the positive X axis and |1⟩ at the south pole to minus |−⟩ on the negative X axis. The sign of the amplitude for 1 distinguishes them.",
      experiment:
        "Apply H separately to |0⟩ and |1⟩. Both outputs lie on the Bloch equator and give 0 and 1 with equal probability. Compare the signs of the amplitudes for 1.",
    },
    check: {
      question:
        "If you repeatedly prepare |+⟩ and measure it 100 times, will you always get 50 ones?",
      answer:
        "No. Each trial has probability one half of giving 1. Counts fluctuate in a finite sample.",
    },
    hints: [
      "Both inputs are already prepared. Even for |1⟩, a single H suffices without an initial X.",
      "Apply `qc.h(0)` to qubit 0. How do the output amplitudes and probabilities compare for the two inputs?",
    ],
    explanation: [
      "Split a total probability of 1 into two halves. Each amplitude therefore needs magnitude 1/√2, about 0.707. H takes |0⟩ to plus, with both amplitudes positive.",
      "If H also sent |1⟩ to that same plus state, its inverse could never recover the original input. H gives the amplitude for 1 a minus sign. The resulting minus state has the same measurement probabilities but retains the distinction in the sign.",
      "One measurement yields a single 0 or 1. In the next exercise the amplitudes combine before measurement. Their signs determine which outcome has zero probability.",
    ],
  },
  equation: String.raw`\begin{aligned}H\ket{0}&=\ket{+}=\frac{\ket{0}+\ket{1}}{\sqrt{2}}\\[4pt]H\ket{1}&=\ket{-}=\frac{\ket{0}-\ket{1}}{\sqrt{2}}\end{aligned}`,
  solution: "qc.h(0)",
  cases: [state(1, [["h", 0]]), state(1, [["h", 0]], 1)],
} satisfies Problem;
