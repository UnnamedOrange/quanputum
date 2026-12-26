import { ExternalLink, Search } from "lucide-react";
import { useState } from "react";
import { Formula } from "./components/Formula";
import { GateLink } from "./components/GateLink";
import "./guide.css";
import { useLanguage } from "./language";
import { program } from "./problems/model";
import { timeLimitSeconds } from "./python/run";
import { gates, limits, type Gate } from "./quantum/gates";
import { paths } from "./routes";

const descriptions: Record<Gate, string> = {
  id: "Identity",
  x: "Bit flip",
  y: "Pauli Y",
  z: "Phase flip",
  h: "Hadamard",
  s: "Phase π/2",
  sdg: "Phase −π/2",
  t: "Phase π/4",
  tdg: "Phase −π/4",
  sx: "Square root of X",
  sxdg: "Inverse square root of X",
  p: "Phase",
  rx: "X rotation",
  ry: "Y rotation",
  rz: "Z rotation",
  u: "General one-qubit gate",
  cx: "Controlled X",
  cy: "Controlled Y",
  cz: "Controlled Z",
  ch: "Controlled H",
  cp: "Controlled phase",
  crx: "Controlled RX",
  cry: "Controlled RY",
  crz: "Controlled RZ",
  swap: "Swap",
  ccx: "Toffoli",
  cswap: "Controlled swap",
};
const demo = program("qc.h(0)\nfor i in range(1, n):\n    qc.cx(0, i)");
export function Guide() {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const matches = (Object.keys(gates) as Gate[]).filter((key) =>
    [key, gates[key][2], descriptions[key]]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <main className="wrap guide">
      <h1>{t("编程手册", "Programming guide")}</h1>
      <div className="guide-grid">
        <section className="panel">
          <h2>
            {t("怎样让三位读数总是相同？", "How can three bits always agree?")}
          </h2>
          <p>
            <Formula>
              {t(
                "从 |000⟩ 出发，希望只读到 000 或 111，各占一半。如果给每一位都加 H，每位的确各有一半机会读到 1，但三位彼此独立，001 这样的结果也会出现。",
                "Starting from |000⟩, we want only 000 and 111 with equal probabilities. Applying H to each qubit gives each a 50% chance of 1, but independent choices also allow outcomes like 001.",
              )}
            </Formula>
          </p>
          <p>
            {t(
              "只让第 0 位经过 H，得到 000 和 001 两项。再用第 0 位控制两次翻转。000 不动，001 依次变成 011、111。这两个等幅同相的分量组成三位 GHZ 态。",
              "Apply H only to qubit 0 to get terms 000 and 001. Let that qubit control two flips. The 000 term stays put while 001 becomes 011 and then 111. The two equal, in-phase amplitudes form a three-qubit GHZ state.",
            )}
          </p>
          <h3>Python · QuantumCircuit</h3>
          <p>
            {t(
              "把门按执行顺序加入电路。每增加一位，就多做一次受控翻转。solve(n) 接收量子比特数 n，每种规模调用一次，返回测量前的电路。",
              "Add gates to the circuit in execution order. Each extra qubit needs one more controlled flip. The judge calls solve(n) once per register size n and expects the circuit before measurement.",
            )}
          </p>
          <pre>{demo}</pre>
          <p>
            {t(
              "在实验室选 3 个量子比特，载入 GHZ 示例并运行。点电路图中的门，逐步检查非零行。最后采样时，000 和 111 的次数会有波动，其他结果不应出现。",
              "In the lab, choose 3 qubits, load GHZ and run. Select gates on the diagram to inspect the nonzero rows step by step. Sample at the end. Counts of 000 and 111 will vary, but no other outcome should appear.",
            )}
          </p>
          <a className="link" href={paths.lab}>
            {t("打开实验室", "Open lab")} →
          </a>
          <h3>{t("参数与位序", "Parameters and bit order")}</h3>
          <p>
            {t(
              "按位置传参，角度以弧度表示。受控门先写控制位，再写目标位。可对列表或 range(n) 批量施加门。每个展开的门独立计数。",
              "Use positional arguments and radians. Controls precede the target. Lists and range(n) broadcast gates. Each expanded gate counts separately.",
            )}
          </p>
          <p>
            <Formula>
              {t(
                String.raw`$q_0$ 对应最右位。在 $\ket{00}$ 上调用 qc.x(0) 得到 $\ket{01}$。门按调用顺序执行。`,
                String.raw`$q_0$ is the rightmost bit. Applying qc.x(0) to $\ket{00}$ gives $\ket{01}$. Gates run in call order.`,
              )}
            </Formula>
          </p>
          <h3>{t("为什么要比较振幅？", "Why compare amplitudes?")}</h3>
          <p>
            <Formula>
              {t(
                "每一行的振幅大小平方后得到测量概率。把 111 的振幅变成负数，两个概率仍各占一半。若再接上逆电路，原态会回到 |000⟩，变号后的态则会到达 |001⟩。后续操作可以读出这个差别，所以评测还要比较相对相位。",
                "The squared magnitude of each amplitude gives the probability of its row. Negating the 111 amplitude keeps both chances at one half. Undo the circuit and the original state returns to |000⟩ while the altered state goes to |001⟩. Later gates can reveal the difference, so the judge also compares relative phases.",
              )}
            </Formula>
          </p>
          <h3>{t("运行与提交", "Run and submit")}</h3>
          <p>
            {t(
              "运行只模拟所选输入。提交后，所有用例依次评测。评测器为每个用例准备输入，同一规模的用例共用一条电路。除输出态外，还会检查门集、连线和门数。单门练习要求实际使用指定门一次。首个失败用例决定提交结果。",
              "Run simulates the selected input. Submit queues every case in order. The judge prepares each input and applies the same circuit for a given size. It checks states, allowed gates, connections and gate counts. A single-gate lesson requires one use of its gate. The first failing case determines the verdict.",
            )}
          </p>
          <p>
            <Formula>
              {t(
                String.raw`设目标态为 $\ket{\phi}$，输出态为 $\ket{\psi}$。保真度越接近 1，两者越接近。每个用例都须满足`,
                String.raw`Fidelity approaches 1 as the output $\ket{\psi}$ approaches the target $\ket{\phi}$. Each case must satisfy`,
              )}
            </Formula>
          </p>
          <div className="equation">
            <Formula>{String.raw`$$F=\left|\langle\phi\mid\psi\rangle\right|^2\geq 1-10^{-8}$$`}</Formula>
          </div>
          <p>
            {t(
              "整体相位和采样结果不影响评分。",
              "Global phase and sampling counts do not affect the score.",
            )}
          </p>
          <h3>{t("支持范围", "Supported subset")}</h3>
          <p>
            {t(
              "使用 Python 标准库和表中的 QuantumCircuit 接口。支持 qc.num_qubits、qc.size() 和 qc.barrier()。不支持测量、噪声模型、转译器或第三方 Python 包。",
              "Use the Python standard library and the listed QuantumCircuit methods. qc.num_qubits, qc.size() and qc.barrier() are supported. Measurement, noise models, transpilers and third-party Python packages are unavailable.",
            )}
          </p>
          <p>
            {t(
              `最多 ${limits.qubits} 比特、${limits.gates} 个门、${limits.characters} 个字符。每种规模的 Python 执行时限为 ${timeLimitSeconds} 秒。只运行你信任的代码。`,
              `Up to ${limits.qubits} qubits, ${limits.gates} gates and ${limits.characters} characters. Python time limit ${timeLimitSeconds} seconds per circuit size. Only run code you trust.`,
            )}
          </p>
          <a
            className="link"
            href="https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit"
            target="_blank"
            rel="noreferrer"
          >
            Qiskit · QuantumCircuit <ExternalLink />
          </a>
        </section>
        <section className="panel">
          <h2>{t("量子门", "Quantum gates")}</h2>
          <label className="row search">
            <Search />
            <input
              type="search"
              aria-label={t("搜索量子门", "Search gates")}
              placeholder={t("搜索量子门", "Search gates")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <table>
            <thead>
              <tr>
                <th>{t("调用示例", "Example")}</th>
                <th>{t("作用", "Action")}</th>
              </tr>
            </thead>
            <tbody>
              {matches.map((key) => {
                const [angles, wires, name] = gates[key];
                const args = [
                  ...["pi / 2", "0", "pi"].slice(0, angles),
                  ...[0, 1, 2].slice(0, wires),
                ];
                return (
                  <tr key={key}>
                    <td>
                      <code>
                        qc.{key}({args.join(", ")})
                      </code>
                      <GateLink gate={key} />
                    </td>
                    <td>{t(name, descriptions[key])}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {!matches.length && <p>{t("没有匹配的门", "No matching gates")}</p>}
        </section>
      </div>
    </main>
  );
}
