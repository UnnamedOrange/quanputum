import { state, type Problem } from "../model.ts";

export default {
  id: "search-two",
  explore: {
    inputs: ["O(00)|++⟩", "O(01)|++⟩", "O(10)|++⟩", "O(11)|++⟩"],
    options: [
      {
        label: ["两位做 H", "H on both"],
        ops: [
          ["h", 0],
          ["h", 1],
        ],
      },
      {
        label: ["扩散", "Diffuse"],
        ops: [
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
      "固定同一个操作，逐个换掉标记的位置。检查最终读数是否总跟着负号走。",
      "Keep the circuit fixed and move the mark through all four positions. Does the final reading always follow the minus sign?",
    ],
  },
  chapter: "algorithms",
  order: 30,
  review: "diffusion",
  level: "中等",
  allowed: ["h", "x", "cz"],
  budget: 9,
  title: "找出被标记的状态",
  tags: ["Grover", "振幅放大"],
  goal: "用一次均值反演把一个相位标记变成确定的测量结果。",
  task: "输入已是均匀叠加态经一次标记后的状态。四个振幅中只有一个为 −1/2，其余为 1/2。设计同一个电路，使测量一定得到被标记的两位编号。",
  concept: {
    question: "不知道负号在哪一行，能一次把它找出来吗？",
    context:
      "题目已经给四个候选中的一个做了相位标记。直接测量只会看到四个 25%。无论负号落在哪一行，四个振幅的平均值都是 (−0.5 + 0.5 + 0.5 + 0.5) ÷ 4 = 0.25。",
    idea: "均值反演对每行做相同的计算。被标记的一项离均值最远，反演后大小变成 1，其余三项恰好相消。这是四个候选、一个目标时的一轮 Grover 搜索，标记这一步已经由题目完成。",
    experiment:
      "用同一条电路分别处理四种输入。每个输入都应产生一种确定的读数，恰好对应初态中振幅带负号的基态。",
  },
  check: {
    question: "若只测输入态，猜中标记的概率是多少？",
    answer: "1/4。负号没有改变概率，直接测量无法读取它。",
  },
  hints: [
    "需要的是关于平均振幅的反射。不要重新制备均匀态或重复标记。",
    "在全零态相位标记的前后，各给两位施加一层 H。",
  ],
  explanation: [
    "均值反演把被标记的 −1/2 变成 1，其余的 1/2 全部变成 0。这个计算与负号出现在哪个位置无关。",
    "参考电路实现的是带整体负号的反射，输出标记态的振幅为 −1，测量命中率仍为 100%。",
  ],
  en: {
    title: "Find the marked state",
    tags: ["Grover", "Amplitude amplification"],
    goal: "Turn a phase mark into a definite outcome with one diffusion step.",
    task: "The uniform input has already been marked. One amplitude is −1/2 and the other three are 1/2. Build a single circuit that always yields the two-bit label of the marked state.",
    concept: {
      question:
        "Can we find the marked row in one shot without knowing its position?",
      context:
        "One of four candidates already carries a phase mark. Direct measurement gives four probabilities of 25%. Wherever the minus sign sits, the mean amplitude is (−0.5 + 0.5 + 0.5 + 0.5) ÷ 4 = 0.25.",
      idea: "Inversion about the mean performs the same calculation on every row. The marked term lies farthest from the mean. Reflection gives it magnitude 1 while all other terms cancel. This is one Grover iteration for a single target among four candidates, with the marking step supplied.",
      experiment:
        "Apply the same circuit to all four inputs. Each should produce a single certain reading matching the basis state whose initial amplitude had a minus sign.",
    },
    check: {
      question:
        "What is the chance of finding the mark by measuring the input directly?",
      answer:
        "One quarter. The minus sign does not change the probability, so direct measurement cannot read it.",
    },
    hints: [
      "Reflect about the mean amplitude. The uniform preparation and marking steps are already complete.",
      "Surround the all-zero phase mark with one layer of H on both wires on each side.",
    ],
    explanation: [
      "Reflection about the mean sends the marked −1/2 to 1 and each unmarked 1/2 to 0. The calculation is independent of the position of the minus sign.",
      "The reference implements the reflection with a global minus sign. The marked amplitude is −1, still giving a 100% hit rate.",
    ],
  },
  equation: String.raw`\bar a=\frac14,\quad a'_x=2\bar a-a_x`,
  starter: "qc.h([0, 1])",
  solution:
    "qc.h([0, 1])\nqc.x([0, 1])\nqc.cz(0, 1)\nqc.x([0, 1])\nqc.h([0, 1])",
  cases: [0, 1, 2, 3].map((marked) => {
    const flip = [0, 1]
      .filter((q) => !(marked & (1 << q)))
      .map((q) => ["x", q] as const);
    const oracle = [...flip, ["cz", 0, 1], ...flip] as const;
    const uniform = [
      ["h", 0],
      ["h", 1],
    ] as const;
    const answer = [0, 1]
      .filter((q) => marked & (1 << q))
      .map((q) => ["x", q] as const);
    return state(
      2,
      [...oracle, ...uniform, ...answer],
      0,
      [...uniform, ...oracle],
      "O(" + marked.toString(2).padStart(2, "0") + ")|++⟩",
    );
  }),
} satisfies Problem;
