import { transform, type Problem } from "../model.ts";

export default {
  id: "four-t",
  explore: {
    inputs: ["|0⟩", "|1⟩"],
    options: [
      {
        label: "H → H",
        ops: [
          ["h", 0],
          ["h", 0],
        ],
      },
      {
        label: "H → T² → H",
        ops: [
          ["h", 0],
          ["t", 0],
          ["t", 0],
          ["h", 0],
        ],
      },
      {
        label: "H → T⁴ → H",
        ops: [
          ["h", 0],
          ["t", 0],
          ["t", 0],
          ["t", 0],
          ["t", 0],
          ["h", 0],
        ],
      },
    ],
    focus: [
      "每个 T 在赤道上转 45°。看最后一个 H 怎样把累积的角度变成不同的概率。",
      "Each T adds 45° around the equator. See how the last H converts the accumulated angle into different odds.",
    ],
  },
  chapter: "roots",
  order: 40,
  review: "interference",
  level: "简单",
  allowed: ["h", "t"],
  budget: 6,
  title: "累积相位后读出",
  tags: ["相位合成", "干涉"],
  goal: "让小角度的相位累积产生确定的翻转。",
  task: "只用 H 和 T 实现 X。初始电路在两个 H 之间放了两个 T，对 |0⟩ 的输出概率各为一半。调整相位层，让翻转成为确定结果。",
  concept: {
    question: "相位要累积多少，才能保证翻转一次？",
    context:
      "从 |0⟩ 出发，第一个 H 产生加态。最后一个 H 只有收到减态才会确定输出 |1⟩。中间两个 T 只把 |1⟩ 的振幅转到正虚轴，两个振幅还不能完全相消。",
    idea: "从加态到减态需要半圈，也就是 π。每个 T 只增加 π/4，所以要用目标角度除以每步角度。凑足半圈，中间这一段就起到了 Z 的作用。",
    experiment:
      "比较最后一次 H 前的两个振幅。输入为 |0⟩ 时，它们应等大反号。输入为 |1⟩ 时，它们应等大同号。最后的 H 会让哪种读数的振幅相消？",
  },
  check: {
    question: "如果增加到八个 T，两次 H 之间会发生什么？",
    answer:
      "八次 T 绕了一整圈，相位回到起点。两个 H 互相抵消，电路等效于恒等门。",
  },
  hints: [
    "回想 H、Z、H。需要用若干个 T 代替中间的 Z。",
    "四次 π/4 加起来是 π。",
  ],
  explanation: [
    "四个 T 合成 Z，正好把相对相位转过半圈。",
    "前后的 H 将 Z 转成 X。总共六个门，两个基态和叠加输入都会得到所需结果。",
  ],
  en: {
    title: "Read out accumulated phase",
    tags: ["Phase synthesis", "Interference"],
    goal: "Accumulate small phases until interference produces a definite flip.",
    task: "Implement X with H and T only. The starter places two T gates between two H gates and gives equal probabilities on |0⟩. Adjust the phase layer to make the flip certain.",
    concept: {
      question: "How much phase makes a flip certain?",
      context:
        "From |0⟩, the first H prepares plus. The last H needs minus to give |1⟩ with certainty. Two T gates only rotate the amplitude for |1⟩ to the positive imaginary axis, leaving cancellation incomplete.",
      idea: "Plus to minus takes half a turn, or π. Each T contributes π/4. Divide the desired angle by the step angle to find the count. A full half turn in the middle acts as Z.",
      experiment:
        "Compare the amplitudes just before the final H. For input |0⟩ they should be equal and opposite. For |1⟩ they should be identical. Which amplitude cancels when the last H acts?",
    },
    check: {
      question:
        "What happens between the two H gates if you use eight T gates?",
      answer:
        "Eight T gates complete a full turn. The phase returns to its starting point, the H gates cancel and the circuit acts as the identity.",
    },
    hints: [
      "Recall H, Z, H. Replace the middle Z with a sequence of T gates.",
      "Four increments of π/4 add to π.",
    ],
    explanation: [
      "Four T gates make Z, shifting the relative phase by half a turn.",
      "The surrounding H gates turn Z into X. All six gates together give the desired result on both basis states and on a superposition.",
    ],
  },
  equation: String.raw`H T^k H = X,\qquad k\cdot\frac{\pi}{4}=\pi`,
  starter: "qc.h(0)\nqc.t(0)\nqc.t(0)\nqc.h(0)",
  solution: "qc.h(0)\nqc.t(0)\nqc.t(0)\nqc.t(0)\nqc.t(0)\nqc.h(0)",
  cases: transform(1, [["x", 0]]),
} satisfies Problem;
