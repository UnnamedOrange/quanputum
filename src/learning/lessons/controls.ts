import type { Principle } from "../principle.ts";

export const controls = {
  control: {
    question: [
      "要让 q1 在 q0 为 1 时才翻转，还要保留 q0 的原值，应该怎样定义这一步？",
      "How can we flip q1 only when q0 is 1 and still keep q0 intact?",
    ],
    tryIt: [
      "对 00、01、10、11 分别做一次 CX(0, 1)。哪些输入会让 q1 翻转？再用 CX(1, 0) 交换控制位和目标位，比较结果。",
      "Apply CX(0, 1) to 00, 01, 10 and 11 separately. Which inputs flip q1? Repeat with CX(1, 0) to exchange the control and target.",
    ],
    observation: [
      "q0 为 0 时目标位保持原样。q0 为 1 时，目标位取反。因此 01 变成 11，11 变回 01。整个操作无需测量 q0。",
      "When q0 is 0 the target stays fixed. When q0 is 1 the target flips. Thus 01 becomes 11 and 11 becomes 01. The operation needs no measurement of q0.",
    ],
    equation: String.raw`\ket{b\,a}\xrightarrow{\mathrm{CX}(0,1)}\ket{(b\oplus a)\,a}`,
    reasoning: [
      "符号 ⊕ 表示异或，两个数不同时得到 1，相同时得到 0。固定控制位 a 后，这条规则对 b 要么什么都不做，要么翻转。连续做两次就能恢复输入。控制位在叠加态中时，同一条规则会分别作用在各项上。",
      "The symbol ⊕ denotes exclusive OR. Different bits give 1, equal bits give 0. At fixed control a the rule either preserves or flips b. Applying it twice recovers the input. When the control is in superposition the same rule applies to each term.",
    ],
    check: {
      given: [
        "CX(0, 1) 由 q0 控制。只有 q0 为 1 时，目标位 q1 才翻转。读数按 q1、q0 排列。",
        "In CX(0, 1), q0 controls the flip of q1. The flip occurs only when q0 is 1. Read the two digits in q1, q0 order.",
      ],
      question: [
        "输入 10，执行 CX(0, 1)，输出是什么？",
        "Apply CX(0, 1) to 10. What is the output?",
      ],
      options: [
        ["00", "00"],
        ["11", "11"],
        ["10", "10"],
      ],
      answer: 2,
      explanation: [
        "控制位 q0 是最右边的 0。目标位 q1 保留原来的 1。",
        "The control q0 is the 0 on the right. The target q1 keeps its 1.",
      ],
    },
  },
  pair: {
    question: [
      "两位读数总相同，能凭这一点认定它们纠缠了吗？",
      "If two readings always agree, is that enough to establish entanglement?",
    ],
    tryIt: [
      "比较三种制备。第一种是两个独立的加态，第二种是 Φ⁺，第三种是对 Φ⁺ 测量一位后丢弃读数。对每种制备，都用一组样本直接测量，另一组在两位各做 H 后再测量。",
      "Compare two independent plus states, a Φ⁺ pair and a Φ⁺ pair after measuring one qubit and discarding the result. For each preparation, measure one group directly and a separate group after H on both qubits.",
    ],
    observation: [
      "把 q0 制备为加态，q1 留在 0，再做 CX(0, 1)。00 不动，01 变成 11，得到 Bell 态 Φ⁺。Φ⁺ 和等概率的 00、11 混合态在直接测量时都只给出 00 和 11。两位各做 H 后，只有 Φ⁺ 仍然保证两位相同。",
      "Prepare q0 in plus, leave q1 at 0 and apply CX(0, 1). The 00 term stays put and 01 becomes 11, producing the Bell state Φ⁺. Direct measurement gives only 00 and 11 for both Φ⁺ and an equal mixture of 00 and 11. After H on both qubits, only Φ⁺ still guarantees matching bits.",
    ],
    equation: String.raw`\begin{gathered}\ket{\Phi^+}=\frac{\ket{00}+\ket{11}}{\sqrt2}\\[4pt]\rho_0=\rho_1=\tfrac12 I\end{gathered}`,
    reasoning: [
      "Φ⁺ 整体是纯态。单独观察一个量子比特时，要把另一个量子比特取 0 和 1 的可能性合并，得到最大混合态。两位各自的测量概率不足以确定它们之间的关联，还需要联合测量的结果。I 表示二阶单位矩阵。",
      "The pair Φ⁺ is pure. For either qubit alone, summing over the other qubit’s possible outcomes gives a maximally mixed state. Individual measurement probabilities do not determine the correlations. We need the joint outcomes too. I denotes the two-dimensional identity matrix.",
    ],
    derivation: {
      question: [
        "为什么这一对不能拆成两个独立的态？",
        "Why can’t this pair be two independent states?",
      ],
      text: [
        "假设两位可以独立制备。把左边量子比特读到 0 和 1 对应的振幅分别记作 u₀ 和 u₁，右边的记作 v₀ 和 v₁。要让 00 和 11 都可能出现，乘积 u₀v₀ 和 u₁v₁ 就都不能为零。这要求四个振幅都不为零，于是 01 和 10 也会出现，与实验结果矛盾。这样无法拆成乘积的纯态就是纠缠态。",
        "Suppose the qubits could be prepared independently. Write the amplitudes for 0 and 1 as u₀ and u₁ for the left qubit, and v₀ and v₁ for the right. To see both 00 and 11, the products u₀v₀ and u₁v₁ must both be nonzero. All four amplitudes must then be nonzero, which would allow 01 and 10 too. This contradicts the experiment. A pure state that cannot be factored this way is entangled.",
      ],
      equation: String.raw`\ket{u}\otimes\ket{v}=\begin{bmatrix}u_0v_0\\u_0v_1\\u_1v_0\\u_1v_1\end{bmatrix}\ne\frac1{\sqrt2}\begin{bmatrix}1\\0\\0\\1\end{bmatrix}`,
    },
    check: {
      given: [
        "Φ⁺ 只含 00 和 11，两项的振幅都等于 1/√2。直接测量其中一位，会使这一对量子比特变成 00 或 11。",
        "The only terms in Φ⁺ are 00 and 11, each with amplitude 1/√2. Directly measuring one qubit leaves the pair in 00 or 11.",
      ],
      question: [
        "制备 Bell 态 Φ⁺，测量其中一位并丢弃读数，再给两位各加 H。最后一起测量时，能读到 01 吗？",
        "Prepare the Bell state Φ⁺. Measure one qubit and discard the reading. Apply H to each qubit and measure both. Can the result be 01?",
      ],
      options: [
        ["可以，概率 25%", "Yes, with probability 25%"],
        ["不可能", "Impossible"],
      ],
      answer: 0,
      explanation: [
        "中途测量后剩下 00 或 11。对其中任一种分别加 H，四种读数都各占 ¼。",
        "The intermediate measurement leaves 00 or 11. H on both wires gives all four readings with probability ¼ from either input.",
      ],
    },
  },
  branch: {
    question: [
      "想让四个振幅里只有 11 这一项变号，单独在 q1 上做 Z 够吗？",
      "Can Z on q1 change just the sign of 11 among four amplitudes?",
    ],
    tryIt: [
      "从两个加态出发，比较 Z(q1) 和 CZ 分别给哪些振幅变号。再在 CZ 后做 H(q1)，观察符号差异怎样影响测量概率。",
      "Start with two plus states. Which amplitudes change sign under Z(q1) and which under CZ? Follow CZ with H(q1) to see how the signs affect the measurement probabilities.",
    ],
    observation: [
      "Z(q1) 会同时改变 10 和 11。再加一条条件，要求 q0 也为 1，就只剩下 11。把 Z 放在这个控制下就是 CZ。",
      "Z(q1) changes both 10 and 11. Requiring q0 to be 1 as well leaves just 11. This controlled Z is called CZ.",
    ],
    equation: String.raw`\mathrm{CZ}\ket{++}=\tfrac12\begin{bmatrix}1\\1\\1\\-1\end{bmatrix}`,
    reasoning: [
      "直接读时四种概率仍然相等。用 H(q1) 分别比较 00 与 10、01 与 11。第一对同号，和留下来。第二对异号，差留下来。于是最后只可能读到 00 和 11。",
      "Direct readings still give equal probabilities. H(q1) combines 00 with 10, and 01 with 11. The first pair has matching signs, so its sum survives. The second has opposite signs, so its difference survives. Only 00 and 11 remain.",
    ],
    check: {
      given: [
        "CZ 由 q0 控制。只有 q0 为 1 时才在 q1 上做 Z。Z 只改变目标位为 1 的振幅的符号。",
        "In CZ, q0 enables Z on q1 only when q0 is 1. Z reverses the sign only for terms whose target bit is 1.",
      ],
      question: [
        "对两个加态做一次 CZ，哪一个读数对应的振幅会变号？",
        "Apply CZ to two plus states. Which outcome’s amplitude changes sign?",
      ],
      options: [
        ["01", "01"],
        ["10", "10"],
        ["11", "11"],
      ],
      answer: 2,
      explanation: [
        "条件同时要求 q0 和 q1 为 1。只有 11 满足，因此只有 11 的振幅变号。",
        "Both q0 and q1 must be 1. Only the amplitude for 11 changes sign.",
      ],
    },
  },
  both: {
    question: [
      "希望 q0 和 q1 都为 1 时才翻转 q2。依次用两位各控制一次 X，能做到吗？",
      "We want to flip q2 exactly when q0 and q1 are both 1. Will two separate controlled flips work?",
    ],
    tryIt: [
      "对 111 执行一次 CCX(0, 1, 2)。再从 111 出发，先做 CX(0, 2)，再做 CX(1, 2)。比较 q2 的读数，然后对 011 和 001 重复比较。",
      "Apply CCX(0, 1, 2) to 111. Start again at 111 and apply CX(0, 2) followed by CX(1, 2). Compare q2, then repeat the comparison for 011 and 001.",
    ],
    observation: [
      "在 011 上，两次 CX 都触发，翻转两次正好抵消。CCX 要求两个控制同时成立，只翻一次。输入 001 时两者的效果也不同。",
      "On 011 both CX gates fire, so the two flips cancel. CCX checks both controls together and flips once. The operations also differ on 001.",
    ],
    equation: String.raw`q'_2=q_2\oplus(q_1\cdot q_0)`,
    reasoning: [
      "两个 0 或 1 相乘，只有都为 1 时乘积才为 1。把这个乘积与原目标位做异或，就保留了撤销操作的能力。若 q2 从 0 起步，结果恰好记录了两个条件的逻辑与。",
      "A product of two bits is 1 only when both are 1. XOR with the original target keeps the operation reversible. With q2 initialized to 0, its result records the logical AND.",
    ],
    check: {
      given: [
        "CCX(0, 1, 2) 只在 q0 和 q1 都为 1 时翻转 q2。三位读数按 q2、q1、q0 排列。",
        "CCX(0, 1, 2) flips q2 only when both q0 and q1 are 1. The digits are ordered q2, q1, q0.",
      ],
      question: [
        "输入 111，执行 CCX(0, 1, 2)，输出是什么？",
        "What is CCX(0, 1, 2) on 111?",
      ],
      options: [
        ["111", "111"],
        ["011", "011"],
        ["110", "110"],
      ],
      answer: 1,
      explanation: [
        "两位控制都是 1，最左边的目标位从 1 翻到 0。",
        "Both controls are 1, so the leftmost bit flips from 1 to 0.",
      ],
    },
  },
} satisfies Record<string, Principle>;
