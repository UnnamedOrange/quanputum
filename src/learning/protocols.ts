import type { Example, Exploration } from "../problems/model.ts";
import { ket, type Operation } from "../quantum/gates.ts";

type Input = Omit<Example, "target">;
export type Protocol = Pick<Exploration, "options" | "focus"> & {
  inputs: Input[];
};

function basis(width: number, ...indices: number[]): Input[] {
  return indices.map((index) => ({
    width,
    basis: index,
    name: ket(index, width),
    prepare: [],
  }));
}
function prepared(
  name: string,
  width: number,
  ...prepare: Operation[]
): Input[] {
  return [{ width, basis: 0, prepare, name }];
}
function variant(label: string | [string, string], ...ops: Operation[]) {
  return { label, ops };
}

const h: Operation = ["h", 0],
  high: Operation = ["h", 1];
const plus = prepared("|+⟩", 1, h),
  both = prepared("|++⟩", 2, h, high);
const forward: Operation = ["cx", 0, 1],
  back: Operation = ["cx", 1, 0];
const cz: Operation = ["cz", 0, 1];
const cp: Operation = ["cp", Math.PI, 0, 1],
  crz: Operation = ["crz", Math.PI, 0, 1];
const mark: Operation[] = [["x", 0], ["x", 1], cz, ["x", 0], ["x", 1]];
const diffuse: Operation[] = [h, high, ...mark, h, high];
const qft: Operation[] = [high, ["cp", Math.PI / 2, 0, 1], h, ["swap", 0, 1]];
const decode: Operation[] = [
  ["swap", 0, 1],
  h,
  ["cp", -Math.PI / 2, 0, 1],
  high,
];

export const protocols = {
  wires: {
    inputs: basis(3, 0, 2, 5, 7),
    options: [0, 1, 2].map((q) => variant("X(q" + q + ")", ["x", q])),
    focus: [
      "三位读数从右向左依次对应 q0、q1 和 q2。X 只翻转它所作用的那一位。",
      "The three digits correspond to q0, q1 and q2 from right to left. X flips only the qubit it acts on.",
    ],
  },
  product: {
    inputs: basis(2, 0, 2),
    options: [
      variant("H(q0)", h),
      variant("H(q1)", high),
      variant("H(q0) → H(q1)", h, high),
    ],
    focus: [
      "读到每种结果的概率等于对应振幅大小的平方。哪个量子比特的值始终不变？",
      "Each probability is the squared magnitude of its amplitude. Which qubit keeps its value throughout?",
    ],
  },
  sign: {
    inputs: plus,
    options: [
      variant("Z", ["z", 0]),
      variant("H", h),
      variant("Z → H", ["z", 0], h),
    ],
    focus: [
      "从加态出发，Z 改变相对符号。比较直接测量和先做 H 再测量得到的概率。",
      "Starting from plus, Z changes the relative sign. Compare direct measurement with measurement after H.",
    ],
  },
  roots: {
    inputs: plus,
    options: [
      variant("T", ["t", 0]),
      variant("T × 2", ["t", 0], ["t", 0]),
      variant("S", ["s", 0]),
      variant("T × 4", ...Array<Operation>(4).fill(["t", 0])),
    ],
    focus: [
      "比较两次 T 与一次 S 对相对相位的影响。哪种门序列能把加态变成减态？",
      "Compare the relative phases after two T gates and one S gate. Which sequence can turn plus into minus?",
    ],
  },
  control: {
    inputs: basis(2, 1, 0, 2, 3),
    options: [
      variant("CX(0, 1)", forward),
      variant("CX(1, 0)", back),
      variant("CX(0, 1) × 2", forward, forward),
    ],
    focus: [
      "括号内第一位是控制位，第二位是目标位。别忘了 q0 在右边。",
      "The first argument names the control, the second the target. Remember that q0 is on the right.",
    ],
  },
  branch: {
    inputs: both,
    options: [
      variant("Z(q1)", ["z", 1]),
      variant("CZ", cz),
      variant("CZ → H(q1)", cz, high),
    ],
    focus: [
      "固定 q0，比较 q1 为 0 和 1 时振幅的符号。",
      "Keep q0 fixed and compare the amplitude signs for q1 equal to 0 and 1.",
    ],
  },
  both: {
    inputs: basis(3, 3, 0, 1, 2, 7, 5, 6, 4),
    options: [
      variant("CX × 2", ["cx", 0, 2], ["cx", 1, 2]),
      variant("CCX(0, 1, 2)", ["ccx", 0, 1, 2]),
    ],
    focus: [
      "比较两次独立翻转和一次联合控制。前两位参数控制最左边的 q2。",
      "Compare two independent flips with one joint condition. Both controls act on q2, the leftmost digit.",
    ],
  },
  angles: {
    inputs: plus,
    options: [
      variant("P(π)", ["p", Math.PI, 0]),
      variant("RZ(π)", ["rz", Math.PI, 0]),
      variant("P → H", ["p", Math.PI, 0], h),
      variant("RZ → H", ["rz", Math.PI, 0], h),
    ],
    focus: [
      "比较 P(π) 和 RZ(π) 的输出态向量及其布洛赫向量。再比较两种电路末尾各做 H 后的测量概率。",
      "Compare the output state vectors and Bloch vectors for P(π) and RZ(π). Then compare the probabilities after a final H in each circuit.",
    ],
  },
  conditional: {
    inputs: prepared("|0+⟩", 2, h),
    options: [
      variant("CP(π)", cp),
      variant("CRZ(π)", crz),
      variant("CP → H", cp, h),
      variant("CRZ → H", crz, h),
      variant("CRZ → S → H", crz, ["s", 0], h),
    ],
    focus: [
      "q0 控制 q1。最后的 S 和 H 都只作用于控制位 q0。两种受控门的角度均为 π。",
      "q0 controls q1. The final S and H act on the control q0 alone. Both controlled gates use angle π.",
    ],
  },
  swap: {
    inputs: basis(2, 1, 2, 0, 3),
    options: [
      variant(["第一步", "Step 1"], forward),
      variant(["前两步", "Steps 1–2"], forward, back),
      variant(["三步", "All three"], forward, back, forward),
      variant("SWAP", ["swap", 0, 1]),
    ],
    focus: [
      "从左到右执行 CX(0, 1) → CX(1, 0) → CX(0, 1)。比较每一步和最初的输入。",
      "Apply CX(0, 1) → CX(1, 0) → CX(0, 1) from left to right. Compare each stage with the original input.",
    ],
  },
  inverse: {
    inputs: basis(1, 0, 1).map(({ basis, ...input }) => ({
      ...input,
      basis,
      name: "TH" + input.name,
      prepare: [h, ["t", 0]],
    })),
    options: [
      variant("T†", ["tdg", 0]),
      variant("T† → H", ["tdg", 0], h),
      variant("H → T†", h, ["tdg", 0]),
    ],
    focus: [
      "制备时先做 H 再做 T。撤销这两次操作时，哪个逆门应当先作用？",
      "Preparation applies H followed by T. Which inverse gate should act first to undo these operations?",
    ],
  },
  search: {
    inputs: both,
    options: [
      variant(["标记 00", "Mark 00"], ...mark),
      variant(["标记后扩散", "Mark, then diffuse"], ...mark, ...diffuse),
      variant(["只扩散", "Diffuse only"], ...diffuse),
    ],
    focus: [
      "观察 |00⟩ 的振幅和概率分别在哪一步发生变化。最终整列的共同负号不影响测量。",
      "At which steps do the amplitude and probability of |00⟩ change? A common minus sign on the final column leaves the odds unchanged.",
    ],
  },
  fourier: {
    inputs: basis(2, 1, 0, 2, 3),
    options: [variant("QFT", ...qft), variant("QFT → QFT†", ...qft, ...decode)],
    focus: [
      "把 00、01、10、11 依次记作 0、1、2、3。比较相邻编号对应振幅的相位差。",
      "Number 00, 01, 10 and 11 as 0, 1, 2 and 3. Compare the phase differences between amplitudes at consecutive indices.",
    ],
  },
} satisfies Record<string, Protocol>;
