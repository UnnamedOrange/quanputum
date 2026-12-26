import { state, type Problem } from "../model.ts";

export default {
  id: "rx-plus",
  explore: {
    inputs: ["|0⟩", "|1⟩"],
    options: [
      { label: "RX(+90°)", ops: [["rx", Math.PI / 2, 0]] },
      { label: "RX(−90°)", ops: [["rx", -Math.PI / 2, 0]] },
    ],
    focus: [
      "从北极出发，看哪一个终点沿正 Y 方向。查看 |1⟩ 的振幅，核对 i 前面的符号。",
      "Starting at the north pole, which turn reaches positive Y? Read the amplitude for |1⟩ to check the sign of i.",
    ],
  },
  chapter: "rotation",
  order: 70,
  review: "rx-i",
  level: "简单",
  allowed: ["rx", "h"],
  budget: 1,
  title: "让虚部转向正轴",
  tags: ["负角度"],
  goal: "只用一个门制备正虚相位态。",
  task: "把 |0⟩ 变成 |+i⟩，把 |1⟩ 变成与 |−i⟩ 等价的态。只能用一个门。",
  concept: {
    question: "以前需要 H 和 S 的制备，能缩短成一步吗？",
    context:
      "制备 |+i⟩ 时，H 负责平分概率，S 再把 |1⟩ 的振幅转向上方。现在只能用一个门。RX 能同时改变两项的大小与方向，但初始角度让 |1⟩ 的振幅指向下方。",
    idea: "保留四分之一圈的距离，把角度取反。余弦不变，正弦变负，再乘 RX 自带的 −i，|1⟩ 的振幅就有了正的虚部。",
    experiment:
      "输入 |0⟩ 时，输出中 |1⟩ 的振幅应约为 +0.707i。换成输入 |1⟩，两个振幅提出共同因子 i 后，|1⟩ 的振幅应是 |0⟩ 的振幅乘以 −i。",
  },
  check: {
    question: "为什么不能直接用一个 H？",
    answer: "H 从 |0⟩ 产生两个同相振幅，而这里 |1⟩ 的振幅要转到正虚轴。",
  },
  hints: [
    "锁定 RX。初始电路的概率已经对了，检查 |1⟩ 振幅的虚部。",
    "取负的半角使正弦项也为负，再乘 −i 就能得到正虚数。",
  ],
  explanation: [
    "角度 −π/2 对应半角 −π/4，|1⟩ 的振幅是 −i 乘 −1/√2，等于 i/√2。",
    "输入 |1⟩ 时，结果为 (i|0⟩+|1⟩)/√2，提出公共因子 i 后正好是 |−i⟩。",
  ],
  en: {
    title: "Turn toward positive imaginary",
    tags: ["Negative angles"],
    goal: "Prepare the positive imaginary state with one gate.",
    task: "Take |0⟩ to |+i⟩ and |1⟩ to |−i⟩ up to global phase. Use a single gate.",
    concept: {
      question: "Can we replace an H followed by S with one gate?",
      context:
        "To prepare |+i⟩, H split the probabilities and S turned the amplitude for |1⟩ upward. We now have just one gate. RX can set both lengths and directions, but the starter angle points the amplitude for |1⟩ downward.",
      idea: "Keep the quarter-turn distance and reverse its direction. The cosine stays fixed and the sine becomes negative. Multiplying by the −i in RX now gives a positive imaginary amplitude for |1⟩.",
      experiment:
        "For input |0⟩, check that the output amplitude for |1⟩ is about +0.707i. For input |1⟩, factor out a common i. The remaining amplitude for |1⟩ should equal the amplitude for |0⟩ times −i.",
    },
    check: {
      question: "Why will a single H fail?",
      answer:
        "From |0⟩ it gives matching phases. Here the amplitude for |1⟩ must point up the imaginary axis.",
    },
    hints: [
      "Focus on RX. The starter already has the right probabilities. Inspect the imaginary part of the amplitude for |1⟩.",
      "Choose a negative half angle so its sine is negative. Multiplication by −i then gives a positive imaginary number.",
    ],
    explanation: [
      "The angle −π/2 gives half angle −π/4. The amplitude for |1⟩ is −i times −1/√2, or i/√2.",
      "On |1⟩ the result is (i|0⟩+|1⟩)/√2. Factoring out i leaves |−i⟩.",
    ],
  },
  equation: String.raw`R_x(-\pi/2)\ket0=\frac{\ket0+i\ket1}{\sqrt2}`,
  starter: "qc.rx(pi / 2, 0)",
  solution: "qc.rx(-pi / 2, 0)",
  cases: [
    state(1, [
      ["h", 0],
      ["s", 0],
    ]),
    state(1, [["rx", -Math.PI / 2, 0]], 1),
  ],
} satisfies Problem;
