import { gateLesson, state, type Problem } from "../model.ts";

export default {
  id: "hold-state",
  chapter: "first-circuit",
  order: 20,
  ...gateLesson(["id", 0]),
  review: "first-gate",
  level: "简单",
  title: "ID 门 · 保持原态",
  tags: ["恒等变换"],
  goal: "用 ID 保持输入，区分保留原态与制备零态。",
  task: "在唯一的量子比特上施加一次 ID 门。输入 |1⟩ 时保留 |1⟩，输入 |0⟩ 时保留 |0⟩。",
  concept: {
    question: "电路里要留出一步，怎样完整保留输入？",
    context:
      "把一个位置原样传给下一步，最简单的做法是留空。现在想在电路图上明确标出这一步。填一个 X 会把输入翻过来，写成固定值又会丢掉原来的信息。",
    idea: "让每个输入都回到它自己，就得到恒等变换，记作 I。ID 门把这个变换明确写成电路中的一步。空电路也保留状态，本题还要求电路里确实有这一步。",
    experiment:
      "分别以 |0⟩ 和 |1⟩ 为输入，比较经过 ID 前后的测量概率。哪一种读数的概率为 100%？",
  },
  check: {
    question:
      "只要求把已知的 |0⟩ 原样交给下一步，能证明一个操作保留所有输入吗？",
    answer:
      "不能。只看 |0⟩ 无法知道它怎样处理 |1⟩，更不能证明每一种状态都保持原样。ID 的定义要求对所有输入都成立。",
  },
  hints: [
    "从 |1⟩ 开始看。如果用了 X，结果就会变成 |0⟩。",
    "给第 0 位加一次 `qc.id(0)`。电路中只需这一个门。",
  ],
  explanation: [
    "第一个输入保留 1 的确定结果，第二个输入保留 0 的确定结果。",
    "固定输出 |0⟩ 会丢失输入信息。恒等变换对每一种输入都保留原态。",
  ],
  en: {
    title: "ID gate · Identity",
    tags: ["Identity"],
    goal: "Keep the input intact, including a qubit prepared in |1⟩.",
    task: "Apply ID once to the only qubit. Keep |1⟩ when given |1⟩ and |0⟩ when given |0⟩.",
    concept: {
      question: "How can a circuit take a step and preserve every input?",
      context:
        "Leaving a wire empty passes its input to the next step. What if the diagram needs to show this step explicitly? An X would flip the input, and a fixed output would lose the original information.",
      idea: "Mapping every input to itself defines the identity, written I. The ID gate makes this operation an explicit step in a circuit. An empty circuit also preserves the state. This exercise checks for the step itself as well.",
      experiment:
        "For each input, |0⟩ and |1⟩, compare the measurement probabilities before and after ID. Which outcome has probability 100%?",
    },
    check: {
      question: "Does preserving |0⟩ prove an operation preserves every input?",
      answer:
        "No. Observing |0⟩ alone tells us nothing about what happens to |1⟩ or other states. Identity must preserve every input.",
    },
    hints: [
      "Start with |1⟩. An X gate would turn it into |0⟩.",
      "Apply `qc.id(0)` to qubit 0. This is the only gate the circuit needs.",
    ],
    explanation: [
      "The first input still gives 1 with certainty. The second still gives 0 with certainty.",
      "Always producing |0⟩ would discard input information. The identity preserves every possible input.",
    ],
  },
  equation: String.raw`I\ket{0}=\ket{0},\quad I\ket{1}=\ket{1}`,
  solution: "qc.id(0)",
  cases: [state(1, [], 1), state(1, [])],
} satisfies Problem;
