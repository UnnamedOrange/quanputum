import type { Principle } from "../principle.ts";

export const circuits = {
  swap: {
    question: [
      "要把两位互换，如果先把一位直接覆盖到另一位，会丢掉什么？",
      "To swap two bits, what would be lost if we first overwrote one with the other?",
    ],
    tryIt: [
      "从 01 出发，依次做 CX(0, 1)、CX(1, 0)、CX(0, 1)。每做完一步都推算两位的值，最后和直接做 SWAP 的结果比较。对 11 重复这个过程。",
      "Start at 01 and apply CX(0, 1), CX(1, 0) and CX(0, 1) in order. Work out both bits after each gate and compare the final result with SWAP. Repeat with 11.",
    ],
    observation: [
      "直接覆盖会让不同输入给出同一个结果，原来的目标位就无法恢复。第一步用异或把两位的差异写到左边，同时保留右边。知道其中一位与两位的异或，就能找回另一位。",
      "Overwriting merges different inputs into the same output, losing the old target. The first XOR stores the difference on the left while preserving the right. One bit and the XOR of both are enough to recover the other.",
    ],
    equation: String.raw`\begin{aligned}(b,a)&\longrightarrow(b\oplus a,a)\\&\longrightarrow(b\oplus a,b)\\&\longrightarrow(a,b)\end{aligned}`,
    reasoning: [
      "第二步用左位控制右位，两个 a 抵消，右位得到 b。第三步同理消去左边的 b。这一串操作对四个基态都完成交换。CX 不引入额外相位，线性规则保证任意叠加态也能正确交换。",
      "Next the left bit controls the right. The two copies of a cancel, leaving b on the right. The last step cancels b on the left. This swaps every basis input. Since CX adds no phases, linearity extends the swap to all superpositions.",
    ],
    check: {
      question: [
        "输入为 01，先做 CX(0, 1)，再做 CX(1, 0)。两步之后读到什么？",
        "Start at 01, apply CX(0, 1), then CX(1, 0). What is the reading after the two gates?",
      ],
      options: [
        ["11", "11"],
        ["10", "10"],
        ["00", "00"],
      ],
      answer: 1,
      explanation: [
        "第一步由 q0 控制，01 变为 11。第二步由 q1 控制，q0 从 1 翻成 0，得到 10。",
        "First q0 controls the flip from 01 to 11. Then q1 controls a flip of q0 from 1 to 0, giving 10.",
      ],
    },
  },
  inverse: {
    question: [
      "发送方先做 H 再做 T。接收方想恢复未知的原态，应当先撤销哪一步？",
      "A sender applies H and then T. Which operation should the receiver undo first to recover an unknown state?",
    ],
    tryIt: [
      "分别从 0 和 1 出发，先做 H 再做 T。比较两种恢复原态的顺序。一种先做 T† 再做 H，另一种先做 H 再做 T†。哪种顺序对两个起点都有效？",
      "Start with 0 or 1 and apply H followed by T. Compare two ways of undoing them. Apply T† then H in one circuit, and H then T† in the other. Which order restores both inputs?",
    ],
    observation: [
      "T 把相位往前转 45°，T† 能把它转回来。先撤销最近的 T，剩下的 H 就能用另一个 H 撤销。如果先用 H 做和与差，T 留下的相位已经影响了两个振幅的大小。",
      "T shifts phase forward by 45° and T† shifts it back. Undo the last T first and a second H cancels the remaining H. If you take sums and differences first, the phase from T has already changed the magnitudes.",
    ],
    equation: String.raw`\begin{aligned}(TH)^\dagger&=H^\dagger T^\dagger=HT^\dagger\\(HT^\dagger)(TH)&=H(T^\dagger T)H=I\end{aligned}`,
    reasoning: [
      "式中右边的门最先作用，I 表示什么都不做。相邻的逆门在任何输入上都能抵消，所以接收方无需先读出原态。写电路时按实际执行顺序，最后加上的门最先撤销。",
      "In this notation the rightmost gate acts first and I is the identity. Adjacent inverse operations cancel on every input, so the receiver need not read the original state. When writing a circuit in execution order, undo the last gate first.",
    ],
    check: {
      question: [
        "先做 H 再做 T。要对任意起点撤销这两步，应当先用哪一个门？",
        "A circuit applies H and then T. Which gate should come first when undoing both steps for any input?",
      ],
      options: [
        ["H", "H"],
        ["T†", "T†"],
        ["S†", "S†"],
      ],
      answer: 1,
      explanation: [
        "T 最后作用，先用 T† 抵消它。剩下的 H 用另一个 H 就能撤销。",
        "T acted last, so apply T† to cancel it first. Another H undoes the remaining H.",
      ],
    },
  },
  search: {
    question: [
      "把 00 的振幅变成负数，直接读到它的机会还是 ¼。怎样让这处标记真正影响读数？",
      "Marking 00 with a minus sign leaves its probability at ¼. How can we make the mark affect readout?",
    ],
    tryIt: [
      "从四个振幅均为 ½ 的状态出发，分别尝试只做扩散、只把 00 的振幅变号、变号后再做扩散。比较三种电路中 00 的振幅和测量概率。",
      "Start with four amplitudes of ½. Compare diffusion alone, reversing only the sign of the 00 amplitude, and reversing its sign before diffusion. Find the amplitude and measurement probability of 00 in each circuit.",
    ],
    observation: [
      "标记后四个振幅为 −½、½、½、½，平均值是 ¼。现在需要让三个相同的振幅一起变成 0。把每项绕平均值作镜像，½ 会落在 0，−½ 会落在 1。",
      "After marking, the amplitudes are −½, ½, ½ and ½. Their mean is ¼. We need the three equal entries to vanish together. Reflecting about the mean sends ½ to 0 and −½ to 1.",
    ],
    equation: String.raw`\begin{aligned}a'_j&=2\bar a-a_j\\2\cdot\tfrac14-\tfrac12&=0\\2\cdot\tfrac14-(-\tfrac12)&=1\end{aligned}`,
    reasoning: [
      "这种反射称为扩散。给两位各做一次 H，把均匀叠加态变成 00。只给 00 的振幅变号，再给两位各做 H。这段电路和关于平均值的反射相差一个整体负号，因此被标记的 00 最终振幅为 −1，读到 00 的概率为 100%。一次就能确定命中是四项中标记一项的特例。",
      "This reflection is called diffusion. Apply H to both qubits to map the uniform superposition to 00. Reverse the sign of the 00 amplitude, then apply H to both qubits again. This circuit differs from reflection about the mean by an overall minus sign. The marked 00 amplitude ends at −1, giving it probability 100%. One round suffices in this special case of one marked term among four.",
    ],
    check: {
      given: [
        "扩散把每个振幅关于平均值作镜像反射。一个振幅比平均值低多少，反射后就比平均值高多少。",
        "Diffusion reflects each amplitude about the mean. A value that starts a certain distance below the mean ends the same distance above it.",
      ],
      question: [
        "四个振幅一开始全是 ½，跳过标记只做扩散，读到 00 的概率是多少？",
        "All four amplitudes begin at ½. With diffusion alone, what is the chance of reading 00?",
      ],
      options: [
        ["0%", "0%"],
        ["25%", "25%"],
        ["100%", "100%"],
      ],
      answer: 1,
      explanation: [
        "每一项都等于平均值。镜像后大小不变，四个结果仍然等可能。",
        "Every entry equals the mean. Reflection preserves all magnitudes and all four readings remain equally likely.",
      ],
    },
  },
  fourier: {
    question: [
      "四个编号变换后的读数概率完全相同。编号究竟存到了哪里？",
      "Four different inputs give identical readout probabilities after a transform. Where did the index go?",
    ],
    tryIt: [
      "给 01 做 QFT，按 00、01、10、11 的顺序比较相邻振幅的相位差。再对其他三个输入重复，找出相位差为 270° 的输入，最后用逆变换 QFT† 验证。",
      "Apply QFT to 01. Compare the phases of successive amplitudes in 00, 01, 10, 11 order. Repeat for the other three inputs, identify the one with a 270° step and check it with the inverse QFT†.",
    ],
    observation: [
      "把 01 看作编号 1。变换后四项依次是 ½、i/2、−½、−i/2，每走一行就转 90°。换成编号 2，间隔变为 180°。每项大小都是 ½，所以直接测量无法读出编号。",
      "Take 01 as index 1. The four entries become ½, i/2, −½ and −i/2. Each row advances the phase by 90°. Index 2 gives a step of 180°. All magnitudes are ½, hiding the index from a direct measurement.",
    ],
    equation: String.raw`\begin{gathered}\mathrm{QFT}_4\ket{k}=\tfrac12\sum_{j=0}^{3}e^{2\pi i jk/4}\ket{j}\\[4pt]\Delta\varphi=2\pi k/4\end{gathered}`,
    reasoning: [
      "量子傅里叶变换把编号 k 写成相邻两行的相位间隔。式中 j 是行号，求和号把四项合在一起。逆变换对每种候选间隔消去相位。间隔匹配时四项同向相加，其余候选的贡献相互抵消，正好读回原编号。",
      "The quantum Fourier transform stores index k in the phase step between adjacent rows. Here j labels a row and the sum collects the four terms. The inverse removes the phase pattern for each candidate step. Matching terms line up and add, while contributions to other candidates cancel. This recovers the original index.",
    ],
    check: {
      given: [
        "把 00、01、10、11 分别记作编号 0、1、2、3。两比特量子傅里叶变换（QFT）把编号 k 写成每步 k × 90° 的相位差。",
        "Number the inputs 00, 01, 10 and 11 as 0, 1, 2 and 3. The two-qubit quantum Fourier transform (QFT) encodes index k as a phase step of k × 90°.",
      ],
      question: [
        "一个两比特基态经过量子傅里叶变换后，相邻振幅的相位依次增加 270°。做逆变换后会读到什么？",
        "A two-qubit basis state undergoes the quantum Fourier transform. The phase advances by 270° between successive amplitudes. What will the inverse transform recover?",
      ],
      options: [
        ["00", "00"],
        ["01", "01"],
        ["11", "11"],
      ],
      answer: 2,
      explanation: [
        "每步 270° 等于 3 × 90°，编号是 3，写成两位就是 11。",
        "A 270° step is 3 × 90°, giving index 3, written 11 in two bits.",
      ],
    },
  },
} satisfies Record<string, Principle>;
