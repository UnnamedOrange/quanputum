import type { ReactNode } from "react";
export function Choices<T extends string | number>({
  title,
  values,
  value,
  onChange,
  label,
}: {
  title: string;
  values: readonly T[];
  value: T;
  onChange: (v: T) => void;
  label: (v: T) => ReactNode;
}) {
  return (
    <div className="trial-choices" role="group" aria-label={title}>
      <span>{title}</span>
      <div>
        {values.map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={value === v}
            onClick={() => onChange(v)}
          >
            {label(v)}
          </button>
        ))}
      </div>
    </div>
  );
}
