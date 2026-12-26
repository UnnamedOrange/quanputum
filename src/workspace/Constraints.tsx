import { GateLink } from "../components/GateLink";
import { useLanguage, type Text } from "../language";
import { widthsOf, type Problem } from "../problems/model";
import { gates, type Gate } from "../quantum/gates";

function parameters(gate: Gate, t: Text) {
  if (gate === "swap")
    return {
      wires: ["a", "b"],
      roles: t("a、b 为交换位", "a and b are the wires to exchange"),
    };
  if (gate === "cswap")
    return {
      wires: ["c", "a", "b"],
      roles: t(
        "c 为控制位，a、b 为交换位",
        "c controls the exchange of a and b",
      ),
    };
  if (gate === "ccx")
    return {
      wires: ["c1", "c2", "q"],
      roles: t("c1、c2 为控制位，q 为目标位", "c1 and c2 control target q"),
    };
  if (gates[gate][1] === 2)
    return {
      wires: ["c", "q"],
      roles: t("c 为控制位，q 为目标位", "c controls target q"),
    };
  return {
    wires: ["q"],
    roles: t(
      "q 为量子比特编号，从 0 开始",
      "q is the qubit index, starting at 0",
    ),
  };
}

function GateCall({ gate }: { gate: Gate }) {
  const { t } = useLanguage();
  const [angles] = gates[gate];
  const { wires, roles } = parameters(gate, t);
  const args = [...["θ", "φ", "λ"].slice(0, angles), ...wires];
  return (
    <dd className="gate-call">
      <code>
        qc.{gate}({args.join(", ")})
      </code>
      <small>
        {roles}
        {angles > 0 && t("，角度以弧度计", ". Angles are in radians")}
      </small>
    </dd>
  );
}

export function Constraints({ problem }: { problem: Problem }) {
  const { t } = useLanguage();
  const gate = problem.introduces?.[0];
  return (
    <dl className="limits">
      {gate && (
        <>
          <dt>{t("调用", "Call")}</dt>
          <GateCall gate={gate} />
        </>
      )}
      <dt>{t("比特数", "Qubits")}</dt>
      <dd>n = {widthsOf(problem).join(", ")}</dd>
      {!gate && (
        <>
          <dt>{t("可用门", "Allowed gates")}</dt>
          <dd>
            {problem.allowed.map((g) => (
              <GateLink gate={g} key={g}>
                <code>{g}</code>
              </GateLink>
            ))}
          </dd>
        </>
      )}
      <dt>
        {gate ? t("使用次数", "Required uses") : t("门数上限", "Gate limit")}
      </dt>
      <dd>{problem.budget}</dd>
      <dt>{t("测试用例", "Test cases")}</dt>
      <dd>{problem.cases.length}</dd>
    </dl>
  );
}
