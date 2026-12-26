import { transform, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Reverse a register with disjoint exchanges.",
    check: {
      question: "Which pairs must exchange in a five-qubit register?",
      answer:
        "Pair 0 with 4 and 1 with 3. Qubit 2 sits at the center and stays fixed.",
    },
    title: "Reverse a register",
    tags: ["SWAP", "Registers"],
    task: "Reverse the wires for n = 3, 4 and 5. Exchange $q_0$ with the highest wire, $q_1$ with the next highest, and so on.",
    concept: {
      question: "Starting at the ends, when should we stop swapping?",
      context:
        "Align the two ends of an n-qubit register. Position i from the right belongs equally far from the other end, at index n−1−i. Visiting every position would swap each pair twice.",
      idea: "Handle each pair only once. Work inward, placing two positions per step. Even lengths pair off completely. Odd lengths leave one central position that already points to itself.",
      experiment:
        "Try |0010⟩. Exchanging just the ends misses the inner 1. A full reversal gives |0100⟩. Then try |00100⟩, whose central 1 should stay put.",
    },
    hints: [
      "The mirror position of i is n − 1 − i.",
      "Use one SWAP per mirror pair. A center wire stays fixed.",
    ],
    explanation: [
      "Each SWAP places two wires in their final positions. There are as many pairs as wires in the lower half, excluding the center.",
      "Exchanging any pair twice restores its original order.",
    ],
  },
  id: "reverse",
  explore: {
    inputs: ["|0011⟩", "|0101⟩", "|1000⟩"],
    options: [
      { label: ["交换两端", "Outer swap"], ops: [["swap", 0, 3]] },
      {
        label: ["再换中间", "Swap middle too"],
        ops: [
          ["swap", 0, 3],
          ["swap", 1, 2],
        ],
      },
      {
        label: ["多换一次", "One more swap"],
        ops: [
          ["swap", 0, 3],
          ["swap", 1, 2],
          ["swap", 2, 1],
        ],
      },
    ],
    focus: [
      "从两端向中间交换。两根指针越过彼此后再交换一次，会撤销哪一步？",
      "Swap from the outside in. Once the two indices cross, which earlier operation does the next swap undo?",
    ],
  },
  chapter: "reversible",
  order: 20,
  goal: "用互不重叠的交换完成寄存器反转。",
  check: {
    question: "五个量子比特需要交换哪几对？",
    answer: "0 与 4，1 与 3。第 2 位正好在中间，保持原位。",
  },
  review: "move-mark",
  starter: "qc.swap(0, n - 1)",
  title: "寄存器位序反转",
  level: "中等",
  tags: ["SWAP", "寄存器"],
  allowed: ["swap"],
  budget: 2,
  task: "反转 n 位寄存器的顺序。对 n = 3、4、5，把 $q_0$ 与最高位交换，$q_1$ 与次高位交换，依次类推。",
  concept: {
    question: "从头尾开始交换，什么时候应该停？",
    context:
      "把长度为 n 的寄存器两端对齐，右起第 i 位要去的地方，是从另一端数同样远的第 n−1−i 位。若把每个位置都走一遍，同一对会交换两次。",
    idea: "每对只处理一次。从最外侧向内收，每一步就确定两个位置。偶数位最终全部配对，奇数位只剩一个正中位置，它的目标就是自己。",
    experiment:
      "试 |0010⟩，只换两端不会移动中间的 1。完整反转应得到 |0100⟩。再试 |00100⟩，中间的 1 应留在原地。",
  },
  hints: [
    "位置 i 关于中点的镜像是 n − 1 − i。",
    "每对镜像位置只交换一次。奇数长度的中间位无须操作。",
  ],
  explanation: [
    "每次 SWAP 把一对位置放到最终位置。配对数等于去掉可能存在的中间位后总位数的一半。",
    "如果同一对位置交换两次，就会恢复原来的顺序。",
  ],
  equation: String.raw`\ket{q_{n-1}\ldots q_0}\mapsto\ket{q_0\ldots q_{n-1}}`,
  solution: "for i in range(n // 2):\n    qc.swap(i, n - 1 - i)",
  cases: [3, 4, 5].flatMap((n) =>
    transform(
      n,
      n === 3
        ? [["swap", 0, 2]]
        : [
            ["swap", 0, n - 1],
            ["swap", 1, n - 2],
          ],
    ),
  ),
} satisfies Problem;
