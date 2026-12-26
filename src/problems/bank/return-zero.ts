import { state, type Problem } from "../model.ts";

export default {
  id: "return-zero",
  chapter: "superposition",
  order: 20,
  review: "plus",
  walkthrough: "interference",
  level: "简单",
  allowed: ["h", "x"],
  budget: 1,
  title: "第二次 H 能找回起点吗？",
  tags: ["叠加态", "干涉"],
  goal: "让两次 H 把箭头转回原位，再试一次中途测量。",
  task: "第一个 H 已由题目给出。从 |+⟩ 接着做，只加一个门，让量子比特回到 |0⟩。",
  concept: {
    question: "读到 0 和 1 的机会各半，起点的信息还在吗？",
    context:
      "起点是北极 |0⟩。第一次 H 绕斜轴转了 180°，把箭头指向赤道上的 |+⟩。此时还没测量，箭头有确定的方向。再绕同一根轴转 180°，两次合起来正好一整圈。所以第二次 H 把它送回北极。从南极出发，同样能回到南极。",
    idea: "要算 H 之后读数 0 的振幅，把两个输入振幅相加，再除以 √2。要算读数 1 的振幅，用 0 的振幅减去 1 的振幅，再除以 √2。加态 |+⟩ 的两个振幅相等，相减得到 0，所以最后不可能读到 1。中途测量并丢弃读数会破坏这种抵消。",
    experiment:
      "直接测量 |+⟩ 时，读到 1 的概率是 50%。对另一份 |+⟩ 做一次 H 再测量，读到 1 的概率是多少？用两个振幅的差解释结果。",
  },
  check: {
    question:
      "把起点换成 |1⟩，先做 H，再在不测量的情况下做 H，最终会读到什么？",
    answer:
      "一定读到 1。第一次 H 把南极送到赤道上的 |−⟩，两个振幅一正一负。第二次 H 时，通向 |0⟩ 的两项抵消，箭头回到南极。",
  },
  hints: [
    "先比较不加门和加 X。X 只交换两个振幅。两个数相等，交换后会有变化吗？",
    "想让测得 1 的概率为 0，需要让 |1⟩ 的振幅变成 0。哪个门能让两个相等的数相减？",
    "输入已经是 |+⟩。对第 0 位做一次 `qc.h(0)`，计算测得 0 的概率。",
  ],
  explanation: [
    "从 |0⟩ 出发，题目已经做完第一个 H。它准备了 |+⟩，也就是两个振幅都为 +1/√2 的叠加态。",
    "现在再做 H。输入中来自 $\\ket0$ 的振幅是 $1/\\sqrt2$，H 再把它乘以 $1/\\sqrt2$。因此它给两个输出各贡献 $\\tfrac{1}{\\sqrt2}\\times\\tfrac{1}{\\sqrt2}=\\tfrac12$。",
    "输入中的 |1⟩ 项经过 H 后，给 |0⟩ 贡献 +1/2，给 |1⟩ 贡献 −1/2。负号来自 H 把 |1⟩ 变成 |−⟩ 的规则。",
    "先按输出分别相加，再算概率。|0⟩ 的振幅是 1/2 + 1/2 = 1，概率为 100%。|1⟩ 的振幅是 1/2 − 1/2 = 0，概率为 0%。这种增强和抵消叫干涉。",
    "第二次 H 撤销了第一次 H。题目已经做了第一步，你只需写一次 `qc.h(0)`。括号里的 0 指量子比特的编号。",
  ],
  en: {
    title: "Can a second H recover the input?",
    tags: ["Superposition", "Interference"],
    goal: "Return the arrow to its starting point with two H gates, then measure halfway.",
    task: "The first H is supplied. Start from |+⟩ and add one gate to return the qubit to |0⟩.",
    concept: {
      question: "At 50–50 odds, is the input information still there?",
      context:
        "Start at the north pole |0⟩. The first H turns the arrow 180° around a tilted axis, landing at |+⟩ on the equator. Before measurement the arrow still has a definite direction. A second 180° about the same axis completes a full turn. The arrow returns north. Starting at the south pole brings it back south.",
      idea: "After H, the amplitude for 0 is the sum of the two input amplitudes divided by √2. For 1, subtract the amplitude for 1 from the amplitude for 0 and divide by √2. The two amplitudes in |+⟩ are equal, so the difference is zero and 1 is impossible. Measuring halfway and discarding the reading breaks this cancellation.",
      experiment:
        "Direct measurement of |+⟩ gives 1 half the time. Apply H to a fresh |+⟩ and measure it. What is the new probability of 1? Explain it using the difference of the two amplitudes.",
    },
    check: {
      question:
        "If you start with |1⟩ and apply H twice without measuring in between, what will you read?",
      answer:
        "Always 1. The first H sends the south pole to |−⟩, with opposite signs. The second H cancels the contributions to |0⟩ and returns the arrow south.",
    },
    hints: [
      "Compare leaving the input alone with applying X. Can swapping two equal amplitudes change the state?",
      "To rule out a measurement of 1, its amplitude must vanish. Which gate takes the difference of the two equal numbers?",
      "The input is already |+⟩. Apply `qc.h(0)` once and calculate the probability of 0.",
    ],
    explanation: [
      "The exercise applies the first H to |0⟩ for you. The resulting |+⟩ has two amplitudes of +1/√2.",
      "Now apply H again. The $\\ket0$ term contributes +1/2 to each output because $\\tfrac{1}{\\sqrt2}\\times\\tfrac{1}{\\sqrt2}=\\tfrac12$.",
      "The |1⟩ term contributes +1/2 to |0⟩ and −1/2 to |1⟩. The minus sign comes from the rule that H takes |1⟩ to |−⟩.",
      "Add the contributions to each output before squaring. For |0⟩, 1/2 + 1/2 = 1 gives 100%. For |1⟩, 1/2 − 1/2 = 0 gives 0%. This reinforcement and cancellation is interference.",
      "The second H undoes the first. The first gate is already supplied, so write `qc.h(0)` just once. The 0 in parentheses identifies the qubit.",
    ],
  },
  equation: String.raw`H\begin{bmatrix} a\\ b\end{bmatrix}=\frac{1}{\sqrt2}\begin{bmatrix}a+b\\a-b\end{bmatrix}`,
  solution: "qc.h(0)",
  cases: [state(1, [["h", 0]], 0, [["h", 0]], "|+⟩")],
} satisfies Problem;
