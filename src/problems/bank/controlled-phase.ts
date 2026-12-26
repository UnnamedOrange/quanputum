import { transform, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Decompose a conditional phase into three local phases and two XOR operations.",
    check: {
      question:
        "If we reverse the signs of all three phase angles, which row is marked?",
      answer:
        "Still only 11. The phases for 01 and 10 still cancel. Row 11 now gains −90°, multiplying its amplitude by −i.",
    },
    title: "Decompose controlled phase",
    tags: ["CP", "Decomposition"],
    task: String.raw`Implement $\operatorname{CP}(\pi/2)$. Multiply only the $\ket{11}$ amplitude by i. Leave all other phases unchanged.`,
    concept: {
      question: "How can one-qubit phase gates and CX turn only 11?",
      context:
        "Add 45° to each qubit. Row 11 gets the desired 90° and 00 stays unchanged. The problem is 01 and 10. Both receive an extra 45°, and they are exactly the rows where the digits differ.",
      idea: "Use XOR to identify the excess. One CX temporarily stores the XOR on its target. Subtract 45° on that wire and apply the same CX to restore its original value. The phase correction remains after the labels return.",
      experiment:
        "Look for amplitudes 0.5, 0.5, 0.5 and 0.5i on |++⟩. Then step through |01⟩ to check that the temporarily changed digit is restored.",
    },
    hints: [
      String.raw`For bits a and b, $2ab=a+b-(a\oplus b)$.`,
      String.raw`Add $\pi/4$ to each wire, compute XOR, subtract $\pi/4$ and uncompute.`,
    ],
    explanation: [
      String.raw`Between the CX gates the target holds $a\oplus b$. The accumulated phase is $\pi(a+b-(a\oplus b))/4$.`,
      "The factor in parentheses is 2 only when both bits are 1. The second CX restores the original labels.",
    ],
  },
  id: "controlled-phase",
  explore: {
    inputs: ["|++⟩", "|01⟩", "|10⟩", "|11⟩"],
    options: [
      {
        label: ["两位各加 45°", "45° on both"],
        ops: [
          ["p", Math.PI / 4, 0],
          ["p", Math.PI / 4, 1],
        ],
      },
      {
        label: ["扣除异或项", "Subtract XOR"],
        ops: [
          ["p", Math.PI / 4, 0],
          ["p", Math.PI / 4, 1],
          ["cx", 0, 1],
          ["p", -Math.PI / 4, 1],
          ["cx", 0, 1],
        ],
      },
    ],
    focus: [
      "比较 01、10 和 11 的相位。只给两个数字不同的行扣除 45°，最后还剩哪一行带相位？",
      "Compare the phases on 01, 10 and 11. Subtract 45° on the rows whose bits differ. Which phase remains?",
    ],
  },
  chapter: "controlled-angles",
  order: 80,
  goal: "把条件相位分解成三个单比特相位和两次异或。",
  check: {
    question:
      "如果把两个正的 45° 和一个负的 45° 全部换成相反数，会标记哪一行？",
    answer:
      "仍然只有 11。01 与 10 的相位依然抵消，11 得到 −90°，因此它的振幅乘 −i。",
  },
  review: "distinguish-phase",
  starter: "qc.p(pi / 4, 0)\nqc.p(pi / 4, 1)",
  title: "分解受控相位门",
  level: "困难",
  tags: ["CP", "门分解"],
  allowed: ["p", "cx"],
  budget: 5,
  task: String.raw`实现 $\operatorname{CP}(\pi/2)$。仅 $\ket{11}$ 的振幅乘以 i，其余三个基态的相位不变。`,
  concept: {
    question: "只有单比特相位门和 CX，怎样只转动 11？",
    context:
      "给两位各加 45°，11 会得到所需的 90°，00 也不会变。问题出在 01 和 10，它们多得了 45°。这两行恰好是两个数字不同的情形。",
    idea: "用异或找出多转的两行。一个 CX 可以把异或暂存在目标位上。在这一位减去 45°，再用同一个 CX 恢复原值。相位校正会留下，行号则回到原处。",
    experiment:
      "先看 |++⟩ 的四个振幅是否为 0.5、0.5、0.5、0.5i，再用 |01⟩ 逐步检查临时改变的位置已还原。",
  },
  hints: [
    String.raw`对 $a,b\in\{0,1\}$，$2ab=a+b-(a\oplus b)$。`,
    String.raw`先给两位各加 $\pi/4$，再计算异或、减去 $\pi/4$，最后恢复原位。`,
  ],
  explanation: [
    String.raw`两次 CX 之间目标位存储 $a\oplus b$，所以累计相位为 $\pi(a+b-(a\oplus b))/4$。`,
    "当且仅当两位都为 1 时，括号内的值是 2。第二次 CX 还原基态标签。",
  ],
  equation: String.raw`\operatorname{CP}(\pi/2)=\operatorname{diag}(1,1,1,i)`,
  solution:
    "qc.p(pi / 4, 0)\nqc.p(pi / 4, 1)\nqc.cx(0, 1)\nqc.p(-pi / 4, 1)\nqc.cx(0, 1)",
  cases: transform(2, [["cp", Math.PI / 2, 0, 1]]),
} satisfies Problem;
