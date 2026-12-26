import { transform, type Problem } from "../model.ts";

export default {
  en: {
    goal: "Keep the angle fixed and change the rotation axis from Z to X.",
    check: {
      question: "Can a single H after RZ pass the |0⟩ input?",
      answer:
        "No. RZ contributes only a global phase on this input. H then gives equal probabilities while the target assigns probability 1/4 to outcome 1.",
    },
    title: "Synthesize RX",
    tags: ["Conjugation", "RX"],
    task: String.raw`Implement $R_x(\pi/3)$ on all inputs using H and RZ.`,
    concept: {
      question: "How can a rotation about Z become a rotation about X?",
      context:
        "RZ on |0⟩ changes only phase and cannot produce a |1⟩ component. Earlier, HZH = X turned a sign change into a flip. Does the same basis change work for an adjustable angle?",
      idea: String.raw`Write $R_z(\theta)$ as $\cos(\theta/2)I-i\sin(\theta/2)Z$. Place H on each side. The identity term stays I and the Z term becomes X. Both coefficients stay the same, preserving the rotation angle.`,
      experiment:
        "On |0⟩ look for a |1⟩ amplitude of −0.5i. Then check that |+⟩ keeps equal amplitudes, as a rotation about X must preserve this direction.",
    },
    hints: [
      "The change of axis follows from $HZH=X$.",
      "Conjugate the entire RZ rotation by H. Keep the angle unchanged.",
    ],
    explanation: [
      String.raw`RZ multiplies the two basis states by $e^{-i\theta/2}$ and $e^{i\theta/2}$. Their real parts are both $\cos(\theta/2)$ and their imaginary parts are opposite, with magnitude $\sin(\theta/2)$ at this angle.`,
      String.raw`I keeps both signs and Z reverses the second. This gives the common real part from $\cos(\theta/2)I$ and the opposing imaginary parts from $-i\sin(\theta/2)Z$.`,
      String.raw`Write $R_z(\theta)$ as $\cos(\theta/2)I-i\sin(\theta/2)Z$. Under H conjugation I is unchanged and Z becomes X.`,
      String.raw`Therefore $H R_z(\pi/3) H$ equals $R_x(\pi/3)$. Omitting the final H leaves the output in the wrong basis.`,
    ],
  },
  id: "axis",
  explore: {
    inputs: ["|0⟩", "|1⟩", "|+⟩"],
    options: [
      { label: "RZ(60°)", ops: [["rz", Math.PI / 3, 0]] },
      {
        label: "H → RZ",
        ops: [
          ["h", 0],
          ["rz", Math.PI / 3, 0],
        ],
      },
      {
        label: "H → RZ → H",
        ops: [
          ["h", 0],
          ["rz", Math.PI / 3, 0],
          ["h", 0],
        ],
      },
    ],
    focus: [
      "比较北极与正 X 方向的输入。前后各放一个 H，哪根轴上的箭头保持不动？",
      "Compare north and positive X as inputs. With H on each side, which axis stays fixed?",
    ],
  },
  chapter: "angles",
  order: 50,
  goal: "保持角度不变，把 Z 轴旋转改成 X 轴旋转。",
  check: {
    question: "如果只在 RZ 之后加 H，输入 |0⟩ 时能通过吗？",
    answer:
      "不能。RZ 在这个输入上只引入整体相位，之后 H 给出两个等概率结果。目标测得 1 的概率为 1/4。",
  },
  review: "interference",
  starter: "qc.rz(pi / 3, 0)",
  title: "用基变换合成 RX",
  level: "中等",
  tags: ["共轭变换", "RX"],
  allowed: ["h", "rz"],
  budget: 3,
  task: String.raw`构造 $R_x(\pi/3)$，对任意输入成立。可用 H 和 RZ，不可直接调用 RX。`,
  concept: {
    question: "只能绕 Z 轴转，怎样做出绕 X 轴的旋转？",
    context:
      "直接对 |0⟩ 做 RZ 只会改变相位，无法产生 |1⟩。之前用 HZH = X 把一次变号改成了翻转。转角可以改变时，同样的换基方法还管用吗？",
    idea: String.raw`把 $R_z(\theta)$ 写成 $\cos(\theta/2)I-i\sin(\theta/2)Z$。两边各放一个 H，恒等项仍是 I，Z 项变成 X。两个系数没变，旋转角也就保留下来。`,
    experiment:
      "在 |0⟩ 上检查 |1⟩ 的振幅是否为 −0.5i。再用 |+⟩ 检查两个振幅仍相等，绕 X 轴转动应保留这个方向。",
  },
  hints: [
    "将旋转轴从 Z 换到 X，有 $HZH=X$。",
    "对 RZ 的矩阵指数整体做 H 共轭，不需要改变角度。",
  ],
  explanation: [
    String.raw`RZ 给两个基态分别乘 $e^{-i\theta/2}$ 和 $e^{i\theta/2}$。两者的实部都是 $\cos(\theta/2)$，虚部大小都是 $\sin(\theta/2)$，符号相反。`,
    String.raw`I 保留两个基态的符号，Z 只让第二个变号。所以在本题角度下，两项的共同实部由 $\cos(\theta/2)I$ 给出，方向相反的虚部由 $-i\sin(\theta/2)Z$ 给出。`,
    String.raw`把 $R_z(\theta)$ 写成 $\cos(\theta/2)I-i\sin(\theta/2)Z$。在两侧乘 H 后，I 不变，Z 变成 X。`,
    String.raw`因此 $H R_z(\pi/3) H$ 就是 $R_x(\pi/3)$。去掉最后一个 H 会让输出停留在错误的基底。`,
  ],
  equation: String.raw`R_x(\theta)=\cos\frac{\theta}{2}\,I-i\sin\frac{\theta}{2}\,X`,
  solution: "qc.h(0)\nqc.rz(pi / 3, 0)\nqc.h(0)",
  cases: transform(1, [["rx", Math.PI / 3, 0]]),
} satisfies Problem;
