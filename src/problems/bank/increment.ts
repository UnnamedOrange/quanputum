import { transform, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Keep the original low bits available while processing two carry levels.",
    check: {
      question: "For |011⟩, when must the highest bit flip?",
      answer:
        "Before either low bit is overwritten. Both low bits are initially 1, satisfying the carry condition.",
    },
    title: "Increment modulo eight",
    tags: ["Toffoli", "Carry"],
    task: String.raw`Map $\ket{x}$ to $\ket{(x+1)\bmod 8}$ on three wires. $q_0$ is least significant. No ancillary wires are available.`,
    concept: {
      question: "How can three bits increment without space for a carry?",
      context:
        "Compare 000 to 001, 001 to 010 and 011 to 100. The low bit always flips. The middle flips only if the original low bit is 1. The high bit flips only if both original low bits are 1.",
      idea: "Each carry condition is already encoded in the original lower bits. Changing the low bit first would corrupt the conditions above it. Handle the most restrictive high bit first, work downward and flip the low bit last.",
      experiment:
        "Check that |011⟩ carries into |100⟩. Then try |111⟩. Three bits hold 0 through 7, so adding one must wrap back to |000⟩.",
    },
    hints: [
      "Process high bits first to preserve the carry conditions.",
      "Use CCX for the two-bit carry and CX for the one-bit carry.",
    ],
    explanation: [
      String.raw`Update $q_2\gets q_2\oplus(q_0 q_1)$, then $q_1\gets q_1\oplus q_0$, then flip $q_0$.`,
      "For example, 011 → 111 → 101 → 100. Input 111 wraps to 000.",
    ],
  },
  id: "increment",
  explore: {
    inputs: ["|011⟩", "|111⟩", "|001⟩", "|100⟩"],
    options: [
      {
        label: ["从低到高", "Low to high"],
        ops: [
          ["x", 0],
          ["cx", 0, 1],
          ["ccx", 0, 1, 2],
        ],
      },
      {
        label: ["从高到低", "High to low"],
        ops: [
          ["ccx", 0, 1, 2],
          ["cx", 0, 1],
          ["x", 0],
        ],
      },
    ],
    focus: [
      "用 011 测试连续进位。只交换执行顺序，哪次判断用到的是修改之前的低位？",
      "Use 011 to test a chain of carries. Change only the order. Which sequence tests the original lower bits?",
    ],
  },
  chapter: "reversible",
  order: 60,
  goal: "保留原始低位信息，依次处理两级进位。",
  check: {
    question: "输入 |011⟩ 时，最高位的翻转必须发生在什么时候？",
    answer: "必须在任何低位被改写前。此时两个低位同时为 1，进位条件成立。",
  },
  review: "half-adder",
  starter: "qc.x(0)\nqc.cx(0, 1)\nqc.ccx(0, 1, 2)",
  title: "三位模加一",
  level: "困难",
  tags: ["Toffoli", "进位"],
  allowed: ["x", "cx", "ccx"],
  budget: 3,
  task: String.raw`在三比特寄存器上实现 $\ket{x}\mapsto\ket{(x+1)\bmod 8}$。$q_0$ 是最低位。不得使用辅助比特。`,
  concept: {
    question: "没有地方存进位，怎样在三位寄存器里加一？",
    context:
      "对比 000 到 001、001 到 010、011 到 100。最低位总翻转，中间位只在原最低位为 1 时翻转，最高位只在原低两位都是 1 时翻转。",
    idea: "每一位的进位条件都能从原来的低位读出。若先改最低位，高位就会看到错误的条件。先处理条件最多的高位，逐位向下，最后才翻最低位。",
    experiment:
      "先看 |011⟩ 是否跨过进位变成 |100⟩。再输入 |111⟩。三位只能表示 0 到 7，所以加一应绕回 |000⟩。",
  },
  hints: [
    "要使用原始低位来判断进位，先更新最高位。",
    "用 CCX 判断两个低位是否同时为 1，再用 CX 判断最低位。",
  ],
  explanation: [
    String.raw`先做 $q_2\gets q_2\oplus(q_0 q_1)$，再做 $q_1\gets q_1\oplus q_0$，最后翻转 $q_0$。`,
    "例如 011 → 111 → 101 → 100。对 111，三步恰好得到 000，自动完成模 8 回绕。",
  ],
  equation: String.raw`U\ket{x}=\ket{(x+1)\bmod 8}`,
  solution: "qc.ccx(0, 1, 2)\nqc.cx(0, 1)\nqc.x(0)",
  cases: transform(3, [
    ["ccx", 1, 0, 2],
    ["cx", 0, 1],
    ["x", 0],
  ]),
} satisfies Problem;
