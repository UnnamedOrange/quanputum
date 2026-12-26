export const stages = [
  {
    title: "量子态与测量",
    en: "States and measurement",
    chapters: [
      {
        id: "first-circuit",
        title: "从一个量子比特开始",
        topic: "测量能告诉我们什么？怎样在测量前改变结果的概率？",
        en: {
          title: "One qubit",
          topic:
            "What does a measurement tell us? How can we change the odds before reading?",
        },
      },
      {
        id: "registers",
        title: "寄存器与位序",
        topic: "怎样找到寄存器里要改变的那一位，又不影响其他位置？",
        en: {
          title: "Registers and bit order",
          topic:
            "How can we change the intended digit and leave the others alone?",
        },
      },
      {
        id: "superposition",
        title: "叠加态与概率",
        topic: "怎样把概率平分给 0 和 1，再让 0 的概率回到 100%？",
        en: {
          title: "Superposition and probability",
          topic: "How can we create equal odds and then make 0 certain again?",
        },
      },
    ],
  },
  {
    title: "相位与干涉",
    en: "Phase and interference",
    chapters: [
      {
        id: "interference",
        title: "相对相位",
        topic: "两个态的测量概率相同，怎样读出振幅之间的符号差别？",
        en: {
          title: "Relative phase",
          topic:
            "How can we read a sign difference when the probabilities match?",
        },
      },
      {
        id: "complex",
        title: "复振幅",
        topic: "正负号只能表示两个方向，如何描述四分之一圈的转动？",
        en: {
          title: "Complex amplitudes",
          topic:
            "How do we describe a quarter turn when signs give only two directions?",
        },
      },
      {
        id: "roots",
        title: "门的平方根",
        topic: "一次操作能否拆成两个完全相同的步骤？",
        en: {
          title: "Square roots of gates",
          topic: "Can we split a gate into two identical steps?",
        },
      },
    ],
  },
  {
    title: "受控操作与纠缠",
    en: "Control and entanglement",
    chapters: [
      {
        id: "control",
        title: "控制位与目标位",
        topic: "怎样让一位决定另一位是否翻转，同时保留两位的信息？",
        en: {
          title: "Control and target",
          topic:
            "How can one bit control a flip without losing either bit’s information?",
        },
      },
      {
        id: "entanglement",
        title: "纠缠与关联",
        topic: "每位读数都不确定，为什么一起测量时却能保证相同？",
        en: {
          title: "Entanglement and correlations",
          topic: "How can individually random readings always agree?",
        },
      },
      {
        id: "branches",
        title: "分支上的相位",
        topic: "能否只改变叠加态中的一部分，保留其余各项？",
        en: {
          title: "Phase on a branch",
          topic: "How can we act on just one part of a superposition?",
        },
      },
      {
        id: "three-wires",
        title: "三个量子比特",
        topic: "怎样让两个条件共同控制翻转，或让一位决定是否交换？",
        en: {
          title: "Three qubits",
          topic: "How can we combine conditions or route a pair of qubits?",
        },
      },
    ],
  },
  {
    title: "连续旋转",
    en: "Continuous rotations",
    chapters: [
      {
        id: "rotation",
        title: "旋转与概率",
        topic: "要让测得 1 的概率恰好是 25%，应该怎样旋转？",
        en: {
          title: "Rotations and probability",
          topic: "Which rotation gives exactly a 25% chance of measuring 1?",
        },
      },
      {
        id: "angles",
        title: "相位角与通用门",
        topic: "怎样在一次操作中同时指定概率和相位？",
        en: {
          title: "Phase angles and U",
          topic: "How can one operation set both probability and phase?",
        },
      },
      {
        id: "controlled-angles",
        title: "受控旋转",
        topic: "给旋转加上控制后，为什么原来能忽略的相位会影响结果？",
        en: {
          title: "Controlled rotations",
          topic: "Why can a previously invisible phase matter under control?",
        },
      },
    ],
  },
  {
    title: "电路与算法",
    en: "Circuits and algorithms",
    chapters: [
      {
        id: "reversible",
        title: "可逆计算",
        topic: "怎样计算进位、交换数据，又能从结果找回输入？",
        en: {
          title: "Reversible computation",
          topic:
            "How can we compute a carry or swap data and still recover the input?",
        },
      },
      {
        id: "protocols",
        title: "量子态与通信",
        topic: "怎样把信息编码进关联和相位，再解码或传到另一端？",
        en: {
          title: "States and communication",
          topic:
            "How can correlations and phase carry a message or transfer a state?",
        },
      },
      {
        id: "algorithms",
        title: "量子算法",
        topic: "怎样通过干涉找到被标记的一项，或从相位中读出编号？",
        en: {
          title: "Quantum algorithms",
          topic:
            "How can interference reveal a marked item or decode an index from phase?",
        },
      },
    ],
  },
] as const;

export type Stage = (typeof stages)[number];
export type Chapter = Stage["chapters"][number];
export type ChapterId = Chapter["id"];

export const chapters = stages.flatMap<Chapter>((stage) => stage.chapters);

export function chapterNumber(id: ChapterId) {
  return chapters.findIndex((chapter) => chapter.id === id) + 1;
}

export function chapterById(id: ChapterId) {
  return chapters[chapterNumber(id) - 1];
}
