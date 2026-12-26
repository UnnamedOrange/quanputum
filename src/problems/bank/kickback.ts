import { state, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Use a target eigenvalue to apply a relative minus sign to the control.",
    check: {
      question: "Would a target of |+⟩ still give the same minus sign?",
      answer:
        "No. X exchanges the two equal amplitudes of |+⟩ with multiplier +1. The target |−⟩ changes sign under that exchange.",
    },
    title: "Phase kickback",
    tags: ["Eigenstates", "CNOT"],
    task: String.raw`The judge supplies $\ket{-}$ on $q_1$ and an arbitrary state on $q_0$. Apply Z to $q_0$ while preserving $q_1$ using only H and CX.`,
    concept: {
      question: "Why can a gate on the target change the sign on its control?",
      context:
        "Swap the amplitudes of minus and you get minus multiplied by −1. A state that a gate changes only by a factor is called its eigenstate. The factor is its eigenvalue. For X, minus has eigenvalue −1.",
      idea: "Use CX to apply this factor only on the branch with control 1. Both branches now share the same target state, minus. Factoring it out leaves the negative sign on the |1⟩ amplitude of the control qubit. This is phase kickback.",
      experiment:
        "With |−+⟩, read the signs in order 00, 01, 10, 11. Expect positive, negative, negative, positive. Group the rows by the left bit. Within each group the right qubit has changed from plus to minus.",
    },
    hints: [
      String.raw`$X\ket{-}=-\ket{-}$.`,
      "Use $q_0$ as control and $q_1$ as target. One gate suffices.",
    ],
    explanation: [
      String.raw`The input is $\ket{-}\otimes(\alpha\ket{0}+\beta\ket{1})$. CX applies X to $q_1$ only when the control is 1.`,
      String.raw`Factor out $\ket{-}$ and $q_0$ is left in $\alpha \ket{0} - \beta \ket{1}$. No measurement or residual entanglement is needed.`,
    ],
  },
  id: "kickback",
  explore: {
    inputs: ["|−+⟩", "|−0⟩", "|−1⟩"],
    options: [
      { label: "X(q₁)", ops: [["x", 1]] },
      { label: "CX", ops: [["cx", 0, 1]] },
    ],
    focus: [
      "q₁ 处于减态。比较翻转整支减态与只在 q₀ 为 1 的分支上翻转，找出相对符号的变化。",
      "q₁ starts in minus. Compare flipping it everywhere with flipping only on the q₀ = 1 branch. Track the relative signs.",
    ],
  },
  chapter: "protocols",
  order: 40,
  goal: "借助目标位的本征值，让控制位获得一个相对负号。",
  check: {
    question: "若目标位从 |−⟩ 改成 |+⟩，还能产生同样的负号吗？",
    answer:
      "不能。X 交换 |+⟩ 的两个相等振幅，乘数为 +1。只有 |−⟩ 在交换后整体变号。",
  },
  review: "compare-cx",
  title: "相位回传",
  level: "中等",
  tags: ["本征态", "CNOT"],
  allowed: ["h", "cx"],
  budget: 3,
  task: String.raw`输入中 $q_1$ 固定为 $\ket{-}$，$q_0$ 为任意态。对 $q_0$ 施加 Z，同时保持 $q_1$ 为 $\ket{-}$。只用 H 和 CX。`,
  concept: {
    question: "门作用在目标位上，为什么控制位的符号会改变？",
    context:
      "把减态的两个振幅对调，得到的正好是整个减态乘 −1。门作用后只多一个乘数的态叫这个门的本征态，那个乘数叫本征值。对 X 而言，减态的本征值是 −1。",
    idea: "用 CX 把这个负号限制在控制为 1 的分支。两条分支的目标都能写成同一个减态，提出来以后，负号就留在控制位的 |1⟩ 振幅上。这个现象叫相位回传。",
    experiment:
      "输入 |−+⟩，按 00、01、10、11 读振幅，符号应依次为正、负、负、正。把四项按左位分组，每组的右位都从加态变成了减态。",
  },
  hints: [
    String.raw`$X\ket{-}=-\ket{-}$。`,
    "选择 $q_0$ 为控制位，$q_1$ 为目标位。尝试只用一个门。",
  ],
  explanation: [
    String.raw`输入为 $\ket{-}\otimes(\alpha\ket{0}+\beta\ket{1})$。CX 只在控制位为 1 时对 $q_1$ 应用 X。`,
    String.raw`提出公共的 $\ket{-}$ 后，$q_0$ 为 $\alpha \ket{0} - \beta \ket{1}$。整个过程没有测量，也没有留下纠缠。`,
  ],
  equation: String.raw`\ket{-}\otimes\ket{\psi}\longmapsto\ket{-}\otimes Z\ket{\psi}`,
  solution: "qc.cx(0, 1)",
  cases: (
    [
      [],
      [["x", 0]],
      [["h", 0]],
      [
        ["h", 0],
        ["s", 0],
      ],
    ] as const
  ).map((ops, i) =>
    state(
      2,
      [["z", 0]],
      0,
      [["x", 1], ["h", 1], ...ops],
      ["|−0⟩", "|−1⟩", "|−+⟩", "|−⟩ ⊗ |+i⟩"][i],
    ),
  ),
} satisfies Problem;
