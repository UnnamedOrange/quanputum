import { state, type Problem } from "../model.ts";

export default {
  id: "split-angle",
  explore: {
    inputs: ["RY(π/3)|0⟩", "RY(π/3)|1⟩"],
    options: [
      { label: "+90°", ops: [["ry", Math.PI / 2, 0]] },
      { label: "+60°", ops: [["ry", Math.PI / 3, 0]] },
      { label: "+30°", ops: [["ry", Math.PI / 6, 0]] },
    ],
    focus: [
      "这里调的是追加的角度。已经转过 60° 的箭头还要转多少才能到赤道？",
      "These angles are additional turns. How far does an arrow already tilted by 60° need to go to reach the equator?",
    ],
  },
  chapter: "rotation",
  order: 50,
  review: "unbias",
  level: "简单",
  allowed: ["ry"],
  budget: 1,
  title: "补足旋转角",
  tags: ["同轴旋转"],
  goal: "从已完成的旋转算出还需要前进的角度。",
  task: "输入已沿 Y 轴转过 π/3。追加一次 RY，使从原始基态算起的总旋转达到 π/2。",
  concept: {
    question: "已经转过一段，离目标还差多少？",
    context:
      "初始电路又转了 π/2。这个角度从北极出发能到赤道，但输入已经走了 π/3。若直接再走 π/2，就会越过赤道。",
    idea: "把目标总角度拆成已经走过和还要走的两段。同轴旋转的角度相加，因此用目标 π/2 减去已有的 π/3。这个差值与从哪一个基态出发无关。",
    experiment:
      "在两个输入上检查最终的概率是否都平分。再检查符号，第一例两项同号，第二例两项异号。",
  },
  check: {
    question: "若已有角度为 2π/3，仍以 π/2 为目标，补偿角的符号应当是什么？",
    answer: "应为负。2π/3 已经超过目标，需反向旋转 π/6。",
  },
  hints: [
    "把已完成角和目标角写成以 6 为分母的分数。",
    "目标为 3π/6，已有 2π/6，二者只差 π/6。",
  ],
  explanation: [
    "沿同一条轴再转 π/6，总角度正好为 π/2。",
    "第一个输入最后变成 |+⟩，第二个变成 −|−⟩。两种输入恰好验证同一个增量。",
  ],
  en: {
    title: "Complete a partial turn",
    tags: ["Same-axis rotations"],
    goal: "Find the remaining angle after part of a rotation is already complete.",
    task: "The input has already turned π/3 about Y. Add one RY so the total rotation from the original basis state is π/2.",
    concept: {
      question: "How much rotation is still missing?",
      context:
        "The starter circuit adds π/2. That angle would reach the equator from the north pole, but the prepared input has already traveled π/3. Another π/2 would overshoot.",
      idea: "Split the desired total into the angle already covered and the remaining angle. Rotations about one axis add, so subtract the existing π/3 from the target π/2. The difference is independent of the starting pole.",
      experiment:
        "Check that both final distributions split evenly. Then inspect the signs. They should match in the first case and differ in the second.",
    },
    check: {
      question:
        "If the initial angle were 2π/3 and the target stayed π/2, what sign would the correction need?",
      answer:
        "Negative. The initial turn overshoots the target and needs a backward turn of π/6.",
    },
    hints: [
      "Write both angles with denominator 6.",
      "The target is 3π/6 and the preparation gives 2π/6. The gap is π/6.",
    ],
    explanation: [
      "Another π/6 about the same axis gives a total of π/2.",
      "The first input ends at |+⟩ and the second at −|−⟩. The same increment works for both.",
    ],
  },
  equation: String.raw`\frac{\pi}{3}+\theta=\frac{\pi}{2}`,
  starter: "qc.ry(pi / 2, 0)",
  solution: "qc.ry(pi / 6, 0)",
  cases: [0, 1].map((b) =>
    state(
      1,
      [["ry", Math.PI / 6, 0]],
      b,
      [["ry", Math.PI / 3, 0]],
      b ? "RY(π/3)|1⟩" : "RY(π/3)|0⟩",
    ),
  ),
} satisfies Problem;
