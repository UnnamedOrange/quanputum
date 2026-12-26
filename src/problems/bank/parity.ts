import { transform, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Accumulate parity with several CX gates sharing one target.",
    check: {
      question:
        "What happens if we run the parity circuit twice on a basis state?",
      answer:
        "The low bits stay fixed, so both passes compute the same parity. XORing that value into the high bit twice restores it and therefore the entire input.",
    },
    title: "Reversible parity",
    tags: ["CNOT", "Reversible logic"],
    task: "For n = 3 and 4, XOR all lower bits into the highest bit. Preserve the lower bits. The initial target can be 1.",
    concept: {
      question:
        "How can we record odd or even parity and recover the old high bit?",
      context:
        "Overwriting the high bit with parity would merge two inputs that agree on the low bits but differ at the top. Flipping the old high bit on odd parity keeps those inputs distinguishable.",
      idea: "Let every 1 trigger one flip of the high bit. Pairs of flips cancel, leaving only the oddness or evenness of the count. The large ⊕ in the formula means taking XOR across all low bits.",
      experiment:
        "Check that |1001⟩ flips its high bit to 0 while the two low ones in |1011⟩ cancel. Include the control immediately below the high bit at both register sizes.",
    },
    hints: [
      "Each input contributes one XOR.",
      "Use each low bit as control and n − 1 as the common target.",
    ],
    explanation: [
      "Each CX updates only the highest bit. Since the controls are unchanged these gates commute.",
      "An initial target of 1 produces the complement of the low-bit parity. Such cases are included.",
    ],
  },
  id: "parity",
  explore: {
    inputs: ["|0111⟩", "|0110⟩", "|1111⟩", "|1000⟩"],
    options: [
      { label: "q₀", ops: [["cx", 0, 3]] },
      {
        label: "q₀, q₁",
        ops: [
          ["cx", 0, 3],
          ["cx", 1, 3],
        ],
      },
      {
        label: "q₀, q₁, q₂",
        ops: [
          ["cx", 0, 3],
          ["cx", 1, 3],
          ["cx", 2, 3],
        ],
      },
    ],
    focus: [
      "依次让低位控制最高位。比较 0111 与 1111，原有的最高位是被覆盖，还是按奇偶性翻转？",
      "Each low bit controls the top bit in turn. Compare 0111 with 1111. Does parity overwrite the old top bit or toggle it?",
    ],
  },
  chapter: "reversible",
  order: 30,
  goal: "用若干个共享目标的 CX 计算寄存器的奇偶性。",
  check: {
    question: "对任意基态连续做两次相同的奇偶校验电路，会得到什么？",
    answer:
      "低位从未改变，两次算出的奇偶值相同。最高位异或这个值两次会回到原值，所以整个输入恢复。",
  },
  review: "xor",
  starter: "qc.cx(0, n - 1)\nqc.cx(1, n - 1)",
  title: "可逆奇偶校验",
  level: "中等",
  tags: ["CNOT", "可逆逻辑"],
  allowed: ["cx"],
  budget: 3,
  task: "对 n = 3、4，把 $q_0$ 至 $q_{n-2}$ 的异或结果累加到最高位。保留所有低位，最高位的初值不一定为 0。",
  concept: {
    question: "怎样记录 1 的个数是奇是偶，还能恢复原来的最高位？",
    context:
      "若直接把最高位写成奇偶值，同一组低位配上不同的最高位会变成同一输出，无法倒推。改为在奇数时翻转原来的最高位，两个输入就仍然可区分。",
    idea: "每遇到一个 1，就用它控制最高位翻转一次。成对的翻转会抵消，最后只取决于 1 的个数是奇数还是偶数。公式里的大 ⊕ 表示把所有低位依次做异或。",
    experiment:
      "用 |1001⟩ 检查最高位会从 1 翻成 0，再用 |1011⟩ 检查两个 1 的作用相互抵消。三位和四位都要包括紧邻最高位的控制位。",
  },
  hints: ["每个输入位都贡献一次异或。", "让各个低位依次控制同一目标 n − 1。"],
  explanation: [
    "每个 CX 把一个低位异或到最高位。不同的控制位不变，因此这些 CX 可以交换顺序。",
    "当最高位本来为 1 时，输出是低位奇偶性的反值。测试包含这种输入。",
  ],
  equation: String.raw`t'=t\oplus\bigoplus_{j=0}^{n-2}q_j`,
  solution: "for i in range(n - 1):\n    qc.cx(i, n - 1)",
  cases: [3, 4].flatMap((n) =>
    transform(
      n,
      Array.from(
        { length: n - 1 },
        (_, i) => ["cx", n - 2 - i, n - 1] as const,
      ),
    ),
  ),
} satisfies Problem;
