export const topics = [
  {
    id: "readout",
    exercise: "first-gate",
    title: ["一次测量能告诉我们什么？", "What can one measurement tell us?"],
  },
  {
    id: "flip",
    exercise: "first-gate",
    title: ["用一行代码翻转读数", "Flip the reading with one line"],
  },
  {
    id: "wires",
    exercise: "low-bit",
    title: ["找到要操作的量子比特", "Which wire changes?"],
  },
  {
    id: "balance",
    exercise: "plus",
    title: ["让两种读数各占一半", "Making both outcomes equally likely"],
  },
  {
    id: "contrast",
    exercise: "plus",
    title: ["相同的概率，信息还在吗？", "Can equal odds hide information?"],
  },
  {
    id: "coordinates",
    exercise: "plus",
    title: ["从一张表画出四个点", "From a table to four points"],
  },
  {
    id: "vector",
    exercise: "plus",
    title: ["用向量记录一个量子比特", "A vector for one qubit"],
  },
  {
    id: "interference",
    exercise: "return-zero",
    title: ["两次 H 为什么能还原？", "Why do two H gates undo each other?"],
  },
  {
    id: "mixture",
    exercise: "return-zero",
    title: ["中途测量与混合态", "Measurement and mixtures"],
  },
  {
    id: "product",
    exercise: "low-superposition",
    title: ["从一位的振幅到两位的振幅", "From one qubit to two"],
  },
  {
    id: "sign",
    exercise: "phase-flip",
    title: ["让正负号影响读数", "Making a sign observable"],
  },
  {
    id: "phase",
    exercise: "phase-s",
    title: ["四分之一圈与复振幅", "Quarter turns and complex amplitudes"],
  },
  {
    id: "roots",
    exercise: "phase-t",
    title: ["把一个门拆成两步", "Splitting a gate in two"],
  },
  {
    id: "control",
    exercise: "controlled-bit",
    title: ["用一个量子比特控制另一个", "One qubit controls another"],
  },
  {
    id: "pair",
    exercise: "bell",
    title: ["关联与纠缠", "Correlation and entanglement"],
  },
  {
    id: "branch",
    exercise: "cz-sign",
    title: ["只给一项加负号", "Changing one sign"],
  },
  {
    id: "both",
    exercise: "both-set",
    title: ["让两个条件同时成立", "Two controls, one target"],
  },
  {
    id: "rotation",
    exercise: "half-turn",
    title: ["从目标概率反推角度", "From probability to angle"],
  },
  {
    id: "angles",
    exercise: "phase-p",
    title: ["整体相位能测出来吗？", "Can we detect a global phase?"],
  },
  {
    id: "conditional",
    exercise: "controlled-p",
    title: ["给旋转加上控制", "Putting a rotation under control"],
  },
  {
    id: "swap",
    exercise: "swap",
    title: ["交换两位怎样保留信息？", "Swapping without losing information"],
  },
  {
    id: "inverse",
    exercise: "inverse-pair",
    title: ["撤销一串操作", "Undoing a sequence"],
  },
  {
    id: "search",
    exercise: "mark-zero",
    title: ["把相位标记变成高概率", "From a phase mark to a likely outcome"],
  },
  {
    id: "fourier",
    exercise: "qft2",
    title: ["从相位间隔读出编号", "Reading an index from phase spacing"],
  },
] as const;
export type Topic = (typeof topics)[number];
