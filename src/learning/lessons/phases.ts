import type { Principle } from "../principle.ts";

export const phases = {
  sign: {
    question: [
      "想在电路里留一个标记，直接测量看不出来，多加一个 H 才能读出来。怎样在不改变直接读数概率的情况下，把加态变成减态？",
      "Can you leave a mark that direct readout misses but a final H reveals? How could you turn plus into minus without changing the direct probabilities?",
    ],
    tryIt: [
      "从加态出发，比较做 Z 前后的振幅和直接测量概率。另取两组加态，一组只做 H，一组先做 Z 再做 H，比较最后的读数。",
      "Starting from the plus state, compare the amplitudes and direct probabilities before and after Z. Take two fresh groups of plus states. Apply H alone to one group and Z followed by H to the other, then compare the readings.",
    ],
    observation: [
      "Z 保留 0 对应的振幅，把 1 对应的振幅乘以 −1。箭头从赤道一端到了另一端，沿 Z 测得的两个概率却都没变。",
      "Z preserves the amplitude for 0 and multiplies the amplitude for 1 by −1. The arrow moves to the opposite side of the equator, but both Z probabilities stay fixed.",
    ],
    equation: String.raw`\begin{aligned}Z\ket{+}&=\tfrac1{\sqrt2}\begin{bmatrix}1\\-1\end{bmatrix}=\ket{-}\\H\ket{+}&=\ket0,\quad H\ket{-}=\ket1\end{aligned}`,
    reasoning: [
      "负号表示 |1⟩ 的振幅相对 |0⟩ 的振幅转了半圈，也就是相对相位改变了 π。加 H 让两个振幅相加、相减。原来只有符号上的差别，现在变成了确定的 0 和 1。从 |0⟩ 出发，H 准备加态，Z 留下标记，最后的 H 把标记读成 1。删去中间的 Z，读数就回到 0。",
      "A minus sign rotates the amplitude for |1⟩ half a turn relative to that for |0⟩, a relative phase change of π. H adds and subtracts these amplitudes. A sign difference now gives definite outcomes 0 and 1. Starting from |0⟩, H prepares plus, Z leaves the mark, and the last H makes the mark read as 1. Omit Z and you get 0.",
    ],
    check: {
      given: [
        "加态的两个振幅都等于 1/√2。Z 门只给 1 对应的振幅变号。",
        "The plus state has two amplitudes of 1/√2. Z reverses only the sign of the amplitude for 1.",
      ],
      question: [
        "给加态做一次 Z，再做一次 H，最后会读到什么？",
        "Start in the plus state. Apply Z, then H. What will the final reading be?",
      ],
      options: [
        ["0", "0"],
        ["1", "1"],
        ["各半", "Equal odds"],
      ],
      answer: 1,
      explanation: [
        "Z 把加态变成减态。两个振幅大小相等、符号相反，做 H 时相加得到 0，所以不会读到 0，一定读到 1。",
        "Z turns plus into minus. Its equal and opposite amplitudes cancel when H adds them, so the probability of 0 vanishes and the reading is always 1.",
      ],
    },
  },
  phase: {
    question: [
      "相对相位转半圈会改变正负号。只转四分之一圈，怎样表示和读出这个变化？",
      "A half-turn changes a sign. How can we represent and read a quarter-turn?",
    ],
    tryIt: [
      "分别制备相对相位为 90° 和 270° 的等幅叠加态。用三种方法测量每种状态，分别是直接测量、做 H 后测量、做 S† 和 H 后测量。哪种方法能确定地区分它们？",
      "Prepare equal superpositions with relative phases of 90° and 270°. For each state, compare direct measurement, measurement after H and measurement after S† followed by H. Which method distinguishes them with certainty?",
    ],
    observation: [
      "赤道上每一点都给出相同的直接测量概率。沿赤道的角度是两个振幅的相对相位。以 |0⟩ 的振幅方向为参照，|1⟩ 的振幅可以指向右、上、左、下，分别用 1、i、−1、−i 表示，其中 i 的平方是 −1。",
      "Every point on the equator gives the same direct measurement probabilities. Its angle around the equator is the relative phase of the amplitudes. Taking the amplitude for |0⟩ as a reference, the amplitude for |1⟩ can point right, up, left or down. These directions correspond to 1, i, −1 and −i, with i squared equal to −1.",
    ],
    equation: String.raw`\begin{gathered}\ket{\psi}=\frac{1}{\sqrt2}\begin{bmatrix}1\\e^{i\varphi}\end{bmatrix}\\[4pt]e^{i\varphi}=\cos\varphi+i\sin\varphi\end{gathered}`,
    reasoning: [
      "式中 φ 是转角。把 |1⟩ 的振幅写成实部和虚部，就能表示赤道上的任意方向。加 H 可以读出原来的 X 分量。先用 S† 把 +Y 转到 +X，再加 H，就能读出原来的 Y 分量。沿 X、Y、Z 分别测量许多同样制备的样本，能估计整支箭头。",
      "The angle φ sets the direction. Real and imaginary parts together describe any point on the equator. H lets us read the original X component. S† rotates +Y to +X, so S† followed by H reads the original Y component. Measurements along X, Y and Z on many identically prepared samples let us estimate the whole arrow.",
    ],
    derivation: {
      question: [
        "复振幅怎样对应球上的箭头？",
        "How do complex amplitudes map to the sphere?",
      ],
      text: [
        "把 |0⟩ 和 |1⟩ 的振幅分别记作 a₀ 和 a₁。先取 a₀ 的共轭，再乘以 a₁。这个乘积记录两个振幅的相对相位。实部决定 X 坐标，虚部决定 Y 坐标。若两项都乘上同一个大小为 1 的复数，这个乘积和高度都不变。这叫整体相位。",
        "Write the amplitudes for |0⟩ and |1⟩ as a₀ and a₁. Multiply the conjugate of a₀ by a₁. Its real and imaginary parts determine X and Y. Multiplying both amplitudes by the same complex number of magnitude 1 leaves that product and the height unchanged. This common factor is a global phase.",
      ],
      equation: String.raw`\begin{aligned}x&=2\operatorname{Re}(a_0^*a_1)\\y&=2\operatorname{Im}(a_0^*a_1)\\z&=|a_0|^2-|a_1|^2\end{aligned}`,
    },
    check: {
      given: [
        "S 给 1 对应的振幅增加 90° 的相位。符号 † 表示逆操作，S† 会减去这 90°。",
        "S adds 90° to the phase of the amplitude for 1. The dagger † denotes the inverse operation, so S† subtracts 90°.",
      ],
      question: [
        "两个振幅大小相等，1 的振幅比 0 的振幅超前 90°。先做 S† 再做 H，哪种读数一定会出现？",
        "Two amplitudes have equal magnitudes. The phase for 1 is 90° ahead of the phase for 0. After S† and then H, which reading is certain?",
      ],
      options: [
        ["0", "0"],
        ["1", "1"],
        ["都不确定", "Neither"],
      ],
      answer: 0,
      explanation: [
        "先减去 90°，回到相位为 0 的加态。H 把加态变回 |0⟩。",
        "Subtracting 90° restores plus at phase zero. H sends it to |0⟩.",
      ],
    },
  },
  roots: {
    question: [
      "如果硬件每次只能把相位转八分之一圈，怎样完成 S 的四分之一圈？",
      "If each step can advance phase by only an eighth of a turn, how can we make the quarter-turn S?",
    ],
    tryIt: [
      "从加态出发，比较一次 T、两次 T 和一次 S 的相对相位。再做四次连续的 T，判断它和哪一个已经学过的门等效。",
      "Starting from the plus state, compare the relative phases after one T, two T gates and one S. Which single gate has the same effect as four consecutive T gates?",
    ],
    observation: [
      "T 把 |1⟩ 的振幅转 45°，保持 |0⟩ 的振幅不变。连续做两次 T，|1⟩ 的振幅就乘了两次相同的复数，相位角相加为 90°。",
      "T rotates the amplitude for |1⟩ by 45° and leaves the amplitude for |0⟩ unchanged. Applying T twice multiplies the amplitude for |1⟩ by the same complex number twice, so the angles add up to 90°.",
    ],
    equation: String.raw`\begin{aligned}T&=\begin{bmatrix}1&0\\0&e^{i\pi/4}\end{bmatrix}\\T^2&=S,\quad T^4=Z\end{aligned}`,
    reasoning: [
      "等式要对任意输入成立，才能说 T 是 S 的一个平方根。从矩阵可见，对任意输入，连续做两次 T 都会把 |1⟩ 的振幅乘以 i，保持 |0⟩ 的振幅不变。这正是 S 的作用。这种拆分还可以用在 X 上，后面会用到它的平方根 SX。",
      "The equality must hold for every input for T to be a square root of S. For any input, applying T twice multiplies the amplitude for |1⟩ by i and leaves the amplitude for |0⟩ unchanged. That is exactly what S does. The same idea leads to SX, a square root of X.",
    ],
    check: {
      given: [
        "一次 T 把 1 的相位向前转 45°，一次 S 则转 90°。两种门都保持 0 的振幅不变。",
        "T advances the phase for 1 by 45° and S advances it by 90°. Both leave the amplitude for 0 unchanged.",
      ],
      question: [
        "从加态出发，连续做几次 T 能第一次得到和一次 S 相同的状态？",
        "Starting from the plus state, how many T gates first give the same state as one S gate?",
      ],
      options: [
        ["2", "2"],
        ["4", "4"],
        ["8", "8"],
      ],
      answer: 0,
      explanation: [
        "相位角可以相加。两次 T 累积 45° + 45° = 90°，正好等于一次 S。",
        "Phase angles add. Two T gates accumulate 45° + 45° = 90°, just like one S.",
      ],
    },
  },
} satisfies Record<string, Principle>;
