import { BookOpen, Boxes, ChevronRight, Layers3 } from "lucide-react";
import type { ReactNode } from "react";
import { useLanguage } from "../language";
import { program } from "../problems/model";
import { limits } from "../quantum/gates";
import { paths } from "../routes";
interface Props {
  drafts?: ReactNode;
  width: number;
  setWidth: (n: number) => void;
  replace: (s: string) => void;
}
export function Lab({ width, setWidth, replace, drafts }: Props) {
  const { t } = useLanguage();
  const examples = [
    [t("等幅叠加", "Uniform superposition"), "qc.h(range(n))"],
    [
      t("寄存器反转", "Bit reversal"),
      "qc.x(0)\nfor i in range(n // 2):\n    qc.swap(i, n - i - 1)",
    ],
    ["GHZ", "qc.h(0)\nfor i in range(1, n):\n    qc.cx(0, i)"],
    [t("相位干涉", "Phase interference"), "qc.h(0)\nqc.p(pi / 3, 0)\nqc.h(0)"],
  ];
  return (
    <aside className="lab-rail">
      {drafts}
      <section className="panel lab-register">
        <h2 className="lab-bar">
          <Boxes />
          {t("寄存器", "Register")}
        </h2>
        <div className="lab-body">
          <label className="row between">
            {t("量子比特数", "Qubits")}
            <select value={width} onChange={(e) => setWidth(+e.target.value)}>
              {Array.from({ length: limits.qubits }, (_, i) => (
                <option key={i}>{i + 1}</option>
              ))}
            </select>
          </label>
          <div className="row between initial-state">
            {t("初态", "Initial state")} <code>|{"0".repeat(width)}⟩</code>
          </div>
        </div>
      </section>
      <section className="panel lab-templates">
        <h2 className="lab-bar">
          <Layers3 />
          {t("载入示例", "Load an example")}
        </h2>
        <div className="lab-list">
          {examples.map(([title, body]) => (
            <button
              key={body}
              className="sample"
              onClick={() => replace(program(body))}
            >
              {title}
              <ChevronRight />
            </button>
          ))}
          <a href={paths.guide} className="lab-return">
            <BookOpen />
            {t("编程手册", "Programming guide")} <ChevronRight />
          </a>
        </div>
      </section>
    </aside>
  );
}
