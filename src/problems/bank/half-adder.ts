import { transform, type Problem } from "../model.ts";

export default {
  id: "half-adder",
  explore: {
    inputs: ["|011⟩", "|001⟩", "|010⟩", "|111⟩"],
    options: [
      {
        label: ["先求和", "Sum first"],
        ops: [
          ["cx", 0, 1],
          ["ccx", 0, 1, 2],
        ],
      },
      {
        label: ["先进位", "Carry first"],
        ops: [
          ["ccx", 0, 1, 2],
          ["cx", 0, 1],
        ],
      },
    ],
    focus: [
      "当两个加数都是 1，先写和会改掉哪一个进位条件？再用 001 检查另一种错误。",
      "For two ones, which carry condition does writing the sum overwrite? Use 001 to find a second failure.",
    ],
  },
  chapter: "reversible",
  order: 50,
  review: "both-set",
  level: "中等",
  allowed: ["ccx", "cx"],
  budget: 2,
  title: "可逆半加器",
  tags: ["进位", "半加器"],
  goal: "用与和异或同时计算两位相加的进位与和。",
  task: "输入从低到高为 a、b、t。保留 a，把 b 改成和位 a ⊕ b，把进位 ab 异或到 t。允许 t 的初值是 1。",
  concept: {
    question: "做一位加法，应该先算和还是先进位？",
    context:
      "0 加 1 和 1 加 0 都写下 1。1 加 1 要写下二进制的 10，和位是 0，进位是 1。于是和位等于异或，进位等于与。两者都依赖原来的两个输入。",
    idea: "和位要写回 b，一旦覆盖它就失去了直接计算进位的条件。先趁 a、b 都在，用 CCX 把进位异或到 t，再用 CX 写入和位。保留的 a 使 b 可以恢复。",
    experiment:
      "用 |011⟩ 检验 1 加 1。正确结果是 |101⟩，中间位为 0，最高位为 1。再看 |111⟩，已有的最高位应被翻回 0。",
  },
  check: {
    question: "初始电路在 |011⟩ 上为什么会丢掉进位？",
    answer:
      "第一步把 b 改成 0。CCX 读到的是 1 和 0，已经看不到两个原始输入都是 1。",
  },
  hints: [
    "先计算不会覆盖 a、b 的那个结果。",
    "先通过 CCX 更新 t，再让 a 控制一次对 b 的翻转。",
  ],
  explanation: [
    "CCX 保留控制位，把第三位变成 t ⊕ ab。CX 随后把第二位改成 a ⊕ b。",
    "例如 |011⟩ 先到 |111⟩ 再到 |101⟩。和位是 0，进位是 1，原始的 a 也保留下来。",
  ],
  en: {
    title: "A reversible half adder",
    tags: ["Carry", "Half adder"],
    goal: "Compute the sum bit and carry of a binary addition with AND and XOR.",
    task: "From low to high the inputs are a, b and t. Keep a, replace b with the sum a ⊕ b and XOR the carry ab into t. The initial t may be 1.",
    concept: {
      question:
        "Which should a one-bit adder compute first, the sum or the carry?",
      context:
        "0 plus 1 and 1 plus 0 both give 1. Adding 1 and 1 gives binary 10, a sum bit of 0 and a carry of 1. The sum is XOR and the carry is AND. Both depend on the original inputs.",
      idea: "The sum will overwrite b, removing the original control needed for the carry. While a and b are intact, use CCX to XOR the carry into t. Then write the sum with CX. Keeping a lets us recover b.",
      experiment:
        "Check 1 plus 1 on |011⟩. The result should be |101⟩, with a zero sum and a one carry. On |111⟩ the old high bit should flip back to 0.",
    },
    check: {
      question: "Why does the starter lose the carry for |011⟩?",
      answer:
        "The first operation replaces b with 0. CCX sees 1 and 0 and can no longer detect that both inputs were 1.",
    },
    hints: [
      "Compute the result that can be stored without changing a or b first.",
      "Update t with CCX, then let a control a flip of b.",
    ],
    explanation: [
      "CCX preserves both controls and changes the third bit to t ⊕ ab. CX then updates the second bit to a ⊕ b.",
      "For example |011⟩ goes through |111⟩ to |101⟩. The sum is 0, the carry is 1 and the original a is retained.",
    ],
  },
  equation: String.raw`\ket{t\,b\,a}\longmapsto\ket{(t\oplus ab)\,(a\oplus b)\,a}`,
  starter: "qc.cx(0, 1)\nqc.ccx(0, 1, 2)",
  solution: "qc.ccx(0, 1, 2)\nqc.cx(0, 1)",
  cases: transform(3, [
    ["ccx", 0, 1, 2],
    ["cx", 0, 1],
  ]),
} satisfies Problem;
