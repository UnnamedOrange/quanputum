import type { Principle } from "../principle.ts";

export const rotations = {
  rotation: {
    question: [
      "从 |0⟩ 出发，X 让读数 1 必然出现，H 给它一半机会。怎样在两者之间连续调节概率？",
      "From |0⟩, X gives a certain 1 and H gives a 50% chance of 1. How can we set a probability between those two values?",
    ],
    tryIt: [
      "把 |0⟩ 分别绕 Y 轴旋转 0°、60°、90°、120° 和 180°，比较每种状态的高度 z 和读到 1 的概率。哪两个角度给出的概率分别是 25% 和 75%？",
      "Rotate |0⟩ about Y by 0°, 60°, 90°, 120° and 180° in separate trials. Compare the height z and the probability of reading 1. Which two angles give 25% and 75%?",
    ],
    observation: [
      "两种读数的概率和是 1，差是 z。读到 1 的概率为 25% 时，高度是 0.75 − 0.25 = 0.5。读到 1 的概率为 75% 时，高度是 0.25 − 0.75 = −0.5。",
      "The probabilities add to 1 and differ by z. A 25% chance of 1 gives a height of 0.75 − 0.25 = 0.5. A 75% chance gives 0.25 − 0.75 = −0.5.",
    ],
    equation: String.raw`\begin{aligned}z&=\cos\theta\\P(1)&=\tfrac{1-\cos\theta}{2}\\&=\sin^2(\theta/2)\end{aligned}`,
    reasoning: [
      "从北极绕 Y 轴转动，高度 ½ 对应 60°，高度 −½ 对应 120°。两个位置关于赤道对称，读到 0 和 1 的概率刚好互换。振幅的大小是概率的平方根，因此态向量的两个分量用半角的余弦和正弦来表示。",
      "For a Y rotation from the north pole, heights ½ and −½ correspond to 60° and 120°. The two positions are mirror images across the equator, so the probabilities of 0 and 1 swap. Amplitude magnitudes are square roots of probabilities, which is why half angles appear in the state vector.",
    ],
    check: {
      given: [
        "RY 让布洛赫向量绕 Y 轴旋转。从北极转过 θ 后，高度 z 等于 cos θ，也等于读到 0 的概率减去读到 1 的概率。",
        "RY rotates the Bloch vector about the Y axis. After a turn of θ from the north pole, the height z equals cos θ and also the probability of 0 minus the probability of 1.",
      ],
      question: [
        "从 |0⟩ 出发，绕 Y 轴旋转多少度，读到 1 的概率会变成 75%？",
        "Starting at |0⟩, what rotation about the Y axis gives a 75% chance of measuring 1?",
      ],
      options: [
        ["45°", "45°"],
        ["120°", "120°"],
        ["135°", "135°"],
      ],
      answer: 1,
      explanation: [
        "所需高度是 0.25 − 0.75 = −0.5，120° 的余弦正是 −0.5。",
        "The desired height is 0.25 − 0.75 = −0.5, the cosine of 120°.",
      ],
    },
  },
  angles: {
    question: [
      "两个电路给出不同的态向量，是否一定存在某种测量能把它们分开？",
      "If two circuits give different state vectors, can some measurement always distinguish them?",
    ],
    tryIt: [
      "对同样的加态分别做 P(π) 和 RZ(π)。把 P(π) 的两个输出振幅同时乘以 −i，比较它们和 RZ(π) 的输出。再在两个电路末尾各做一次 H，比较测量概率。",
      "Apply P(π) and RZ(π) to identical plus states. Multiply both amplitudes from P(π) by −i and compare them with the RZ(π) amplitudes. Then add H to each circuit and compare the probabilities.",
    ],
    observation: [
      "P 只给 |1⟩ 的振幅加相位。RZ 把 |0⟩ 的振幅向后转半个角度，同时把 |1⟩ 的振幅向前转半个角度。两种做法给相对相位增加的角度相同，所以球上是同一个点。",
      "P shifts only the phase of the amplitude for |1⟩. RZ shifts the phase for |0⟩ back by half the angle and the phase for |1⟩ forward by half. Both increase the relative angle by the same amount, giving the same point on the sphere.",
    ],
    equation: String.raw`\begin{aligned}R_Z(\theta)&=e^{-i\theta/2}P(\theta)\\R_Z(\pi)\ket{+}&=-i\,P(\pi)\ket{+}\end{aligned}`,
    reasoning: [
      "整列乘同一个模长为 1 的因子，称为改变整体相位。后续任何线性门都能把这个共同因子提到外面，测量时取模平方，它就消失了。关键在于这个因子必须属于整列。",
      "Multiplying the whole column by one factor of magnitude 1 changes its global phase. Every later linear gate lets that factor pass through. Squared magnitudes erase it at measurement. The factor must be common to the entire column.",
    ],
    check: {
      given: [
        "RZ(π) 的两个输出振幅分别等于 P(π) 的对应振幅乘以 −i。沿 X 测量等价于先做 H 再直接测量。",
        "Each output amplitude of RZ(π) is −i times the corresponding output of P(π). Measuring along X means applying H before direct measurement.",
      ],
      question: [
        "给加态做 P(π) 或 RZ(π)，再沿 X 测量。两种电路的读数概率会不同吗？",
        "Apply either P(π) or RZ(π) to a plus state and measure along X. Will the probabilities differ?",
      ],
      options: [
        ["会", "Yes"],
        ["不会", "No"],
      ],
      answer: 1,
      explanation: [
        "两个振幅都乘以 −i，它们的和与差也都乘以 −i。这个因子的大小为 1，取模平方后每种读数的概率都不变。",
        "Multiplying both amplitudes by −i also multiplies their sum and difference by −i. This factor has magnitude 1, so the squared magnitudes and the probabilities stay the same.",
      ],
    },
  },
  conditional: {
    question: [
      "单独使用 P 和 RZ 时，相同角度只差整体相位。给它们加同一个控制，为什么读数可能不同？",
      "On their own, P and RZ at the same angle differ by a global phase. Why can their controlled versions give different readings?",
    ],
    tryIt: [
      "从 |0+⟩ 出发，比较 CP(π) 与 CRZ(π) 对 00、01 两个振幅的作用。再对控制位 q0 做 H，比较读到 01 的概率。",
      "Start in |0+⟩ and compare how CP(π) and CRZ(π) change the amplitudes for 00 and 01. Apply H to the control q0 and compare the probabilities of reading 01.",
    ],
    observation: [
      "在 00 这一项上控制关闭，两个门都保留原振幅。在 01 上控制开启，P 不动目标的 0 分量，RZ 却给它乘上 −i。原来的公共因子现在只出现在一项。",
      "In 00 the control is off and both gates preserve the amplitude. In 01 the control is on. P leaves the target’s 0 component alone, but RZ multiplies it by −i. The previously common factor now affects just one term.",
    ],
    equation: String.raw`\begin{aligned}\mathrm{CP}(\pi)\ket{0+}&=\tfrac{\ket{00}+\ket{01}}{\sqrt2}\\\mathrm{CRZ}(\pi)\ket{0+}&=\tfrac{\ket{00}-i\ket{01}}{\sqrt2}\end{aligned}`,
    reasoning: [
      "两个分支之间出现了相对相位。控制位加 H 后，CP 的电路只会给出 00，CRZ 的电路还可能给出 01。若在 H 之前给控制位加 S，刚好用 i 抵消 −i。",
      "There is now a relative phase between the branches. After H on the control, the CP circuit gives only 00. The CRZ circuit can also give 01. An S on the control before H supplies i to cancel −i.",
    ],
    check: {
      given: [
        "控制位为 0 的分量保持不变。控制位为 1 时，P(π) 保持 |0⟩ 的振幅不变，RZ(π) 则将它乘以 −i。",
        "Terms with control 0 stay unchanged. When the control is 1, P(π) leaves the amplitude for |0⟩ alone while RZ(π) multiplies it by −i.",
      ],
      question: [
        "q0 处于加态，q1 处于 |0⟩。由 q0 控制，在 q1 上做 P(π) 或 RZ(π)，再给 q0 加 H。两种电路的测量概率相同吗？",
        "Prepare q0 in plus and q1 in |0⟩. Use q0 to control P(π) or RZ(π) on q1, then apply H to q0. Are the measurement probabilities the same?",
      ],
      options: [
        ["相同", "Same"],
        ["不同", "Different"],
      ],
      answer: 1,
      explanation: [
        "CP 保留 00 和 01 的相等振幅。CRZ 只给 01 的振幅乘上 −i。给 q0 加 H 后，CP 的电路总读到 00，CRZ 的电路有一半机会读到 01。",
        "CP leaves the 00 and 01 amplitudes equal. CRZ multiplies only the 01 amplitude by −i. After H on q0, the CP circuit always gives 00 and the CRZ circuit gives 01 half the time.",
      ],
    },
  },
} satisfies Record<string, Principle>;
