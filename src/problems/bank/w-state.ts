import { state, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Reserve one third of the probability, then split the remainder while keeping one excitation per term.",
    check: {
      question:
        "Would two successive half splits give three equally likely outcomes?",
      answer:
        "No. The first takes 1/2 and the remaining half splits into 1/4 and 1/4. Three equal shares require leaving 2/3 after the first split.",
    },
    title: "Single-excitation W state",
    tags: ["W state", "Controlled rotations"],
    task: String.raw`Map $\ket{000}$ to $(\ket{001}+\ket{010}+\ket{100})/\sqrt{3}$ with equal phases.`,
    concept: {
      question: "How can a single 1 be equally likely in three positions?",
      context:
        "A single 1 is one excitation. Independent H gates on all three wires would allow multiple ones or no ones at all. We need to distribute amplitudes while moving that one excitation among three positions.",
      idea: "Start with the 1 on the right. A controlled rotation assigns 1/3 of the probability to the left. Use CX to clear the old 1 on the term that moved. Split the remaining 2/3 between middle and right, again keeping just one 1 in each final term.",
      experiment:
        "After the first pair of controlled gates, check for 1/3 on 100 and 2/3 on 001. At the end only 001, 010 and 100 should remain, with equal positive amplitudes.",
    },
    hints: [
      String.raw`Excite $q_0$ with X. Rotate $q_2$ by $2\arcsin(1/\sqrt{3})$ controlled by $q_0$.`,
      String.raw`Use $q_2$ to clear the original excitation in this branch. Repeat on $q_0$ and $q_1$ with angle $\pi/2$.`,
    ],
    explanation: [
      String.raw`X places a 1 on qubit 0. Qubit 2 needs probability 1/3, so its amplitude must be $1/\sqrt3$. Solve $\sin(\theta/2)=1/\sqrt3$ by taking the inverse sine to find the half-angle and doubling it.`,
      String.raw`The first CRY gives $\sqrt{2/3}\ket{001}+\sqrt{1/3}\ket{101}$. The latter term temporarily contains two ones. CX(2,0) changes 101 to 100.`,
      "Only 001 now has a rightmost 1. A second CRY at π/2 splits that term into 001 and 011. Finally CX(1,0) moves 011 to 010. All three positions have probability 1/3.",
    ],
  },
  id: "w-state",
  explore: {
    inputs: ["|000⟩"],
    options: [
      { label: ["放入一个 1", "Place one 1"], ops: [["x", 0]] },
      {
        label: ["分出三分之一", "Split off ⅓"],
        ops: [
          ["x", 0],
          ["cry", 2 * Math.asin(1 / Math.sqrt(3)), 0, 2],
          ["cx", 2, 0],
        ],
      },
      {
        label: ["平分余量", "Halve the rest"],
        ops: [
          ["x", 0],
          ["cry", 2 * Math.asin(1 / Math.sqrt(3)), 0, 2],
          ["cx", 2, 0],
          ["cry", Math.PI / 2, 0, 1],
          ["cx", 1, 0],
        ],
      },
    ],
    focus: [
      "先找出概率为三分之一的分支，再看剩下的三分之二去了哪里。三个结果里各有几个 1？",
      "Locate the first one-third branch and follow the remaining two thirds. How many ones does each outcome contain?",
    ],
  },
  chapter: "protocols",
  order: 60,
  goal: "先划出三分之一的概率，再平分剩余部分，保持每项恰有一个 1。",
  check: {
    question:
      "如果每次都把当前剩余的一半分出去，连续两次会得到三个等概率结果吗？",
    answer:
      "不会。第一次拿走 1/2，剩下的 1/2 再平分得到 1/4 和 1/4。第一步就要为最后的三等分预留 2/3。",
  },
  review: "split-branch",
  starter: "qc.x(0)",
  title: "单激发 W 态",
  level: "困难",
  tags: ["W 态", "受控旋转"],
  allowed: ["x", "ry", "cry", "cx"],
  budget: 5,
  task: String.raw`将 $\ket{000}$ 变为 $(\ket{001}+\ket{010}+\ket{100})/\sqrt{3}$。三个分支等幅同相。`,
  concept: {
    question: "只有一个 1，怎样让它等可能地出现在三个位置？",
    context:
      "把一个 1 称作一次激发。若给三位各加 H，会产生多个 1，甚至没有 1。目标只有三个位置可选，只能在移动这个激发的同时分配振幅。",
    idea: "先把 1 放在最右位。用受控旋转给最左位分去 1/3 的概率，分走的那一项用 CX 清掉原位的 1。剩下 2/3 再平分给中间和右边，每次都让搬走的那一项只保留一个 1。",
    experiment:
      "第一对受控门之后检查 100 占 1/3，001 占 2/3。最后应只剩 001、010、100 三行，振幅相同且为正。",
  },
  hints: [
    String.raw`先用 X 在 $q_0$ 制备一个激发。用 $q_0$ 控制 $q_2$ 旋转 $2\arcsin(1/\sqrt{3})$。`,
    String.raw`让 $q_2$ 控制 X 清除分走的激发。对剩余的 $q_0$ 和 $q_1$ 重复这个过程，旋转角换成 $\pi/2$。`,
  ],
  explanation: [
    String.raw`X 在第 0 位放入一个 1。若第 2 位要占 1/3 的概率，它的振幅应是 $1/\sqrt3$。解 $\sin(\theta/2)=1/\sqrt3$，用反正弦求出半角，再乘 2。`,
    String.raw`第一次 CRY 得到 $\sqrt{2/3}\ket{001}+\sqrt{1/3}\ket{101}$。暂时出现两个 1，用 CX(2,0) 把 101 变为 100。`,
    "现在只有 001 的最右位为 1。第二次 CRY 用 π/2 平分这一项，得到 001 和 011。最后 CX(1,0) 把 011 移到 010，三个位置的概率都是 1/3。",
  ],
  equation: String.raw`\ket{W}=\frac{\ket{001}+\ket{010}+\ket{100}}{\sqrt{3}}`,
  solution:
    "from math import asin, sqrt\nqc.x(0)\nqc.cry(2 * asin(1 / sqrt(3)), 0, 2)\nqc.cx(2, 0)\nqc.cry(pi / 2, 0, 1)\nqc.cx(1, 0)",
  cases: [
    state(3, [
      ["ry", 2 * Math.asin(1 / Math.sqrt(3)), 0],
      ["x", 0],
      ["cry", Math.PI / 2, 0, 1],
      ["cx", 1, 0],
      ["x", 2],
      ["cx", 0, 2],
      ["cx", 1, 2],
    ]),
  ],
} satisfies Problem;
