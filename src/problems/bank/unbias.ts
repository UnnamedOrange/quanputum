import { state, type Problem } from "../model.ts";

export default {
  id: "unbias",
  explore: {
    inputs: ["RY(π/3)|0⟩", "RY(π/3)|1⟩"],
    options: [
      { label: "+60°", ops: [["ry", Math.PI / 3, 0]] },
      { label: "−60°", ops: [["ry", -Math.PI / 3, 0]] },
    ],
    focus: [
      "输入已经转过 60°。比较继续前进和沿原路返回，换起点检验撤销操作。",
      "The input has already turned by 60°. Compare going on with retracing the turn, then try the other input.",
    ],
  },
  chapter: "rotation",
  order: 40,
  review: "bias",
  level: "简单",
  allowed: ["ry"],
  budget: 1,
  title: "撤销一次偏转",
  tags: ["逆旋转"],
  goal: "用负角度恢复偏转前的量子态。",
  task: "已对 |0⟩ 或 |1⟩ 施加一次 RY(π/3)。用一次 RY 将两个输入分别还原到各自的起点。",
  concept: {
    question: "不知道原来是哪一极，能撤销同一次偏转吗？",
    context:
      "题目给两种起点都加了 π/3 的偏转。若按某个读数重新准备一个固定的态，就无法同时恢复两个不同的起点。我们知道的是它们走过的角度。",
    idea: "绕同一轴连续旋转，角度相加。要让每个起点都回到原处，总角度取 0 即可。沿原来的轴走同样远，方向相反，就能撤销准备操作。",
    experiment:
      "先看两个输入各自偏向哪一行，再走完你的门。两次都要恢复确定的结果，第一例是 0，第二例是 1。",
  },
  check: {
    question: "再转正的 π/3 时，第一个输入测到 1 的概率是多少？",
    answer:
      "总角度为 2π/3，半角为 π/3，正弦平方为 3/4。概率比输入的 1/4 更大。",
  },
  hints: [
    "先把输入制备算入总角度。目标是让合计角度为零。",
    "把 π/3 改为 −π/3，旋转轴保持不变。",
  ],
  explanation: [
    "两个 RY 的角度相加为零，整个过程等效于恒等变换。",
    "这对任意初态都成立，所以第二个输入也会准确回到 |1⟩。",
  ],
  en: {
    title: "Undo a known tilt",
    tags: ["Inverse rotation"],
    goal: "Restore a rotated state with a negative angle.",
    task: "The input started at |0⟩ or |1⟩ and received RY(π/3). Use one RY to restore both inputs to their respective starting points.",
    concept: {
      question: "Can we undo a tilt without knowing the original pole?",
      context:
        "Both starting states were tilted by π/3. Preparing a fixed state from a reading could never restore both starting points. What we know is the angle each state traveled.",
      idea: "Successive angles about the same axis add. A total angle of zero returns every starting point to itself. Travel the same distance in the opposite direction about the original axis to undo the preparation.",
      experiment:
        "Check which row is more likely for each input, then step through your gate. Both outcomes should become certain, 0 in the first case and 1 in the second.",
    },
    check: {
      question:
        "What is the probability of 1 in the first case after another positive π/3?",
      answer:
        "The total angle is 2π/3 and the half angle is π/3. The squared sine gives 3/4, greater than the initial 1/4.",
    },
    hints: [
      "Include the preparation when computing the total angle. Aim for zero.",
      "Change π/3 to −π/3 and keep the axis unchanged.",
    ],
    explanation: [
      "The two RY angles add to zero, so the whole process acts as the identity.",
      "This holds for any initial state. The second input returns exactly to |1⟩ as well.",
    ],
  },
  equation: String.raw`R_y(-\theta)R_y(\theta)=I`,
  starter: "qc.ry(pi / 3, 0)",
  solution: "qc.ry(-pi / 3, 0)",
  cases: [0, 1].map((b) =>
    state(
      1,
      [["ry", -Math.PI / 3, 0]],
      b,
      [["ry", Math.PI / 3, 0]],
      b ? "RY(π/3)|1⟩" : "RY(π/3)|0⟩",
    ),
  ),
} satisfies Problem;
