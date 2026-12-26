import { state, type Problem } from "../model.ts";

export default {
  id: "move-mark",
  explore: {
    inputs: ["|001⟩", "|010⟩", "|100⟩", "|011⟩", "|101⟩", "|110⟩"],
    options: [
      { label: ["右两位交换", "Swap right"], ops: [["swap", 0, 1]] },
      {
        label: ["接着交换左两位", "Then swap left"],
        ops: [
          ["swap", 0, 1],
          ["swap", 1, 2],
        ],
      },
      {
        label: ["顺序相反", "Reverse order"],
        ops: [
          ["swap", 1, 2],
          ["swap", 0, 1],
        ],
      },
    ],
    focus: [
      "追踪 001 里唯一的 1。再换成 010，看它原来占的位置最后装的是哪一位。",
      "Follow the single 1 in 001. Try 010 too. Which bit ends up in the middle?",
    ],
  },
  chapter: "registers",
  order: 60,
  review: "mirror-ends",
  level: "简单",
  allowed: ["swap"],
  budget: 2,
  connections: [
    ["swap", 0, 1],
    ["swap", 1, 0],
    ["swap", 1, 2],
    ["swap", 2, 1],
  ],
  title: "让三位循环移位",
  tags: ["门序", "置换"],
  goal: "跟踪两次交换怎样移动每一个输入位。",
  task: "把最右位移到最左端，其余两位各向右移一格。只能交换相邻位置。",
  concept: {
    question: "只能交换相邻位置，怎样把最右位送到最左端？",
    context:
      "相隔两格的状态无法一步交换。先给左、中、右三个位置的内容分别起名 a、b、c。目标是把 c 送到左端，同时保留 a、b 的先后关系。",
    idea: "每次相邻交换只能让 c 前进一格。先让它经过 b，再经过 a。第二个 SWAP 接收的是第一个 SWAP 刚送到中间的状态，所以门序决定了移动方向。",
    experiment:
      "在 |001⟩ 上逐步追踪 1，应该依次经过中间和左端。再用 |011⟩ 确认原来中间的 1 也移到了右边。",
  },
  check: {
    question: "先交换 1 和 2，再交换 0 和 1，|001⟩ 最终会变成什么？",
    answer: "|010⟩。第一步没有动到这个 1，第二步只把它送到了中间。",
  },
  hints: [
    "跟踪 |001⟩ 中唯一的 1。先让它经过中间，再把它送到左端。",
    "第一个 SWAP 用位置 0、1，第二个用 1、2。还要用 |100⟩ 检查剩余位的去向。",
  ],
  explanation: [
    "从 |abc⟩ 开始，先换右边两位得到 |acb⟩，再换左边两位得到 |cab⟩。",
    "这个电路同时确定三个位置的去向，所以即使输入里有多个 1，循环移位也成立。",
  ],
  en: {
    title: "Cycle three wires",
    tags: ["Gate order", "Permutation"],
    goal: "Track where each input goes after two exchanges.",
    task: "Move the rightmost bit to the left end. Shift the other two one place to the right. Only adjacent swaps are available.",
    concept: {
      question:
        "How can a state cross two positions using only neighboring swaps?",
      context:
        "One local swap cannot reach across two gaps. Name the contents of the three positions a, b and c from left to right. We want c at the left while keeping a and b in order.",
      idea: "Each adjacent swap can advance c one place. Move it past b, then past a. The second SWAP acts on what the first just put in the middle, so their order sets the direction.",
      experiment:
        "Follow the 1 in |001⟩ through the middle to the left. On |011⟩, check that the original middle 1 also reaches the right.",
    },
    check: {
      question: "Swap 1 with 2 first, then 0 with 1. Where does |001⟩ end up?",
      answer:
        "At |010⟩. The first exchange leaves the 1 in place. The second only moves it to the middle.",
    },
    hints: [
      "Track the single 1 in |001⟩. It needs to pass through the middle before reaching the left end.",
      "Use wires 0 and 1 first, then 1 and 2. Check the remaining positions with |100⟩.",
    ],
    explanation: [
      "From |abc⟩, exchanging the right pair gives |acb⟩. Exchanging the left pair then gives |cab⟩.",
      "The circuit determines the destination of every wire, so the same cyclic shift works with multiple ones.",
    ],
  },
  equation: String.raw`\ket{abc}\longmapsto\ket{cab}`,
  starter: "qc.swap(0, 1)",
  solution: "qc.swap(0, 1)\nqc.swap(1, 2)",
  cases: [1, 2, 4, 3, 5, 6].map((basis) =>
    state(
      3,
      [
        ["swap", 0, 1],
        ["swap", 1, 2],
      ],
      basis,
    ),
  ),
} satisfies Problem;
