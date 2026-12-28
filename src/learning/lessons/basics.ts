import type { Principle } from "../principle.ts";

export const basics = {
  readout: {
    question: [
      "你要检验一个量子随机数发生器。它每次准备一个量子比特，测量后输出 0 或 1。第一次读到 0，能断定下次也会读到 0 吗？",
      "You are testing a quantum random number generator. Each run prepares one qubit and measures it to produce 0 or 1. If it reads 0 once, must it read 0 again?",
    ],
    tryIt: [
      "先测量三种制备，一种总读到 0，一种总读到 1，另一种来自随机数发生器。每种都重新制备 100 次，每次测一次。再把同一份制备连续测 100 次，比较两种做法得到的计数。",
      "Compare three preparations. One always gives 0, one always gives 1 and one comes from the generator. Measure 100 fresh copies of each once. Compare those counts with 100 consecutive measurements of a single copy.",
    ],
    observation: [
      "0 和 1 是测量仪两种输出的编号。每次测量只得到其中一个，程序能把它保存为一个普通的比特。起点为 0 的对照组每次都读到 0。随机数发生器也可能给出 0，所以一次读数不足以判断它是否正常。",
      "The two possible outputs of this instrument are labeled 0 and 1. Each measurement gives one of them, a bit a program can store. The control prepared at 0 always gives 0. The generator can also give 0, so one reading cannot tell you whether it works.",
    ],
    reasoning: [
      "量子比特是被操作和测量的对象。准备它的方式决定了它的状态，也就决定了各种读数的概率。这个发生器每次重新制备后，读到 0 或 1 的机会各占一半。100 次中若有 47 次读到 1，47% 就是对这个概率的估计。",
      "A qubit is the system we control and measure. The way we prepare it determines its state and thus the probabilities of different readings. A fresh preparation from this generator gives 0 and 1 with equal probability. If 47 of 100 readings are 1, then 47% is an estimate of that probability.",
    ],
    check: {
      given: [
        "每次运行，发生器都用同一种方法准备一个量子比特。准备量子比特的过程叫制备，测量得到的数字叫读数。",
        "Each run prepares a qubit in the same way. This process is called preparation. Measuring the qubit gives a single reading, either 0 or 1.",
      ],
      question: [
        "怎样估计一个量子随机数发生器输出 1 的概率？",
        "How can you estimate the probability that a quantum random number generator outputs 1?",
      ],
      options: [
        ["测同一个量子比特 100 次", "Read one qubit 100 times"],
        ["制备 100 份，各测一次", "Read 100 fresh preparations once each"],
      ],
      answer: 1,
      explanation: [
        "第一次测量会改变后续测量的条件。这里反复测同一份，只会重复第一次的结果。每次重新制备，才能得到一次独立的读数。",
        "The first measurement affects later ones. Here an immediate repeat gives the same reading. Prepare a fresh qubit for each independent trial.",
      ],
    },
  },
  flip: {
    question: [
      "上次的两个对照组，起点是 0 就读到 0，起点是 1 就读到 1。要把这两种读数对调，能不能只写一行，让同一条电路处理两个起点？",
      "Our two controls gave 0 from a start of 0 and 1 from a start of 1. Could one line of circuit code reverse both readings?",
    ],
    tryIt: [
      "对量子比特的一步操作叫量子门，按顺序排列这些操作就得到电路。分别从 0 和 1 出发，执行同一行 qc.x(0)，再测量。两个起点各自变成了什么？",
      "An operation on a qubit is called a gate. A sequence of gates forms a circuit. Run the same line, qc.x(0), from 0 and from 1, then measure. What happens to each input?",
    ],
    observation: [
      "我们把直接测量时一定读到 0 的状态写成 |0⟩，一定读到 1 的状态写成 |1⟩。比如 |1⟩ 表示测量前的状态，1 是测量后程序拿到的数字。",
      "We write |0⟩ for the state that always gives 0 when measured directly and |1⟩ for the state that always gives 1. For example, |1⟩ names a state before measurement. The digit 1 is the result a program receives afterwards.",
    ],
    reasoning: [
      "X 交换两种状态。X 把 |0⟩ 变成 |1⟩，也把 |1⟩ 变成 |0⟩。连续做两次 X，第二次刚好撤销第一次的翻转，最后的读数和起点相同。",
      "X exchanges the two states. It takes |0⟩ to |1⟩ and |1⟩ to |0⟩. A second X undoes the first flip, restoring the original reading.",
    ],
    check: {
      given: [
        "X 门能把 0 和 1 对调。qc.x(q) 表示对编号为 q 的量子比特做一次 X。编号从 0 开始。",
        "The X gate exchanges 0 and 1. In qc.x(q), q identifies the qubit to act on. Qubit numbering starts at 0.",
      ],
      question: [
        "电路里只有一个量子比特，起点是 1。要把它翻转成 0，该写哪一行？",
        "A circuit has just one qubit, initially 1. Which line flips it to 0?",
      ],
      options: [
        ["qc.x(0)", "qc.x(0)"],
        ["qc.x(1)", "qc.x(1)"],
        ["保留空电路", "Leave the circuit empty"],
      ],
      answer: 0,
      explanation: [
        "括号里的 0 是量子比特的编号。起点换成 1，操作的仍然是第一个量子比特 q0。qc.x(1) 会找第二个，这里只有一个。",
        "The 0 in parentheses selects a qubit. Even when the input is 1, you still act on the first qubit, q0. The line qc.x(1) would look for a second qubit. There is only one here.",
      ],
    },
  },
  wires: {
    question: [
      "有三个量子比特，想只翻转其中一个。量子比特的编号怎样对应三位读数中的位置？",
      "With three qubits, how does a qubit number identify the digit you want to flip in a three-bit reading?",
    ],
    tryIt: [
      "从 101 出发，只做一次 X(q0)。再从 000 出发，分别做 X(q0)、X(q1) 和 X(q2)，比较每次改变的是哪一位。",
      "Apply X(q0) to 101. Then start three separate runs at 000 and apply X(q0), X(q1) or X(q2). Which digit changes in each run?",
    ],
    observation: [
      "编号从 0 起。这里把 q0 的结果写在最右边，q1 写在中间，q2 写在最左边。000 经过 X(q0) 后读到 001。把门移到 q2 则读到 100。",
      "Numbering starts at 0. We write q0 on the far right, q1 in the middle and q2 on the far left. X on q0 takes 000 to 001. Move it to q2 and the result is 100.",
    ],
    equation: String.raw`\ket{q_2q_1q_0}\xrightarrow{X(q_1)}\ket{q_2\, (1-q_1)\,q_0}`,
    reasoning: [
      "从右往左三位的权重依次是 1、2、4。X 把目标位的 0 和 1 对调，其余位置原样保留。输入是 010 时，中间原来就是 1，翻转会把它清成 0。",
      "The positions carry weights 1, 2 and 4 for q0, q1 and q2. X exchanges 0 and 1 at the selected position and preserves the others. On input 010, the middle bit starts at 1, so flipping it clears it.",
    ],
    check: {
      given: [
        "三位读数按 q2、q1、q0 的顺序写。X(q0) 只对编号为 0 的量子比特做一次翻转。",
        "Write the three digits in the order q2, q1, q0. X(q0) flips only the qubit numbered 0.",
      ],
      question: [
        "从 101 出发，只翻转 q0，读到什么？",
        "Starting from 101, what do you read after flipping only q0?",
      ],
      options: [
        ["001", "001"],
        ["100", "100"],
        ["111", "111"],
      ],
      answer: 1,
      explanation: [
        "q0 对应最右一位，1 变成 0。最高位仍为 1。",
        "q0 is the rightmost digit. It goes from 1 to 0 and the leftmost digit stays 1.",
      ],
    },
  },
  balance: {
    question: [
      "从 0 开始，不管做几次 X，最后的读数都能确定。怎样让每次重新制备后都有一半机会读到 1？",
      "Start at 0. Any number of X gates still leaves a predictable reading. How can a fresh preparation give a 50% chance of 1?",
    ],
    tryIt: [
      "从 0 出发，分别在测量前做一次 X 和一次 H，每种电路独立运行 100 次。再从 1 出发，做一次 H，比较三组计数。",
      "Start at 0. Run 100 trials with X before measurement and another 100 with H. Repeat the H trials starting at 1 and compare the three counts.",
    ],
    observation: [
      "从确定的起点出发，要把读到 0 和 1 的机会均分，可以用 H 门。qc.h(0) 把它加在 q0 上。从 |0⟩ 开始加一个 H 再测量，就实现了实验 1 的随机数发生器。每次测量只产生一个数字，100 次的频数会有波动。",
      "To make the outcomes equally likely from either definite input, use the H gate. qc.h(0) puts it on q0. Starting from |0⟩, H followed by measurement implements the generator from the first experiment. Each measurement produces just one digit, and the counts in 100 trials will fluctuate.",
    ],
    reasoning: [
      "起点换成 |1⟩，做一次 H 再测，机会也是各半。这样看，两个不同的起点好像得到了一样的结果。先别测量，再加一步，能找回起点的信息吗？",
      "Starting from |1⟩, applying H and measuring gives equal odds too. The two different inputs now look the same. Could one more operation before measurement recover which input we used?",
    ],
    check: {
      given: [
        "把一定读到 0 的状态写成 |0⟩。X 门翻转读数，ID 门保持原态。H 门可以把一个确定的起点变成叠加态。",
        "Write the state that always reads 0 as |0⟩. X flips the bit, ID preserves its state and H can turn a definite input into a superposition.",
      ],
      question: [
        "量子比特从 0 开始。哪一行代码能让直接测量时读到 0 和 1 的机会相等？",
        "A qubit starts at 0. Which line of code makes 0 and 1 equally likely on direct measurement?",
      ],
      options: [
        ["qc.x(0)", "qc.x(0)"],
        ["qc.h(0)", "qc.h(0)"],
        ["qc.id(0)", "qc.id(0)"],
      ],
      answer: 1,
      explanation: [
        "X 让 1 成为确定结果，ID 保留确定的 0。H 让两种读数各占一半。",
        "X gives 1 with certainty and ID keeps 0 certain. H gives both outcomes equal odds.",
      ],
    },
  },
  contrast: {
    question: [
      "从 0 和 1 开始，各加一次 H。直接测量分不清两个起点。能不能在测量前多做一步，读回最初的 0 或 1？",
      "Start at either 0 or 1 and apply H once. Direct measurements cannot tell the inputs apart. Could one more step before measurement recover the original bit?",
    ],
    tryIt: [
      "分别从 0 和 1 出发，比较只做一次 H 和连续做两次 H 的读数。每种电路独立运行 100 次，只在最后测量。",
      "For each starting bit, 0 and 1, compare a single H with two consecutive H gates. Run each circuit 100 times independently, measuring only at the end.",
    ],
    observation: [
      "只做一次 H 时，两种起点都给出大致各半的读数。再接一个 H，起点是 0 就一定读到 0，起点是 1 就一定读到 1。第二个 H 撤销了第一个 H。",
      "After one H, both inputs produce roughly equal counts. After a second H, starting at 0 always gives 0, and starting at 1 always gives 1. The second H undoes the first.",
    ],
    reasoning: [
      "第二个 H 对两种输入做的是同一件事，却能把它们分开。可见第一次 H 之后，两个状态仍有区别。只记下直接测量时读到 0 和 1 的概率，会漏掉这个区别。",
      "The second H acts the same way in both circuits, yet it lets us tell the two inputs apart. The states after the first H must still differ. A record of direct measurement probabilities would miss this difference.",
    ],
    check: {
      question: [
        "有人从 0 或 1 开始，做了一次 H 后把量子比特交给你。怎样确定起点？",
        "Someone starts at 0 or 1, applies H once and gives you the qubit. How can you tell which input they used?",
      ],
      options: [
        ["直接测量", "Measure directly"],
        ["加一个 H 再测量", "Apply H and measure"],
      ],
      answer: 1,
      explanation: [
        "两种制备原来各做过一个 H。再做一个 H，正好恢复各自的起点。",
        "Both preparations already used H once. Another H recovers their different inputs.",
      ],
    },
  },
  coordinates: {
    question: [
      "从 0 和 1 出发各做一次 H，直接测量都得到一半 0、一半 1。怎样用两种测量结果给这两个状态各标一个位置？",
      "Apply H to 0 or 1. Both preparations give equal odds on direct measurement. How can two ways of measuring give each state its own position?",
    ],
    tryIt: [
      "分别从 0 和 1 出发，各做一次 H。每种状态制备两组，每组 100 份。一组直接测量，另一组多做一次 H 再测。哪种测法能分清两个起点？",
      "Start with 0 or 1 and apply H once. Prepare two sets of 100 copies of each state. Measure one set directly and apply another H before measuring the other. Which measurement tells the inputs apart?",
    ],
    observation: [
      "从 1 出发做一次 H。直接测量时，读到 0 和 1 的机会各半，概率之差为 0。多做一次 H 再测，读到 0 的概率是 0，读到 1 的概率是 100%，两者之差为 −1。用 P 表示直接测量的概率，用带下标 H 的 P 表示多做一次 H 再测的概率。",
      "Start at 1 and apply H. Direct measurement gives equal probabilities, so their difference is 0. With another H, the probability of 0 is 0 and that of 1 is 100%. Their difference is −1. Write P for the direct probabilities and P with subscript H for the probabilities after the extra H.",
    ],
    equation: String.raw`\begin{aligned}x&=P_H(0)-P_H(1)\\z&=P(0)-P(1)\end{aligned}`,
    reasoning: [
      "把直接测量叫作沿 Z 测量，概率之差记作纵坐标 z。把多做一次 H 再测叫作沿 X 测量，概率之差记作横坐标 x。按 (x, z) 的顺序，刚才的状态在 (−1, 0)。每次测量得到的仍然是 0 或 1。−1 表示点在最左端。",
      "Direct measurement is called a Z measurement. Its probability difference gives the vertical coordinate z. Applying H before measuring is called an X measurement. Its difference gives the horizontal coordinate x. In (x, z) order the point is (−1, 0). Each reading is still 0 or 1. The coordinate −1 places the point at the far left.",
    ],
    derivation: {
      question: [
        "为什么用两个概率相减？",
        "Why subtract the two probabilities?",
      ],
      text: [
        "也可以直接用读到 0 的概率当刻度，那样中点就是 50%。想让中点变成 0，两端离中点一样远，可以先减去 50%，再放大两倍。这恰好等于读到 0 的概率减去读到 1 的概率。比如 75% 对 25%，位置就在中点到正端的一半。",
        "We could label the scale with the probability of 0 alone. Its midpoint would be 50%. Subtract 50% and double the result to put zero in the middle and make the two ends symmetric. This equals the difference of the two probabilities. With 75% versus 25%, we are halfway to the positive end.",
      ],
      equation: String.raw`\begin{aligned}P(1)&=1-P(0)\\2(P(0)-\tfrac12)&=P(0)-P(1)\\75\%-25\%&=+0.5\end{aligned}`,
    },
    check: {
      given: [
        "用读到 0 的概率减去读到 1 的概率。直接测量得到的差决定上下，多做一次 H 再测得到的差决定左右。正值向上或向右，负值向下或向左。",
        "Subtract the probability of 1 from the probability of 0. The difference for direct measurement sets the height. The difference after an extra H sets the horizontal position. Positive means up or right, negative means down or left.",
      ],
      question: [
        "从 1 开始做一次 H。直接测量各半，多加一个 H 再测总读到 1。这个状态画在哪里？",
        "Start at 1 and apply H. Direct measurement gives equal odds. An extra H before measurement always gives 1. Where does the point go?",
      ],
      options: [
        ["正下方 (0, −1)", "Bottom center (0, −1)"],
        ["正右方 (+1, 0)", "Middle right (+1, 0)"],
        ["正左方 (−1, 0)", "Middle left (−1, 0)"],
      ],
      answer: 2,
      explanation: [
        "直接测量时两种结果各半，高度是 50% − 50% = 0。多做一次 H 后，每次读到 1，横坐标是 0% − 100% = −1。这个点在正左方，坐标为 (−1, 0)。",
        "Equal direct probabilities give a height of 50% − 50% = 0. After another H every reading is 1, giving a horizontal coordinate of 0% − 100% = −1. The point is at the far left, (−1, 0).",
      ],
    },
  },
  vector: {
    question: [
      "两个状态的直接测量概率相同，多做一次 H 却能分清它们。要算出 H 之后的读数，还需要保留什么信息？",
      "Two states give the same direct probabilities, yet an extra H can tell them apart. What else must we keep to predict the readings after H?",
    ],
    tryIt: [
      "让 1 对应的振幅为 −0.5，求出直接测量时读到 0 和 1 的概率。保持 0 的振幅为正，把 −0.5 换成 +0.5。比较两种状态直接测量和先做 H 再测量的结果。",
      "Set the amplitude for 1 to −0.5 and find the direct probabilities of 0 and 1. Keep the amplitude for 0 positive and change −0.5 to +0.5. Compare the two states both directly and after H.",
    ],
    observation: [
      "直接测量时，1 对应的振幅为 −0.5 或 +0.5，平方都等于 0.25。读数只有 0 和 1 两种，知道出现 1 的概率，就能求出出现 0 的概率。",
      "The amplitudes −0.5 and +0.5 for outcome 1 both square to 0.25. A direct measurement can give only 0 or 1, so knowing the probability of 1 determines the probability of 0.",
    ],
    equation: String.raw`\begin{aligned}P(1)&=(-0.5)^2=25\%\\P(0)&=1-P(1)=75\%\end{aligned}`,
    reasoning: [
      "把 0 和 1 对应的振幅按顺序写成一列，就是这个量子比特的态向量。它保留了符号。H 把两个振幅相加再除以 √2，得到 0 的新振幅。原来是 −0.5 时，两项相互抵消一部分，读到 0 的概率约为 7%。换成 +0.5 后，两项相互增强，概率升到约 93%。",
      "The state vector lists the amplitudes for 0 and 1 in that order, keeping their signs. H adds the two amplitudes and divides by √2 to give the new amplitude for 0. With −0.5 the terms partly cancel and the probability of 0 is about 7%. With +0.5 they reinforce each other and it rises to about 93%.",
    ],
    derivation: {
      question: [
        "为什么这些点恰好落在圆上？",
        "Why do these points lie on a circle?",
      ],
      text: [
        "把 0 和 1 对应的实数振幅分别记作 a₀ 和 a₁。直接测量时，用读到 0 的概率减去读到 1 的概率，就得到纵坐标 z。求横坐标 x 时，先做 H。它把两个振幅的和除以 √2 作为 0 的新振幅，把两者的差除以 √2 作为 1 的新振幅。再算一次概率之差，就能验证点到圆心的距离始终为 1。这个圆是布洛赫球的一个截面。再看 X 门，它交换两个振幅。横坐标 x 不变，纵坐标 z 反号，所以两个极点互换。",
        "Write the real amplitudes for 0 and 1 as a₀ and a₁. The vertical coordinate z is the probability of 0 minus that of 1 in a direct measurement. To find x, apply H first. The new amplitude for 0 is the sum divided by √2, and the new amplitude for 1 is the difference divided by √2. Taking the probability difference again lets us verify that the distance from the center is always 1. This circle is a cross section of the Bloch sphere. The X gate swaps the amplitudes. This leaves x unchanged, reverses z and exchanges the two poles.",
      ],
      equation: String.raw`\begin{aligned}x&=\tfrac{(a_0+a_1)^2-(a_0-a_1)^2}{2}\\&=2a_0a_1\\z&=a_0^2-a_1^2\\x^2+z^2&=4a_0^2a_1^2+(a_0^2-a_1^2)^2\\&=(a_0^2+a_1^2)^2=1\end{aligned}`,
    },
    check: {
      given: [
        "0 和 1 各有一个对应的数，叫作振幅。直接测量时，振幅大小的平方就是读到这个结果的概率。两种概率加起来是 100%。",
        "Each outcome, 0 or 1, has a number called its amplitude. Square the magnitude of an amplitude to get the probability of that outcome in a direct measurement. The two probabilities add up to 100%.",
      ],
      question: [
        "读数 1 对应的振幅是 −0.5。直接测量这个量子比特，读到 0 的概率是多少？",
        "The amplitude for outcome 1 is −0.5. If you measure this qubit directly, what is the probability of reading 0?",
      ],
      options: [
        ["25%", "25%"],
        ["50%", "50%"],
        ["75%", "75%"],
      ],
      answer: 2,
      explanation: [
        "−0.5 是读数 1 对应的振幅。读到 1 的概率是 (−0.5)² = 0.25，也就是 25%。剩下的概率都属于读数 0，所以读到 0 的概率是 100% − 25% = 75%。",
        "The amplitude −0.5 belongs to outcome 1. The probability of 1 is (−0.5)² = 0.25, or 25%. The only other outcome is 0, so its probability is 100% − 25% = 75%.",
      ],
    },
  },
  interference: {
    question: [
      "从 1 出发做一次 H，直接测量时两个结果各占一半。为什么再做一次 H 就能确定地读回 1？",
      "Start at 1 and apply H once. Both readings are equally likely. How can one more H recover 1 with certainty?",
    ],
    tryIt: [
      "从 1 出发，连续做两次 H。比较第一次和第二次 H 后的两个振幅，找出相互抵消的两项。只在最后测量，独立运行 100 次，再从 0 出发重复实验。",
      "Apply H twice starting from 1. Compare the amplitudes after each gate and find the two contributions that cancel. Run 100 independent trials, measuring only at the end, then repeat from 0.",
    ],
    observation: [
      "从 0 开始做一次 H，两个振幅都变成 1/√2，这就是加态 |+⟩。从 1 开始做一次 H，读数 1 对应的振幅多了一个负号，这就是减态 |−⟩。再做一次 H 时，把两个振幅相加再除以 √2，得到 0 的新振幅。用 0 的振幅减去 1 的振幅，再除以 √2，得到 1 的新振幅。",
      "Applying H to 0 gives two amplitudes of 1/√2. This is the plus state |+⟩. Starting from 1 instead gives the minus state |−⟩, with a negative amplitude for 1. To apply H again, add the two amplitudes and divide by √2 for the new amplitude of 0. For 1, subtract the amplitude for 1 from the amplitude for 0 and divide by √2.",
    ],
    equation: String.raw`\begin{aligned}H\ket{+}&=\tfrac{1+1}{2}\ket0+\tfrac{1-1}{2}\ket1\\&=\ket0\\[4pt]H\ket{-}&=\tfrac{1-1}{2}\ket0+\tfrac{1+1}{2}\ket1\\&=\ket1\end{aligned}`,
    reasoning: [
      "每个 1/√2 再除以 √2，得到 1/2。从加态出发，读数 1 对应的振幅是 1/2 − 1/2 = 0，所以不可能读到 1。读数 0 对应的振幅是 1/2 + 1/2 = 1，所以一定读到 0。振幅这样相互抵消或增强的现象叫干涉。",
      "Dividing 1/√2 by √2 gives 1/2. Starting from the plus state, the amplitude for 1 becomes 1/2 − 1/2 = 0, so reading 1 is impossible. The amplitude for 0 becomes 1/2 + 1/2 = 1, so 0 is certain. This cancellation or reinforcement of amplitudes is called interference.",
    ],
    derivation: {
      question: [
        "为什么 H 要算和与差？",
        "Where do the sum and difference come from?",
      ],
      text: [
        "一个门对叠加态的作用遵守线性规则。把 0 和 1 对应的振幅记作 a₀ 和 a₁。先分别对 |0⟩ 和 |1⟩ 施加这个门，再把两个结果分别乘以 a₀ 和 a₁，最后相加。H 把 |0⟩ 送到加态，把 |1⟩ 送到减态。把这两列并起来，第一行两个正号，第二行一正一负。",
        "Gates act linearly. Write the amplitudes for 0 and 1 as a₀ and a₁. Apply the gate separately to |0⟩ and |1⟩, multiply the respective outputs by a₀ and a₁, then add. H maps |0⟩ to plus and |1⟩ to minus. Placing these columns side by side gives two plus signs in the top row and opposite signs in the lower row.",
      ],
      equation: String.raw`\begin{aligned}H(a_0\ket0+a_1\ket1)&=a_0\ket{+}+a_1\ket{-}\\[4pt]&=\frac{1}{\sqrt2}\begin{bmatrix}a_0+a_1\\a_0-a_1\end{bmatrix}\end{aligned}`,
    },
    check: {
      given: [
        "从 1 出发做一次 H，两个振幅大小相等、符号相反。再做 H 时，用两者的和算 0 的振幅，用两者的差算 1 的振幅，最后各除以 √2。",
        "Starting from 1, the first H gives equal magnitudes and opposite signs. The next H takes the sum for outcome 0 and the difference for outcome 1, then divides each by √2.",
      ],
      question: [
        "从 1 开始连续做两次 H，中途不测量。哪个读数对应的振幅会抵消为零？",
        "Start from 1 and apply H twice without measuring in between. Which outcome has zero amplitude after cancellation?",
      ],
      options: [
        ["读数 0", "Outcome 0"],
        ["读数 1", "Outcome 1"],
      ],
      answer: 0,
      explanation: [
        "第一次 H 得到的两个振幅大小相等、符号相反。第二次 H 把它们相加，读数 0 对应的振幅变成 0。最后一定读到 1。",
        "After the first H the amplitudes have equal magnitudes and opposite signs. The second H adds them, so the amplitude for 0 vanishes. The final reading is always 1.",
      ],
    },
  },
  mixture: {
    question: [
      "只在两次 H 之间测量一次，随后扔掉读数，还能保证回到 0 吗？",
      "If we measure between the two H gates and throw away the reading, is 0 still certain?",
    ],
    tryIt: [
      "从 0 出发连续做两次 H。第一组只在最后测量，第二组还在两次 H 之间测量并丢弃读数。每组独立运行 100 次，比较最后读到 0 的次数。若仅有一半的运行包含中途测量，结果会怎样？",
      "Start at 0 and apply H twice. Measure only at the end in one group. In a second group also measure between the gates and discard that result. Compare the final counts of 0 over 100 runs per group. What if only half of the runs include the intermediate measurement?",
    ],
    observation: [
      "第一次 H 得到加态，布洛赫向量指向赤道上的一个确定位置。中途测量会使量子比特以相同概率处于 |0⟩ 或 |1⟩。保留读数就知道是哪一个。丢弃读数后，对应的描述是两极各占一半的混合态，两个方向的平均向量为零。",
      "The first H prepares the plus state, whose Bloch vector points to a definite spot on the equator. Measuring midway leaves |0⟩ or |1⟩ with equal probabilities. Keeping the reading tells us which one. Discarding it gives an equal mixture of the two poles, whose average vector is zero.",
    ],
    equation: String.raw`\begin{aligned}\rho_{+}&=\tfrac12\begin{bmatrix}1&1\\1&1\end{bmatrix}\\[4pt]\rho_{\rm mix}&=\tfrac12\begin{bmatrix}1&0\\0&1\end{bmatrix}\end{aligned}`,
    reasoning: [
      "单个态向量描述不了这种混合。密度矩阵 ρ 的对角线记录直接读数的概率，两个非对角元素记录相干性。再做 H 时，未测量的加态必然变回 0，等概率的混合态仍然给出各半的读数。若一半的运行包含中途测量，读到 0 的概率就是 ½ × 1 + ½ × ½ = 75%。",
      "A single state vector cannot describe this mixture. The diagonal of the density matrix ρ gives the direct probabilities. Its off-diagonal entries describe coherence. Another H takes the undisturbed plus state back to 0, while the equal mixture still gives equal odds. If half the runs include an intermediate measurement, the probability of 0 is ½ × 1 + ½ × ½ = 75%.",
    ],
    derivation: {
      question: [
        "密度矩阵的四个数从哪里来？",
        "Where do the four entries of ρ come from?",
      ],
      text: [
        "把 0 和 1 对应的振幅分别记作 a₀ 和 a₁。把态向量乘以它的共轭转置。星号表示把虚部反号，对实数没有影响。若制备过程随机，按每种制备出现的概率平均这些矩阵。|0⟩ 和 |1⟩ 的矩阵各自在一个对角位置为 1，其余为 0。各取一半就得到最大混合态。把振幅直接相加会错误地保留干涉。",
        "Write the amplitudes for 0 and 1 as a₀ and a₁. Multiply the state vector by its conjugate transpose. A star reverses the imaginary part and leaves real numbers unchanged. For random preparations, average the matrices with their probabilities. The matrices of |0⟩ and |1⟩ each have a single 1 in opposite diagonal positions. Equal weights give the maximally mixed state. Adding amplitudes would incorrectly allow interference.",
      ],
      equation: String.raw`\begin{aligned}\rho_{\psi}&=\begin{bmatrix}|a_0|^2 & a_0a_1^*\\a_0^*a_1 & |a_1|^2\end{bmatrix}\\[5pt]\rho_{\rm mix}&=\tfrac12\rho_{0}+\tfrac12\rho_{1}\end{aligned}`,
    },
    check: {
      question: [
        "从 0 出发做两次 H。若每次都在两次 H 之间测量并丢弃读数，最后读到 0 的概率是多少？",
        "Start at 0 and apply H twice. If you always measure between the gates and discard that reading, what is the probability of a final 0?",
      ],
      options: [
        ["0%", "0%"],
        ["50%", "50%"],
        ["100%", "100%"],
      ],
      answer: 1,
      explanation: [
        "中途测到 0 或 1 后各自做 H，两种情况都只有 50% 的机会读到 0。这里要对概率取平均。",
        "H gives a 50% chance of 0 from either post-measurement result. Average these probabilities.",
      ],
    },
  },
  product: {
    question: [
      "只在 q0 上做 H 时，为什么四种可能的读数中只有两种会出现？",
      "Why do only two of the four possible readings appear when H acts on q0 alone?",
    ],
    tryIt: [
      "从 10 出发，只给 q0 加 H。找出振幅非零的读数，再和给两位都加 H 的结果比较。从 00 出发重复实验。",
      "Start at 10 and apply H only to q0. Identify the outcomes with nonzero amplitude and compare them with the results of applying H to both qubits. Repeat from 00.",
    ],
    observation: [
      "两位有 00、01、10、11 四个位置要记录。只动 q0，左边 q1 就保持原值。输入 00 时只留下 00 和 01。输入 10 时换成 10 和 11。",
      "Two qubits need entries for 00, 01, 10 and 11. Acting on q0 alone leaves the left digit q1 fixed. From 00 only 00 and 01 occur. From 10 the pair is 10 and 11.",
    ],
    equation: String.raw`\begin{aligned}\ket{0+}&=\tfrac1{\sqrt2}(\ket{00}+\ket{01})\\[3pt]\ket{++}&=\tfrac12(\ket{00}+\ket{01}\\&\quad+\ket{10}+\ket{11})\end{aligned}`,
    reasoning: [
      "独立制备两位时，各行的振幅等于两位对应振幅的乘积。都做 H 后，每行大小都是 1/√2 × 1/√2 = ½，平方后概率为 ¼。这个乘法规则描述的是乘积态。后面会看到无法这样拆开的态。",
      "For independently prepared qubits each joint amplitude is the product of the corresponding single-qubit amplitudes. With H on both, each magnitude is 1/√2 × 1/√2 = ½, giving probability ¼. Such a state is called a product state. Later we will meet states that do not factor this way.",
    ],
    check: {
      question: [
        "从 10 出发，只给 q0 加 H，读到 00 的概率是多少？",
        "From 10 apply H only to q0. What is the chance of reading 00?",
      ],
      options: [
        ["0%", "0%"],
        ["25%", "25%"],
        ["50%", "50%"],
      ],
      answer: 0,
      explanation: [
        "两种可能读数的左边都是 1。00 对应的振幅仍为零。",
        "Both possible readings have 1 on the left. The amplitude for 00 stays zero.",
      ],
    },
  },
} satisfies Record<string, Principle>;
