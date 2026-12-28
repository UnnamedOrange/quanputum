import { useLanguage } from "../language";
import type { Example } from "../problems/model";

export function GateInput({
  cases,
  index,
  onChange,
}: {
  cases: readonly Pick<Example, "name">[];
  index: number;
  onChange: (value: number) => void;
}) {
  const { t } = useLanguage();
  const title = t("输入态", "Input");
  if (cases.length === 1)
    return (
      <span>
        {title} <span className="mono">{cases[0].name}</span>
      </span>
    );
  return (
    <label className="row">
      {title}
      <select
        value={index}
        onChange={(event) => onChange(Number(event.target.value))}
      >
        {cases.map((c, i) => (
          <option key={i} value={i}>
            {c.name}
          </option>
        ))}
      </select>
    </label>
  );
}
